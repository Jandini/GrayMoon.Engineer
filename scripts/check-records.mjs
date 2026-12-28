// Reports on the work-item records of a workspace. It only reads: no file is written, nothing is fetched, and the exit code is always 0.
//
//   node scripts/check-records.mjs <workspace root>
//
// Needs Node and Git. Workspaces do not receive it. For each docs/engineering/work-items/*/work-item.json it reports:
//   schema      a difference from schemas/work-item.schema.json (only the keywords below are read)
//   hash        an approved file whose blob is not the one in scope.files; a file that does not exist is not compared
//   consistency reviewing or verifying without any task and gate; gates-passed without an entry for a mandatory gate
//   parked      on origin/main as draft or awaiting-approval with no done task
//   stale       on origin/main in another state than gates-passed or abandoned
// origin/main is what the last fetch left in the workspace repository; the states are those of the files in the working tree.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const foundation = dirname(dirname(fileURLToPath(import.meta.url)));
const items = 'docs/engineering/work-items';
const json = path => JSON.parse(readFileSync(path, 'utf8'));
const list = value => (Array.isArray(value) ? value : []);

const isType = (value, type) =>
  type === 'null' ? value === null
  : type === 'array' ? Array.isArray(value)
  : type === 'object' ? value !== null && typeof value === 'object' && !Array.isArray(value)
  : typeof value === type;

// The keywords that work-item.schema.json uses.
function* differences(schema, value, at) {
  if ('const' in schema && value !== schema.const) yield `${at}: must be ${schema.const}`;
  if (schema.enum && !schema.enum.includes(value)) yield `${at}: ${JSON.stringify(value)} is not one of ${schema.enum.join(', ')}`;
  if (schema.type && ![schema.type].flat().some(type => isType(value, type))) {
    yield `${at}: must be ${[schema.type].flat().join(' or ')}`;
    return;
  }
  if (typeof value === 'string') {
    if (schema.pattern && !new RegExp(schema.pattern, 'u').test(value)) yield `${at}: ${JSON.stringify(value)} does not match ${schema.pattern}`;
    if (value.length < (schema.minLength ?? 0)) yield `${at}: is empty`;
  }
  if (Array.isArray(value)) {
    if (schema.uniqueItems && new Set(value.map(v => JSON.stringify(v))).size !== value.length) yield `${at}: has an entry twice`;
    if (schema.items) for (const [i, entry] of value.entries()) yield* differences(schema.items, entry, `${at}[${i}]`);
  } else if (isType(value, 'object')) {
    for (const name of schema.required ?? []) if (!Object.hasOwn(value, name)) yield `${at}: ${name} is missing`;
    for (const [name, entry] of Object.entries(value)) {
      const known = schema.properties && Object.hasOwn(schema.properties, name) ? schema.properties[name] : schema.additionalProperties;
      if (known === false) yield `${at}: ${name} is not a known field`;
      else if (isType(known, 'object')) yield* differences(known, entry, `${at}.${name}`);
    }
  }
}

function check(root, slug, schema, mandatory, onMain) {
  const record = json(join(root, items, slug, 'work-item.json'));
  if (!isType(record, 'object')) return { summary: 'unreadable', findings: ['schema: the record is not an object'] };
  const tasks = list(record.tasks);
  const gates = list(record.gates);
  const done = tasks.filter(task => task?.status === 'done').length;
  const summary = `${record.status}, tasks ${done}/${tasks.length} done, gates ${gates.length}`;
  const version = schema.properties.recordVersion.const;
  if (record.recordVersion !== version)
    return { summary, findings: [`schema: record version ${JSON.stringify(record.recordVersion)} is unknown, expected ${version}; nothing else was checked`] };

  const findings = [...differences(schema, record, 'record')].map(text => `schema: ${text}`);

  for (const file of list(record.scope?.files)) {
    if (typeof file?.path !== 'string') continue;
    const full = resolve(root, file.path);
    if (!existsSync(full) || !statSync(full).isFile()) {
      findings.push(`hash: not compared, ${file.path} does not exist`);
      continue;
    }
    try {
      const blob = git(root, 'hash-object', '--', file.path);
      if (blob !== file.blob) findings.push(`hash: mismatch, ${file.path} is ${blob}, approved ${file.blob}`);
    } catch (error) {
      findings.push(`hash: not compared, ${file.path}: ${reason(error)}`);
    }
  }

  if (['reviewing', 'verifying'].includes(record.status) && tasks.length === 0 && gates.length === 0)
    findings.push(`consistency: ${record.status} without any task and gate`);
  if (record.status === 'gates-passed') {
    const missing = mandatory.filter(id => !gates.some(gate => gate?.id === id));
    if (missing.length > 0) findings.push(`consistency: gates-passed without the mandatory gates ${missing.join(', ')}`);
  }

  if (onMain?.has(slug) && !['gates-passed', 'abandoned'].includes(record.status))
    findings.push(['draft', 'awaiting-approval'].includes(record.status) && done === 0
      ? `parked: on origin/main as ${record.status} with no done task`
      : `stale: on origin/main as ${record.status}`);
  return { summary, findings };
}

function git(root, ...args) {
  return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function reason(error) {
  return String(error.stderr || error.message).trim().split('\n')[0];
}

function main() {
  if (process.argv.length !== 3) return console.log('Usage: node scripts/check-records.mjs <workspace root>');
  const root = resolve(process.argv[2]);
  const schema = json(join(foundation, 'schemas/work-item.schema.json'));
  const mandatory = json(join(foundation, 'base/policies/policies.json')).gates.mandatory;
  const folder = join(root, items);
  if (!existsSync(folder)) return console.log(`No records: ${folder} does not exist.`);

  let onMain = null;
  try {
    onMain = new Set(git(root, 'ls-tree', '-d', '--name-only', 'origin/main', `${items}/`).split('\n').map(path => path.split('/').pop()));
  } catch (error) {
    console.log(`Not checked, parked and stale: origin/main cannot be read (${reason(error)}).`);
  }

  const slugs = readdirSync(folder).filter(name => existsSync(join(folder, name, 'work-item.json'))).sort();
  let reported = 0;
  for (const slug of slugs) {
    let result;
    try {
      result = check(root, slug, schema, mandatory, onMain);
    } catch (error) {
      result = { summary: 'unreadable', findings: [`schema: the record cannot be read: ${reason(error)}`] };
    }
    console.log(`${slug}: ${result.summary}${result.findings.length > 0 ? '' : ', nothing to report'}`);
    for (const finding of result.findings) console.log(`  ${finding}`);
    if (result.findings.length > 0) reported++;
  }
  console.log(`${slugs.length} records, ${reported} with something to report. Nothing was changed.`);
}

try {
  main();
} catch (error) {
  console.log(`The check stopped: ${reason(error)}`);
}
