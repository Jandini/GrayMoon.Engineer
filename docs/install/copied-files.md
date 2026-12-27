# Copied files: Cursor, and workspaces that already have them

The files of the foundation are copied into the workspace, and no plugin is needed. Use this for Cursor, and for a workspace that already has `.engineering/manifest.json`.

1. In GrayMoon, add [GrayMoon.Engineer](https://github.com/Jandini/GrayMoon.Engineer) to your existing workspace as a reference repository and restore the checkout. The workspace repository and each managed repository remain independent Git repositories.
2. Open Claude Code or Cursor at the **workspace root** (the directory containing `graymoon.json`), not inside an individual product repository or the foundation. Make GrayMoon MCP available; use the existing workspace CodeGraph when available.
3. Paste the bootstrap prompt below into the client. No prior engineering configuration is required.
4. Review the proposed profile, documentation audit, permissions and the paths that will be created. Explicitly approve the copy when satisfied.
5. Restart the client; validate the actual integrations using [acceptance scenarios](../../docs/acceptance.md). Use `/gm-develop`, `/gm-batch`, `/gm-status`, `/gm-resume`, `/gm-refresh` or `/gm-deliver` where supported. `/gm-models` chooses the models of the agents again at any time.
6. Later, to adopt a newer foundation, use the update prompt below.

## Bootstrap prompt - copy and paste

```text
Execute GrayMoon.Engineer/BOOTSTRAP.md from the current
GrayMoon workspace root. If the foundation checkout uses a
different directory name, locate it by repository identity in
graymoon.json or GrayMoon MCP.

Treat GrayMoon.Engineer as a temporary reference repository,
not part of the product. Discover the workspace and every
managed repository using GrayMoon MCP and graymoon.json.
The root repository and managed repositories are independent
Git checkouts. Do not create or use Git submodules.

Use the existing workspace CodeGraph for fast code discovery
where available; verify important findings against actual
source code, configuration and existing documentation.

Select and specialise the foundation's non-overlapping skills,
agents, models, workflows and quality gates for this workspace.
Respect actual framework versions, Native AOT targets,
repository boundaries and existing issue-tracker conventions.

Find out which models Claude Code and Cursor really offer me now.
Give each role the highest available model of its order: Fable
first for architects and reviewers, with fallbacks down to
Sonnet, Haiku or, in Cursor, Grok. Never guess a model id. Show
me the choice for each agent with the profile.

Audit all existing AGENTS.md, CLAUDE.md, GEMINI.md, Cursor rules,
other client instructions and existing skills in the workspace
and every managed repository. Detect duplicate, divergent,
contradictory and obsolete guidance. Propose one canonical
shared policy in the workspace and one concise local instruction
source per repository, with verified thin client entrypoints.
Preserve standalone repository operation and genuine local rules.
Audit existing specifications, designs, prompts and architecture
documents. Propose reconciliation into the owning repositories,
with cross-repository architecture in the workspace repository.
Do not delete or rewrite existing instructions without a reviewed
migration plan and separate approval.
Perform a comprehensive workspace engineering assessment: architecture,
repository boundaries, instructions, documentation, build/CI,
dependencies, testing, AI readiness, parallel delivery and governance.
Preserve what works. Produce evidence-backed, prioritized improvement
proposals with benefits, effort, risk, dependencies and coverage gaps.

Review existing Git, branching, worktree, commit, push, publishing, PR,
integration and cleanup rules. Recommend commits in Features by the client's
own permission, and GrayMoon work authorizations for the push, instead of
repeated approvals where appropriate. Assess redundant Git/CI
activity and missing GrayMoon MCP capabilities. Preserve protections,
configured authorship, independent histories, CI and separate destructive
cleanup approval. Do not silently weaken existing rules. Default to
interactive until migration and runtime enforcement are reviewed.

Support parallel feature worktrees, isolated working documents,
independent verification and Clean Delivery.

Prepare a self-contained engineering profile for Claude Code
and Cursor that continues to work after the foundation is removed.
Present the assessment and improvement backlog, proposed autonomy policy,
legacy Git rule migration, repository coverage, proposed files, permissions,
documentation dispositions, unresolved decisions and the exact profile
with its hash.

Stop for my explicit approval before copying anything. Do not
modify product source, remove documents, commit, push or merge
during bootstrap discovery.
```

## Update prompt - copy and paste

For a workspace that already has the profile and should adopt a newer foundation. When it has `.engineering/` files but no `.engineering/manifest.json`, write REPLACE.md instead of UPDATE.md in the prompt. First add GrayMoon.Engineer to the workspace again as a reference repository, at the revision you want, and create a GrayMoon Feature for the update. Open the client at the root of that Feature and paste the prompt.

```text
Execute GrayMoon.Engineer/UPDATE.md from the root of the
current GrayMoon Feature. Use the UPDATE.md of the foundation
checkout, not the installed copy in .engineering/. If the
foundation checkout uses a different directory name, locate it
by repository identity in graymoon.json or GrayMoon MCP.

Work only in this Feature, never in the main checkouts. Take
the paths to keep from agentOverrides in .engineering/profile.json.
Follow the steps in their order and run the commands as written.

Run the check of step 1 first. When it does not end with "ready",
stop, write nothing and report what it printed.

Show me the plan of step 2: every file that is added, replaced,
removed or kept. Stop for my explicit approval before writing
anything.

After the write and the verification, bring the workspace's own
files along: the foundation version and revision in profile.json,
the kept agents and the specialists.

Find out which models each client in the profile offers me now,
and propose the highest available one of each role's order, with
its fallbacks. Never invent a model id. Write the models only
after I approve them. Then ask me to check in each client which
model the agents ran on, and wait for my answer.
Report one outcome for each agent: the expected model ran,
another model ran, or not checked. Never count an unchecked
agent as passed.

Review the diff with me at the end. Do not modify product
source or instructions written by people. Do not commit, push
or merge unless I ask for it, and then only through GrayMoon.
```

## Workspace layout - no Git submodules

```text
My.Workspace/                     # Independent workspace Git repository
  .git/
  graymoon.json                   # GrayMoon repository manifest
  Product.A/                     # Independent managed Git repository
  Product.B/                     # Independent managed Git repository
  GrayMoon.Engineer/              # Temporary GrayMoon reference repository
  .engineering/                  # Delivered after approved bootstrap
  .claude/                       # Native client configuration
  .cursor/                       # Native client configuration
```

GrayMoon manages repository restoration, dependency ordering and feature worktrees through its own manifest and MCP. There is **no requirement for Git submodules, `.gitmodules`, gitlinks, recursive submodule checkout or a monorepo**. Do not convert independent repositories to submodules. Existing unrelated submodules in a product repository, if any, are outside foundation management. Third-party reference snapshots are ordinary files, not submodules.

The installed profile operates without this checkout. Installation is a file copy that Git verifies; nothing from the foundation runs in the workspace. Git, GrayMoon MCP, optional CodeGraph and the native client remain external prerequisites. No tool permissions are silently granted.
