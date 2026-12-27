# TODO: proposed improvements of the skills and roles

**Updated:** 2026-12-27. Foundation 0.4.0, at commit `237f63d`.

The proposals come from an audit of the skill, role and workflow texts against Claude Opus 5.6. Nothing here is implemented. This file does not authorize implementation, a commit or a release.

The audit read the texts; it ran no workflow. It did not cover the pinned upstream snapshots, all of the bootstrap and refresh procedures, or every rendered Grok Build file.

## Overview

| # | Improvement | Priority | State |
|---|---|---|---|
| 1 | Let the delivery reviewer verify a merge | High | Needs a decision |
| 2 | Say who asks the person at an approval step | High | Needs a decision |
| 3 | Make gm-skill-authoring a proposal only | Medium | Edit ready, build checked |
| 4 | Give the explorer a fallback it can carry out | Medium | Needs a decision |
| 5 | Start one agent for consecutive steps of a role | Medium | Needs a decision |
| 6 | Remove a maintainer note from the role prompts | Low | Edit ready, build checked |
| 7 | Clarify "fixture-based tests" in AGENTS.md | Low | Needs a decision |

## Needs a decision

### 1. Let the delivery reviewer verify a merge

- **Problem:** `base/skills/gm-clean-delivery/SKILL.md` and `docs/work-items.md` (Close) tell the delivery reviewer to read the result with `gm_operation`. In the Claude Code package its tools line does not have that tool, so the step `verify-receipts` cannot be done as written.
- **Decide:** is `gm_operation` strictly read-only, or can it also change a run, for example cancel or resume it? This repository does not say.
- [ ] Check the tool in GrayMoon.
- [ ] If it only reads: add `mcp__graymoon__gm_operation` to `readOnlyMcpTools` in `base/agents/delivery-reviewer.json` and to `readOnlyTools` in `scripts/build.cs`.
- [ ] If it can change something: have the integrator return the unshortened answer of `gm_operation`, and have the reviewer compare it with `gm_workspace_status`. Change both texts above.

### 2. Say who asks the person at an approval step

- **Problem:** a step with `requiresHuman` true belongs to the lead, and the entrypoint starts the lead as a subagent. A subagent cannot hold the conversation with the person. The text does not say who asks.
- **Proposed text:** "For a step with requiresHuman true, this session asks the person and passes the exact answer to the lead."
- [ ] Decide whether the session that runs the command asks.
- [ ] Change `base/workflow-entrypoint.md` or its entry in `providers/plugin/changes.json`, and check the Grok Build text in `changes.grok.json`.
- [ ] Run `/gm-specify` up to its approve step and see who asks.

### 4. Give the explorer a fallback it can carry out

- **Problem:** `base/skills/gm-workspace-discovery/SKILL.md` asks for "read-only filesystem/Git inspection" when MCP is unavailable. The explorer has no shell in the Claude Code and Grok Build packages.
- **Proposal:** limit the fallback to reading files, and report revisions and uncommitted changes as unknown.
- [ ] Decide between that and having a role with a shell collect the Git facts.
- [ ] Change the skill. `BOOTSTRAP.md` (Discover, step 1) has the same fallback, but is not limited to the explorer: check whether it can stay.

### 5. Start one agent for consecutive steps of a role

- **Problem:** the entrypoint starts an agent for the role of each step. `status` has three steps in a row, all for the lead. Each new agent reads its context again, which costs time and tokens.
- **Proposed text:** "Consecutive steps of the same role share one agent."
- **Keep:** a reviewer never shares an agent with the role whose work it checks, and the repository check around a read-only role stays.
- [ ] Decide, and change the same entrypoint text as in 2, in one go.
- [ ] Compare duration and tokens of `/gm-status` before and after.

### 7. Clarify "fixture-based tests" in AGENTS.md

- **Problem:** one line says to preserve fixture-based tests; a later one says that `tests/` belongs to the earlier implementation and must not be extended.
- [ ] Decide whether the first line means `tests/`, or the negative cases and filled examples in `scripts/`, and name them.

## Edit ready

Both were applied in a scratch clone on 2026-12-27. After rendering, the build check passed and all 180 negative cases were detected. That shows that the packages are consistent, not that the roles behave better.

### 3. Make gm-skill-authoring a proposal only

- **Problem:** `base/skills/gm-skill-authoring/SKILL.md` says "Write a workspace-owned workspace-* skill". Only the evaluator has this skill, and it must change nothing. The skill also calls its own output a skill proposal.
- [ ] Replace the last sentence of the instructions, from "Write a workspace-owned", with: "Propose a workspace-owned workspace-* skill, with its full text for each provider and its customSkills entry for profile.json, only for a distinct domain responsibility with evidence. A role that may write adds them after a person approved the proposal."

### 6. Remove a maintainer note from the role prompts

- **Problem:** the Claude and Cursor role files say "Enforce through native runtime configuration". A role cannot configure its own runtime. The Grok Build files no longer have the text.
- [ ] In `scripts/build.cs`, function `Agent`, write "Do not expand your scope." for every provider.
- [ ] Make the same change in `templates/agents/specialist.claude.md` and `templates/agents/specialist.cursor.md`.

## For every change

- [ ] Change the sources, run `dotnet run scripts/build.cs -- --write`, and commit the rendered files with them.
- [ ] Run `dotnet run scripts/build.cs` and `dotnet run scripts/build.cs -- --negative`.
- [ ] Add a negative case when the build gets a new consistency rule.
- [ ] Run the affected workflow in a trial workspace before a release.

## Keep as it is

These look repetitive or strict, but they protect something:

- the approval, commit and merge rules;
- the repository check before and after a role that must change nothing;
- the rule for asking again after an expired work authorization, repeated in several texts.
