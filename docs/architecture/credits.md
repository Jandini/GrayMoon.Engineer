# Credits and upstream engineering foundations

GrayMoon.Engineer adapts established practices rather than installing competing development workflows. Selected upstream files are pinned, retained with their original licence and provenance under [catalogue/upstream](../../catalogue/upstream), and used as inert references, not auto-discovered skills, executable scripts or native agents. The local capability owns its responsibility; upstream instructions cannot override workspace policy.

| Upstream | Selected contribution | Local capability |
|---|---|---|
| [Superpowers](https://github.com/obra/superpowers) | Brainstorming, planning, test-first development, systematic debugging, independent subagent work, evidence-based verification and skill authoring | Requirements, Planning, TDD, Debug, Code Review, Verification, Skill Authoring |
| [GitHub Spec Kit](https://github.com/github/spec-kit) | Specification and requirement consistency analysis | Requirements, Specification Review |
| [Microsoft .NET Skills](https://github.com/dotnet/skills) | Version-aware C#, MSBuild, test runner/evidence, Blazor, Web API, AOT compatibility and .NET 11 process/JSON guidance | .NET, Verification, Native AOT, .NET 11 |
| [Aaronontheweb/dotnet-skills](https://github.com/Aaronontheweb/dotnet-skills) | C# concurrency supplement; no second general .NET/AOT skill | .NET |
| [Usualexpat Claude Plugins](https://github.com/mgpeter/usualexpat-claude-plugins) - **Piotr Wieszyński (mgpeter)** | Risk-aware batch development, context and research, deterministic state, independent test execution and progress monitoring | Detailed mapping below |
| [GrayMoon.Skills](https://github.com/Jandini/GrayMoon.Skills) | Installed GrayMoon operations and recovery | GrayMoon Operations bridge; no duplicated operational skills |
| CodeGraph | Existing workspace symbol/relationship intelligence | Code Intelligence, graph-first source verification |

## Usualexpat: selected high-value contributions

Special thanks to Piotr Wieszyński for the practical Claude engineering plugins and their MIT-licensed source.

| Upstream reference | How the idea is adapted |
|---|---|
| [ue-specs batch runner](https://github.com/mgpeter/usualexpat-claude-plugins/blob/6365e0ce1050c9df8b523ecdcfa07144e1eac3a9/plugins/ue-specs/agents/batch-runner.md) | Assumption log, risk classification, dependent-task parking, review and rework; high-risk assumptions cannot authorize implementation |
| [Batch workflow guide](https://github.com/mgpeter/usualexpat-claude-plugins/blob/6365e0ce1050c9df8b523ecdcfa07144e1eac3a9/plugins/ue-specs/skills/batch/references/batch-workflow.md) | Written batch queue, dependency-aware scheduling, bounded concurrency, handoff notes and per-feature gates |
| [spec-status](https://github.com/mgpeter/usualexpat-claude-plugins/blob/6365e0ce1050c9df8b523ecdcfa07144e1eac3a9/plugins/ue-specs/skills/spec-status/scripts/spec-status.sh) | Defined state order, stale-evidence and approval checks by reviewers, extended to multi-repo clean delivery |
| [Context Manager](https://github.com/mgpeter/usualexpat-claude-plugins/blob/6365e0ce1050c9df8b523ecdcfa07144e1eac3a9/plugins/ue-agents/agents/context-manager.md) and [Context Fetcher](https://github.com/mgpeter/usualexpat-claude-plugins/blob/6365e0ce1050c9df8b523ecdcfa07144e1eac3a9/plugins/ue-specs/agents/context-fetcher.md) | One Context Manager role, selective retrieval and source-linked handoffs |
| [Research](https://github.com/mgpeter/usualexpat-claude-plugins/blob/6365e0ce1050c9df8b523ecdcfa07144e1eac3a9/plugins/ue-agents/agents/research.md) | Version-specific SDK Research Specialist with official-source evidence |
| [Test Runner](https://github.com/mgpeter/usualexpat-claude-plugins/blob/6365e0ce1050c9df8b523ecdcfa07144e1eac3a9/plugins/ue-specs/agents/test-runner.md) | Independent verification role that reports failures without editing the implementation |
| [ue-workflows](https://github.com/mgpeter/usualexpat-claude-plugins/tree/6365e0ce1050c9df8b523ecdcfa07144e1eac3a9/plugins/ue-workflows) | Progress reporting from the work-item record; live Claude-specific UI mod remains optional |
| [ue-specs](https://github.com/mgpeter/usualexpat-claude-plugins/tree/6365e0ce1050c9df8b523ecdcfa07144e1eac3a9/plugins/ue-specs) | Defined lifecycle and persistent execution context |

See [pinned Usualexpat snapshots and provenance](../../catalogue/upstream/usualexpat/PROVENANCE.md) and [original MIT licence](../../catalogue/upstream/usualexpat/LICENSE), copyright (c) 2026 Piotr Wieszyński. Generic architect/reviewer/debugger prompts, direct Git orchestration, unconditional high-risk assumptions, Herdr dependence and competing spec lifecycle are deliberately not adopted.
