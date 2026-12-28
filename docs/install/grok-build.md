# Grok Build: install, limits and what was checked

A preview, made for testing. Grok Build installs the plugin `gm-engineer` for you, not for one workspace: one release for the whole machine. The commands install a release by its tag; a full commit hash works in its place.

What was checked, all in Grok Build 2.0.25 on Windows:

- `grok plugin validate` accepts the package.
- Version 0.4.0 installs from a local checkout of this repository (2026-12-26). `grok inspect --json` then lists the plugin with 46 skills and 14 roles named `gm-engineer:gm-<role>`, none twice, and the installed files are the Grok Build package.
- Its parts were tried before with a small test plugin from a local folder, in headless runs (`grok --prompt-file`) that use the background process of Grok Build.

Not verified yet:

- Installing from GitHub at a tag or commit.
- Any workflow of this version, `/gm-status` included.
- An interactive session, its slash menu and its approval questions, and a run without the background process. There the folder variable in a role file, and the MCP tools of a role with a tools line, may behave differently.

Known not to work: adding this repository by its GitHub address when `grok plugin marketplace list` already shows that address for another release. Grok Build takes that entry from what Claude Code recorded and answers `Marketplace source already configured`. This was seen with the former address of this repository, `GrayMoon.Engineering.git`, which release 0.3.4 was installed from; whether that entry also blocks the present address was not tried. On such a machine use a local checkout of the commit as the source in step 1: `grok plugin marketplace add PATH`, with the folder of the checkout in place of `PATH`.

You need Grok Build, Git, a GrayMoon workspace and GrayMoon MCP in Grok Build. CodeGraph is optional; the roles can use it only when Grok Build has its MCP server. Grok Build also takes the MCP servers that Claude Code has for the user, so on a machine with both nothing has to be registered twice. Claude Code is not needed.

1. Add the marketplace and install the plugin. Without `--trust` the install stops and only shows the source.

   ```sh
   grok plugin marketplace add https://github.com/Jandini/GrayMoon.Engineer.git --git-ref 0.6.1
   grok plugin install gm-engineer --trust
   ```

2. Check that it loaded:

   ```sh
   grok plugin list
   grok plugin details gm-engineer
   grok inspect --json
   ```

   The version is 0.6.1, and `grok inspect --json` should list 46 skills and 14 roles from the plugin `gm-engineer`. The Claude Code package has the same name, version and numbers, and no output of these commands is known that names the folder the package came from. So also start `grok` and run `/gm-engineer:gm-bootstrap`: the right package answers that bootstrap is not available in Grok Build in this version, and stops. When it starts to discover the workspace instead, it is the Claude Code package: stop it, approve nothing, remove the plugin and the marketplace as described below, and begin again with a later release.

3. Prepare the workspace by hand, because bootstrap is not available. Create a GrayMoon Feature for the test and change `.engineering/profile.json` there by hand, or write it from [the template](../../plugins/grok/foundation/templates/profile.json) as [profile.md](../../plugins/grok/foundation/docs/profile.md) describes:

   - `foundation.version` is `0.6.1`. With another version, or without a profile, every workflow stops at its first check. The same file is read by the Claude Code plugin, so an older release of it stops in this Feature.
   - `providers` has `grok`.
   - `models.grok` has an entry for each of the 14 roles. A workflow stops at a role without one. The template has the whole block with every role on `inherit`, the model of your session: copy it from there into an existing profile. Another model is the name that the tool `Task` of Grok Build accepts, not the id that `grok models` prints.
   - A workflow stops at its start when `agentOverrides` names a role it starts, also for another client, or when `workflowExtensions` gives it a step with a specialist role. Grok Build has neither in this version.

4. Start `grok` in the root of the Feature, the folder with `graymoon.json`, trust the folder when asked, and run `/gm-status`. When another plugin has a command with the same name, run `/gm-engineer:gm-status`.

Grok Build also reads the role files a workspace has in `.claude/agents/`, and lists them under their short names, `gm-spec-reviewer` beside `gm-engineer:gm-spec-reviewer`. The workflows start the roles of the plugin by the long name.

To remove it, uninstall the plugin and remove the marketplace by the name that the list shows:

```sh
grok plugin uninstall gm-engineer
grok plugin marketplace list
grok plugin marketplace remove NAME
```

The name `gm-engineer` stays under `[plugins] enabled` in `~/.grok/config.toml`. Delete it there by hand if you want.

## What Grok Build enforces for a role

| Role | Cannot write files | Cannot call a GrayMoon tool that commits, pushes or merges |
|---|---|---|
| Explorer, architect, planner, the three reviewers, evaluator, context manager, research specialist | Enforced by the tools line of the role | Not enforced. Only the instruction in the role's file |
| Test engineer | Not enforced. It needs a shell, and its file tells it to edit no product file | Not enforced |
| Lead, developer, documentation steward, integrator | They may write | Not enforced |

A workflow reads the state of the repositories before and after each role of the first row, and stops when one has a new commit or more changed files. That check finds a change afterwards; it prevents nothing, and it does not see a push, a merge or a pull request. GrayMoon itself lets a client commit and push only as far as a person allowed it, and decides about each merge. That permission is for the client or the Feature and not for one role.

Not available in Grok Build yet: `/gm-bootstrap`, a workspace's own specialists, role overrides and skills in the workflows, an order of model families, and a way to see which model a role ran on. The research specialist has no web search there, because its tools line gives it none.
