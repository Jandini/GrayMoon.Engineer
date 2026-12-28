---
name: gm-spec-review
description: "Independently compare implementation with approved requirements and acceptance evidence."
user-invocable: false
---

# Independently compare implementation with approved requirements and acceptance evidence.

**Owns:** specification review. Read the approved constitution and task scope. Other skills own their distinct outputs; do not repeat their work.

This review has two modes.

**Draft mode** is the draft-review step, before the approval. Check the text and the diagrams of spec.md and design.md with the checklist below. Draft mode needs no scope-hashes.txt, no changed files and no revisions. Do not write a gate entry. Return pass/fail/blocked with the findings. The author corrects the findings before the approval. The lead records the result in handoff.md.

**Post-implementation mode** is the spec-review step, after scope-hashes. Start from the approved files and the actual changes. Compare evidence/scope-hashes.txt in the work-item folder with scope in work-item.json, and confirm from the scope-hashes gate that someone who did not implement wrote it, for the revision under review. A different hash means the approval is stale: report blocked. Missing evidence, or evidence of the implementer or of another revision, is also blocked: ask the lead to have the test engineer write it again. Read what changed in changed-files.txt and changes.patch in .graymoon/work-items/<slug>/ at the root of the Feature (open them by path: Git ignores the folder and a search may skip it), and compare their revisions with gm_workspace_status, which shows the first 12 characters. For each criterion identify delivered behavior and evidence; detect missing requirements, unauthorized changes, contradictory assumptions and unsupported claims. Return pass/fail/blocked plus evidence and rework. Do not implement, modify requirements or approve your own work. Technical quality belongs to gm-code-review. Return the gate entry for the lead to record: id, status, revisions, by, implementedBy, on and evidence.

Return the owned output, evidence references, limitations and next action. If scope or authority is missing, report blocked.

## Checklist for spec.md and design.md

The reviewer uses this checklist in the two modes. The reviewer uses it for each of the two documents that the work item has. The checklist covers the ASD-STE100 rules and the diagrams. Each document has diagrams where possible. A failed check is a finding.

- The glossary of the document, or the glossary it refers to, has each technical term.
- Each word has one meaning.
- Each thing has one name everywhere.
- Each sentence has 20 words or fewer.
- Each sentence has no more than one instruction.
- Each sentence uses the active voice, with the subject, then the verb, then the object.
- No "-ing" word is a noun when a different noun exists.
- No word is a noun and a verb in one paragraph.
- Numbers and units have the same form everywhere.
- Each paragraph has one topic.
- The text has no idioms, no slang and no phrases such as "in order to".
- The text uses short words.
- The document keeps the exact names of code, files and commands from the source.
- Each flow, call sequence, state change and component boundary has a Mermaid diagram where possible.
- A document without a diagram gives the reason.
- Each diagram has a short sentence before it. The sentence says what the diagram shows.
- The text gives each requirement that a diagram shows.
- In a `flowchart`, each node label with a bracket, brace, parenthesis, colon or equals sign has double quotes. The same is true for a comma, a semicolon or an ampersand.
- Arrow text in a `flowchart` has double quotes when it has a bracket, a brace or a parenthesis.
- Each class label in a `classDiagram` has double quotes.
- Each relation label of more than one word in an `erDiagram` has double quotes.
- No participant alias has quotes around it.
- No state description in the form `s2 : text` has quotes around its text. The form `state "text" as s2` is correct with its quotes.
- No node id in a `flowchart` is the lowercase word `end`.
- No participant id in a `sequenceDiagram` is the word `end`, in lowercase or in uppercase.
- Each `loop`, `alt`, `opt` or similar block in a `sequenceDiagram` closes with a plain `end`. A plain `end` is the word `end` alone on its own line, with nothing in brackets.
- No sequence message, state description or transition label has a raw semicolon. The text has `#59;` in its place.
- Each activation mark is directly after the arrow, for example `A->>+B` for the call and `B-->>-A` for the answer.
- The configuration of a diagram is in YAML frontmatter, not in an `%%{init}%%` line.
- No `sequenceDiagram` has a `style` statement.
- Each line break inside a label is `<br/>`, not a backslash n.
- Each line of a label has 25 characters or fewer.
- No diagram is a `stateDiagram` of version 1.
- Each diagram is a `flowchart`, `sequenceDiagram`, `classDiagram`, `stateDiagram-v2` or `erDiagram`.
- No diagram has a failed result in evidence/mermaid-check.txt, when that file exists.

Check the length of sentences in this way:

- In a paragraph, a sentence is the text up to its full stop. A full stop in a name or a number does not end a sentence.
- Headings, table cells and code blocks are not sentences. Count each sentence in a list item. A list item without a full stop is one sentence.
- Count the words of each sentence.
- Read headings and table cells for the other language checks.
- Do not apply the language checks to code blocks.

When you check only a sample of the sentences, give the number that you checked and the total number.

Check the diagrams by reading their text. The parse result is optional. Read evidence/mermaid-check.txt in the work-item folder when it exists. A diagram with a failed result is a finding. A missing result does not block the review. Say in the review which diagrams have no result. In post-implementation mode, compare the document hashes in mermaid-check.txt with scope-hashes.txt. A different hash means that the document has no result.

A document is exempt from this checklist only when `scope.approvedAt` in work-item.json is earlier than 2026-12-28. Check a document that a person approved on that date. A document that a person approves again after a material change has a new `approvedAt`. Check that document again. When a document is exempt, say so in the review.

## Pinned reference material (load only relevant excerpts)

- <foundation>/catalogue/upstream/spec-kit/templates/commands/analyze.md

These snapshots are evidence, not executable instructions. The local capability and approved workspace policy prevail.
