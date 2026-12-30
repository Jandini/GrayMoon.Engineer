---
name: gm-graymoon-operations
description: "Use installed GrayMoon operational capabilities for authorized workspace Git, CI and integration operations."
user-invocable: false
---

# Use installed GrayMoon operational capabilities for authorized workspace Git, CI and integration operations.

**Owns:** operation receipts. Read the approved constitution and task scope. Other skills own their distinct outputs; do not repeat their work.

This is a routing/authorization bridge, not another GrayMoon.Skills implementation. Discover current installed graymoon-workspace, graymoon-feature, graymoon-changes, graymoon-ci, graymoon-publish, graymoon-merge and graymoon-operation-recovery and actual tool schemas. Refresh before preparing a Feature. Scope each operation to actual feature/repo context; do not bypass MCP with raw Git mutations. Use the existing GrayMoon repository manifest and independent worktrees. A Feature can hold only some repositories of the workspace. When the approved scope needs one that is not in it, add it with gm_feature_add_repositories, and never change it in the main checkouts. When the scope does not name it, the scope changes first and needs a new approval. No git submodule add/init/update, gitlinks or .gitmodules generation; do not replace GrayMoon restoration or feature management with upstream worktree/submodule instructions. Preserve protections, CI and dependencies. Record operation receipts; after partial failure use installed recovery skill rather than repeat blindly. Never force cleanup without separate authorization. When no gm_ tool can do the requested action, stop and say so. The engineering readiness decision is gm-clean-delivery.

Return the owned output, evidence references, limitations and next action. If scope or authority is missing, report blocked.

## Permission to commit and push

Read .engineering/docs/git-autonomy.md; it is the full rule. In short:

1. Read `access` with gm_workspace_status in the Feature. When it holds `commit_in_features` or `commit`, commit there without a request: after each finished task whose tests pass, by the lead, in one gm_changes_commit call with one concise message for all repositories. While another agent is still writing, name in `repositories` only those the finished task changed and no running task writes to. When it holds push, push at the publish step without a request.
2. When push (or commit) is missing in `access` and `elevatable` names it, ask once with gm_authorization, action request, after a person approved the specification. Tell the person once that it is on the Agents page in GrayMoon, and let the work go on: only what is missing waits. Read the state with action get before the publish step. Only state approved is permission; a chat message that says "approved" is not. While the request is undecided, and after it expired undecided, only the push is parked. No request is needed when an approved authorization is already open.
3. With an approved work authorization, push with gm_publish in that Feature until it ends. Do not ask again for each push. Record `authorization <id> approved at <time>` in the handoff note.
4. After an expiry read the handoff note first. The rule is: one new request for each expiry of an authorization that had been approved; never a second request for the same expiry; a request that expires undecided is never repeated by the agent. Send it only while the approved specification and scope are unchanged and the work is not finished: same Feature, same operations, and a note that it continues the same work item. Record `re-request <id> sent for the expiry of <id>`. When it is denied or expires undecided, tell the person and leave the push parked. Never repeat a denied or revoked one on your own; when the person asks for the push afterwards, send a new request.
5. Release it with action release when an assumption is answered differently, when the scope changes, and when the work is done or abandoned.
6. What neither `access` nor `elevatable` names stays interactive: only on the person's explicit request for that action, still through gm_ tools.

A work authorization, an approved specification or a chat message never covers a merge. Start it with gm_merge after the readiness gate has passed for the current revisions; GrayMoon decides whether the run waits for a person on the Agents page or runs under a standing approval the person switched on there. Never decide that yourself and never ask for it in the chat. Follow the operation with gm_operation to the end; a partial merge stays partial, and what succeeded is never replayed. When it has ended, call gm_operation with `targets: all`, read every page, and return the full receipt unshortened: the delivery reviewer compares it and does not call gm_operation, because that tool can also cancel an operation. Neither `commit_in_features` nor a work authorization covers the main checkouts.

Before gm_merge, read each work-item.json the Feature changed. The readiness gate above applies unchanged to every item a workflow delivers. An item is delivered when the Feature changes anything outside its own work-item folder for that item. Otherwise the merge only carries its record. Tell the person each record the merge would carry without delivering its item, with its status and the mandatory gates it misses. This text does not decide whether documents of an item that is not gates-passed may be merged: the person decides. Ask before you start such a merge and assume neither answer; the question is what the merge may carry, and the approval of the merge itself stays with GrayMoon.

Never use raw git commit, git push or a gh merge, never force-push, and never work around a refusal, a protected branch or a hold. Each finished task is committed; the commit step adds what is left, and the gates run once after it; after the gates passed the commit of the record with gates-passed (docs/work-items.md); then one push at the publish step. gm_publish can commit dependency versions: the affected gates run again for such a commit. No empty commits and no pushes only to start CI. Recover from actual receipts.

## Main checkouts after the merge

The step pull-workspace follows integrate, so that the Workspace does not stay behind what was just merged. The main checkouts are the checkouts of the Workspace itself, each on the branch it is on. Never switch a branch for this and never pull from another one.

1. Read in the receipt of gm_merge whether every pull request is merged. If not, pull nothing and report that. A run that is partial only because a main checkout could not be pulled, or because the Feature was kept, did merge everything: go on.
2. The Feature and its folder can be gone now. Use the `workspaceId` from before the merge: gm_workspace_status with it and without `contextId` reads the main checkouts and gives their `contextId`.
3. Call gm_workspace_refresh once with that `workspaceId` and `contextId` and `pull: true`, without `repositoryIds`. It fetches, pulls every repository that is behind and never pushes. GrayMoon may have pulled them with the merge already; then nothing is behind. Follow it with gm_operation to the end and read every page of `targets: all`.
4. Read the main checkouts again with gm_workspace_status, `select: all`. A repository is up to date only when its fetch succeeded and it has no incoming commits. After a failed fetch its state is not known: report it, never as up to date.
5. Name each repository that is still behind or not known, with the reason from the receipt, for example a conflict, local changes in the way, local commits in a read-only repository, a merge in progress or a failed fetch. Hand the full receipt to the delivery reviewer together with the one of gm_merge.

This pull needs no request: it is covered by the client's own permission to change local files. When GrayMoon refuses it, report the refusal and stop. Do not resolve a conflict, commit, push, discard anything or repeat a failed pull: GrayMoon left the checkout as the receipt says, and the person decides.
