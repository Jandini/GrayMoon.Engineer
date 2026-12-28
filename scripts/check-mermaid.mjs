// Parses the Mermaid diagrams of Markdown documents. It writes no file: the result goes to the standard output.
//
//   node scripts/check-mermaid.mjs <mermaid.min.js> <document.md>...
//
// Needs Node, Git and the browser build of Mermaid. Workspaces do not receive it. For each document it reports the Git blob
// hash, then one line per diagram: the line of its fence, its type and whether it parses. It does not draw the diagram.
// The exit code is 1 when a diagram does not parse, a fence is not closed, or a file cannot be read. Otherwise it is 0.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import vm from 'node:vm';

const reason = error => String(error.stderr || error.message).trim().replace(/\s*\r?\n\s*/g, ' | ');

// The Mermaid blocks, and each other block that is not closed: it would hide the Mermaid blocks after it.
function blocks(text) {
  const found = [];
  let fence = null;
  for (const [i, line] of text.split(/\r?\n/).entries()) {
    const mark = /^\s*(`{3,}(?!.*`)|~{3,})\s*(.*)$/.exec(line);
    const same = fence && mark && mark[1][0] === fence.mark[0] && mark[1].length >= fence.mark.length;
    if (same && mark[2] === '') {
      fence.closed = true;
      fence = null;
    } else if (mark && (!fence || same)) {
      // A fence with a language opens a block. Inside a block of the same kind it means that the block before was not closed.
      fence = { mark: mark[1], mermaid: /^mermaid\b/i.test(mark[2]), line: i + 1, lines: [], closed: false };
      found.push(fence);
    } else if (fence) {
      fence.lines.push(line);
    }
  }
  return found.filter(block => block.mermaid || !block.closed);
}

function load(path) {
  // DOMPurify inside Mermaid returns a text unchanged when the window cannot create a document. Without any window it has no functions.
  globalThis.window = { document: { nodeType: 9, implementation: {}, createElement: () => ({}) }, Element: class {} };
  vm.runInThisContext(readFileSync(path, 'utf8'), { filename: path });
  if (typeof globalThis.mermaid?.parse !== 'function') throw new Error(`${path} is not the browser build of Mermaid`);
  return globalThis.mermaid;
}

async function main() {
  const [library, ...documents] = process.argv.slice(2);
  if (documents.length === 0) throw new Error('Usage: node scripts/check-mermaid.mjs <mermaid.min.js> <document.md>...');
  const mermaid = load(resolve(library));
  let total = 0;
  let failed = 0;
  for (const path of documents) {
    const full = resolve(path);
    const found = blocks(readFileSync(full, 'utf8'));
    const blob = execFileSync('git', ['-C', dirname(full), 'hash-object', '--', full], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
    console.log(`${path} ${blob}, ${found.filter(block => block.mermaid).length} diagrams`);
    for (const diagram of found) {
      if (diagram.mermaid) total++;
      if (!diagram.closed) {
        failed++;
        console.log(`  line ${diagram.line}: the code block is not closed`);
        continue;
      }
      try {
        const { diagramType } = await mermaid.parse(diagram.lines.join('\n'));
        console.log(`  line ${diagram.line}: ${diagramType}, parses`);
      } catch (error) {
        failed++;
        console.log(`  line ${diagram.line}: does not parse: ${reason(error)}`);
      }
    }
  }
  console.log(`${total} diagrams, ${failed} errors.`);
  if (failed > 0) process.exitCode = 1;
}

try {
  await main();
} catch (error) {
  console.log(`The check stopped: ${reason(error)}`);
  process.exitCode = 1;
}
