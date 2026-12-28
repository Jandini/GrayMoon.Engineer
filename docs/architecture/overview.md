# Overview

What the foundation does and how the repository is laid out. How the packages are built is in [README.md](README.md).

## Existing workspaces: consolidate instructions, not repositories

For established workspaces with years of duplicated agent files, client-specific rule drift and old working documents, bootstrap performs a read-only instruction and documentation audit. Shared policy lives once in the workspace; local architecture and concise repository-specific guidance stay with the owning repository. Client-specific instruction files become verified lightweight entrypoints, not independently maintained copies. Standalone repository use, existing permissions, reference repositories and active feature worktrees must remain safe. Review the proposed migration separately before changing existing files. See [Instruction ownership and migration](../../docs/instruction-ownership.md).

## Workspace assessment and controlled autonomy

Bootstrap includes a ten-area [engineering assessment](../../docs/workspace-assessment.md), including [Git autonomy and delivery policy](../../docs/git-autonomy.md). Existing interactive Git restrictions are reviewed, not silently removed. Default is interactive. With the choice **Work in Features** in GrayMoon, Settings, AI agents, a client commits in Features without asking and asks once per Feature before it pushes: a person approves that work authorization on the Agents page, for a limited time. GrayMoon also decides whether a merge waits for the person there or runs under a standing approval the person switched on. Improvements are separately approved work items; no product changes during assessment. Run `/gm-assess` to reassess and `/gm-evaluate` to review effectiveness. Missing GrayMoon MCP operations block affected work rather than justify bypass.

## Models

The foundation names an order of model families for each role, not a model id, because what is available depends on the client and the account.

| Roles | Order |
|---|---|
| Architect, specification, technical and delivery reviewer | Fable, Opus, Sonnet, Haiku, Grok |
| Developer, lead, research specialist | Opus, Sonnet, Haiku, Grok |
| Explorer, planner, test engineer, documentation steward, integrator, evaluator, context manager | Sonnet, Haiku, Grok |

The Grok in this table is the model family, which only Cursor offers in this order; for the harness Grok Build no order exists yet, and a person names the models. Bootstrap, update and `/gm-models` find out what each client offers, propose the highest available model for each agent and write it after a person approved it; `/gm-refresh` only reports a difference. A workspace can exclude a family, for example because of its data retention. A person then checks which model really ran.

## One responsibility, one capability

29 capabilities (26 core, 3 conditional), 14 engineering roles and 16 agent-guided workflow entrypoints. The [skill ownership registry](../../base/skill-ownership.json) and [catalogue guide](../../docs/skill-catalogue.md) separate reusable knowledge from workflow commands. Parallel impact and upstream drift share one owner; verification is independent of implementation; permanent architecture belongs to each owning repository. Optional .NET 11, Native AOT and issue-tracker skills activate only when applicable. Workspace-specific skills must provide a distinct, source-backed domain responsibility.

## Architecture and lifecycle

- `base/`: portable policies, capability ownership, roles and workflows.
- `bootstrap/`: graph-first discovery, documentation audit and specialization.
- `catalogue/`: pinned upstream provenance and non-active reference snapshots.
- `providers/`: native projection and actual permission verification.
- `schemas/`, `templates/`, `evaluations/`: data contracts, work documents and evaluation scenarios.
- `scripts/`: the build that checks the sources and renders the delivered tree, and `check-records.mjs`, which reports on the work-item records of a workspace, and `check-mermaid.mjs`, which parses the Mermaid diagrams of documents.
- `dist/`: exactly what a workspace receives, with `manifest.json` holding the Git blob hash of every file.
- `tools/`, `tests/`: the earlier Python implementation, reference only.

The work item is independent of Jira/GitHub or any ID naming convention. Each feature has independent working documents and a handoff note. Permanent knowledge is reconciled in the owning repository; no work is reported as delivered until all required integration receipts and documentation retention are verified.

For work on the foundation itself, with the .NET 10 SDK or later, Git and bash (on Windows the one of Git for Windows): `dotnet run scripts/build.cs` checks everything, `dotnet run scripts/build.cs -- --write` renders `dist/` again, and `dotnet run scripts/build.cs -- --negative` proves that broken sources fail.

`node scripts/check-records.mjs <workspace root>` reports on the work-item records of a workspace: differences from the schema, approved files with another hash, states that do not fit the tasks and gates, and records on `origin/main` that are parked or stale. It needs Node and Git, only reads, does not fetch, and always ends with exit code 0, so it is a report and not a gate. A workspace does not receive it. A hash that differs is a stale approval only while the item is open: an approved document may change after the delivery.

`node scripts/check-mermaid.mjs <mermaid.min.js> <document.md>...` parses each Mermaid diagram of the documents and prints the result with the Git blob hash of each document. It needs Node, Git and the browser build of Mermaid, and writes no file. It ends with exit code 1 when a diagram does not parse or a code block is not closed. A workspace does not receive it. The check is optional: without a result the draft review rests on reading the text of the diagrams. The sources of the diagram rules are in [mermaid-sources.md](mermaid-sources.md).

The build checks the foundation, not a workspace. It is not an agent scheduler, CI oracle or authentication system. Approval authenticity, actual permission enforcement, client discovery, real native publish and GrayMoon/CodeGraph integration must be verified using the [acceptance scenarios](../../docs/acceptance.md). Use [REFRESH.md](../../REFRESH.md) to evolve a workspace, [UPDATE.md](../../UPDATE.md) to adopt upstream changes safely, and [REPLACE.md](../../REPLACE.md) once for an installation from before the manifest. See [NOTICE.md](../../NOTICE.md) for attribution and licensing.
