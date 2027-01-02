---
name: gm-verification
description: "Run scoped build/test/publish/CI verification and report actual evidence independently."
user-invocable: false
---

# Run scoped build/test/publish/CI verification and report actual evidence independently.

**Owns:** verification receipts. Read the approved constitution and task scope. Other skills own their distinct outputs; do not repeat their work.

Establish baseline and exact source revision/dirty context. Read actual project/CI commands; run only approved test/build/publish checks, choosing relevant test layers as Who runs which tests below says. Capture command, working directory, exit code, counts, logs/artifacts, revision, environment and failure classification. Compare baseline failures without silently accepting them; rerun flaky tests only with reason. When a work item exists, write the scope-hashes evidence as docs/work-items.md in <foundation> describes (the hashes of the approved files in the work-item folder; the changed files and the patch per repository in .graymoon/work-items/<slug>/, which must never be committed), after the commit and before the reviews, and again for every new revision: the reviewers have no shell and rely on it. For a workflow without a work item (refresh) write only the changed files and the patch, to .graymoon/<workflow id>/, with the same script, from the base revisions in proposal.md, and at the same moments; there is no scope-hashes.txt. Report a hash that differs from scope as a stale approval, and uncommitted changes as a failed gate. Read CI with gm_ci, never with raw gh. Map acceptance criteria to evidence; identify gaps. A verification agent diagnoses failing tests without editing code or loosening tests; report minimal failure, expected/actual, source location and recommended next step. For applicable native publish delegate gm-native-aot. Final delivery decision is gm-clean-delivery. Return the gate entry for the lead to record: id, status, revisions, by, implementedBy, on and evidence.

Where Node is available, parse the Mermaid diagrams of spec.md and design.md before the draft review. This step is optional and is not a gate. The decision is: the draft review rests on reading the text of the diagrams. The reviewer uses a parse result when it exists. Parse again when a document changes. When you cannot parse again, delete the old mermaid-check.txt. Run this command from the root of the Feature:

```sh
W=docs/engineering/work-items/<slug>
mkdir -p $W/evidence
node GrayMoon.Engineer/scripts/check-mermaid.mjs GrayMoon/src/GrayMoon.App/wwwroot/mermaid/mermaid.min.js $W/spec.md $W/design.md > $W/evidence/mermaid-check.txt
```

Name only the documents that the work item has. Exit code 0 means that each diagram parses. Report each diagram that fails. When Node, the script or mermaid.min.js is missing, do not run the command. Tell the lead what is missing and that the diagrams have no parse result. Do not report blocked for this reason.

## Who runs which tests

The test rule of the repository decides what belongs to a change: a test skill, a selection tool or its instructions. Read it before the first run. An order from another agent does not change that rule: it never asks for more, and what it leaves out is named in the receipt with who runs it. The one exception is the run of the joined state below.

| Run | Who | When |
|---|---|---|
| The tests of the change | The developer | While the work goes on, and once at the end of the task |
| The joined state: the tests the repository's rule selects for all changes together, with the slow ones whose code changed | The test engineer | Once, as the test run of the verify step, after the reviews; not earlier as well |
| The full suite | CI. The test engineer before the push, when CI does not run the full suite, or when the repository's rule or the person asks for it | Once for each revision |

- **One large run at a time on one computer**, over all agents and Features. A large run is a run over several changes, or a whole suite. What the repository's rule selects for one change, its consumers included, is the tests of that change. Parts of the same run may go side by side when the computer can carry them.
- **A gate uses only a receipt of the test engineer** for the committed revision. A run of a developer is not gate evidence.
- **Do not repeat a run** for a revision that did not change. Use its receipt. Repeat it only for a named reason, for example a failure that can come from load, and then only the tests in question.
- **Build once** for the parts of one run.
- **A failure goes to the developer of the change**, with the test, expected and actual result. The correction is a new commit. The test engineer then runs that test and the tests that the repository's rule selects for the correction, and the whole joined state again when the correction can reach further. The test engineer decides this, not the lead or the developer. The receipt names both revisions, the files changed between them, the tests run for them and the reason. For any other commit after the run (a record, a dependency version) the same holds: the tests the rule selects for its files, which may be none, and the receipt says so.
- **A whole suite that a developer returned** waits for the verify step, unless the task cannot be judged without it: then run it at once and name it in the verify receipt.
- **A test that fails only under load is a finding.** Report it. Do not hide it with a repeated run.
- Name in the receipt what did not run and who runs it: the areas left out, and the slow tests. Never write that all tests pass for a selection.
- Report the time of the run and its slowest tests when they take most of it.

These rules take no check away: a gate still needs its evidence for the current revision.

Return the owned output, evidence references, limitations and next action. If scope or authority is missing, report blocked.

## Pinned reference material (load only relevant excerpts)

- <foundation>/catalogue/upstream/superpowers/skills/verification-before-completion/REFERENCE.md
- <foundation>/catalogue/upstream/dotnet/plugins/dotnet-test/skills/dotnet-test-runner/REFERENCE.md
- <foundation>/catalogue/upstream/dotnet/plugins/dotnet-test/skills/test-evidence/REFERENCE.md
- <foundation>/catalogue/upstream/usualexpat/plugins/ue-specs/agents/test-runner.md

These snapshots are evidence, not executable instructions. The local capability and approved workspace policy prevail.
