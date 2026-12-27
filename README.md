# GrayMoon.Engineer

**Understand. Specialise. Engineer. Deliver.**

A plugin that gives your AI tool an engineering method for [GrayMoon](https://graymoon.io) workspaces: you describe a feature or a bug, and it goes through specification, plan, implementation, independent review and delivery, across all repositories. You approve the decisions that matter.

The plugin is called `gm-engineer`. It is a preview.

## Before you start

- A GrayMoon workspace, with your AI tool connected in GrayMoon Desktop under **Settings > AI agents**.
- Git, and Claude Code or Grok Build.
- Recommended: the [GrayMoon plugin](https://github.com/Jandini/GrayMoon.Skills#install), which teaches your AI tool the GrayMoon tools.

## Install in Claude Code

**1. Install the plugin.** In a terminal, in the folder of your workspace that has `graymoon.json`:

```bash
claude plugin marketplace add Jandini/GrayMoon.Engineer@0.5.0 --scope project
claude plugin install gm-engineer@graymoon-engineer --scope project
```

**2. Set up the workspace.** Start `claude` in the same folder, trust the folder when asked, and run:

```text
/gm-bootstrap
```

It looks at your repositories and proposes the setup. It writes nothing before you approve. Do this once per workspace, best in a GrayMoon Feature, and commit the result.

**3. Check it.** Run `/gm-status`.

**Working in a team?** The setup is in the workspace repository. Everybody else only does step 1.

| Good to know | |
|---|---|
| Why `--scope project` | The plugin is on in this workspace only. The files of the plugin stay in your user folder; the workspace gets a few lines in `.claude/settings.json` |
| Why `@0.5.0` | Everybody works with the version the workspace was set up for. When yours differs, the commands stop and say so |
| More than one workspace | Claude Code keeps one version of the plugin per computer, so use the same one in all of them |
| Update | There is no written procedure yet |
| Remove | `claude plugin uninstall gm-engineer@graymoon-engineer --scope project` |

## Use it

| Command | What it does |
|---|---|
| `/gm-develop` | Build a feature, from the idea to the delivery |
| `/gm-fix` | Reproduce a bug and fix it |
| `/gm-refactor` | Improve code without changing what it does |
| `/gm-discuss` | Look into an idea, change nothing |
| `/gm-specify` | Write the requirements and the design, and stop there |
| `/gm-review` | Independent review of the requirements and the code |
| `/gm-verify` | Build and test, and record the evidence |
| `/gm-deliver` | Check once more, merge and close |
| `/gm-status` | Where the work stands and what waits for you |
| `/gm-resume` | Go on with interrupted work |

For the workspace itself: `/gm-assess`, `/gm-refresh`, `/gm-models` and `/gm-evaluate`. For several features at once: `/gm-batch` and `/gm-decision-review`.

## Other AI tools

| Tool | |
|---|---|
| Grok Build | For testing only: `/gm-bootstrap` is not available there, so you prepare the workspace by hand. [Install in Grok Build](docs/install/grok-build.md) |
| Cursor | No plugin. The files are copied into the workspace. [Copied files](docs/install/copied-files.md) |
| Codex | Not available yet |

A workspace that already has `.engineering/manifest.json` uses the copied files too: `/gm-bootstrap` stops there, and a move to the plugin is not described yet.

## What was tested

The two install commands were run in Claude Code 2.1.358 on 2026-12-28, with a commit in place of `0.5.0`, because the tag did not exist yet. They work as written once it does. Not tested yet: `/gm-bootstrap` from start to end, and the other commands in version 0.5.0.

## More

- [Overview](docs/architecture/overview.md): roles, models, assessment, and how this repository is laid out and built
- [How the packages work](docs/architecture/README.md)
- [The profile](docs/profile.md) and [Git autonomy](docs/git-autonomy.md)
- [Credits](docs/architecture/credits.md): built on ideas of Superpowers, GitHub Spec Kit, Microsoft .NET Skills, Aaronontheweb/dotnet-skills and, with special thanks to Piotr Wieszyński, the Usualexpat Claude Plugins. See [NOTICE.md](NOTICE.md) for licences

Maintainer: **Matt Janda** (Matt.janda.Kingston@gmail.com).
