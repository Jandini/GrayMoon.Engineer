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
claude plugin marketplace add Jandini/GrayMoon.Engineer --scope project
claude plugin install gm-engineer@graymoon-engineer --scope project
```

This installs the latest release.

**2. Set up the workspace.** Start `claude` in the same folder, trust the folder when asked, and run:

```text
/gm-bootstrap
```

It looks at your repositories and proposes the setup. It writes nothing before you approve. Do this once per workspace, best in a GrayMoon Feature, and commit the result.

**3. Check it.** Run `/gm-status`.

**Joining a workspace that is already set up?** Only do step 1, with the version that workspace uses. It is `foundation.version` in `.engineering/profile.json`:

```bash
claude plugin marketplace add Jandini/GrayMoon.Engineer@0.6.3 --scope project
claude plugin install gm-engineer@graymoon-engineer --scope project
```

| Good to know | |
|---|---|
| Why `--scope project` | The plugin is on in this workspace only. The files of the plugin stay in your user folder; the workspace gets a few lines in `.claude/settings.json` |
| Latest or fixed | Without `@` you get the latest release, the state of `main`. With `@0.6.3` you get that release. The [releases](#releases) are listed below |
| Workspace and version | A workspace is set up for one version. When yours differs, the commands stop and say so |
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

## Releases

| Version | What is new |
|---|---|
| 0.6.3 | Says who runs which tests: a developer the tests of the change, the test engineer one run of the joined state, CI the full suite. Only one large run at a time on one computer, and no check is taken away |
| 0.6.2 | Follows version 2 of the GrayMoon MCP contract: a Feature can hold only some repositories of the workspace, and an agent adds the one the approved scope needs. Agents wait for a decision as long as GrayMoon allows, not at most 45 seconds |
| 0.6.1 | After a complete merge the delivery pulls the main checkouts of the workspace and names each repository that could not be pulled. The work counts as delivered only when none is behind |
| 0.6.0 | The specification reviewer checks `spec.md` and `design.md` before you approve them. Both documents use Simplified Technical English and Mermaid diagrams |
| 0.5.0 | First release of the plugin `gm-engineer`, for Claude Code, and for testing in Grok Build. Agents commit in Features by themselves where GrayMoon allows it |

## What was tested

The two install commands were run in Claude Code 2.1.358 on 2026-12-28, from a branch and from a commit, because `main` and the tag did not have the plugin yet. Not tested yet: `/gm-bootstrap` from start to end, and the other commands in version 0.5.0.

## More

- [Overview](docs/architecture/overview.md): roles, models, assessment, and how this repository is laid out and built
- [How the packages work](docs/architecture/README.md)
- [The profile](docs/profile.md) and [Git autonomy](docs/git-autonomy.md)
- [Credits](docs/architecture/credits.md): built on ideas of Superpowers, GitHub Spec Kit, Microsoft .NET Skills, Aaronontheweb/dotnet-skills and, with special thanks to Piotr Wieszyński, the Usualexpat Claude Plugins. See [NOTICE.md](NOTICE.md) for licences

Maintainer: **Matt Janda** (Matt.janda.Kingston@gmail.com).
