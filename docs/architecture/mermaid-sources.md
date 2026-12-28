# Sources of the Mermaid diagram rules

The section "Writing Mermaid diagrams" in [gm-requirements](../../base/skills/gm-requirements/SKILL.md) holds our rules for diagrams. The text and the examples are our own. We took only points from the sources below. No text and no file of a source is in this repository.

The licence column gives what each source stated on 2026-12-28.

| Source | Licence | Points |
|---|---|---|
| [WH-2099/mermaid-skill](https://github.com/WH-2099/mermaid-skill) | MIT (stated in its SKILL.md metadata) | Quotes around labels, the word `end`, configuration in frontmatter, a check of each diagram |
| [veelenga/claude-mermaid](https://github.com/veelenga/claude-mermaid) | No licence confirmed. | No `style` in a `sequenceDiagram`, short lines in a label |
| [wanshuiyin/Auto-claude-code-research-in-sleep](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep), `skills/mermaid-diagram` | No licence confirmed. | `<br/>` for a new line, only the types that GitHub draws |
| [SpillwaveSolutions/design-doc-mermaid](https://github.com/SpillwaveSolutions/design-doc-mermaid) | No LICENSE file in the repository. Its README says "MIT License". | Only the types that GitHub draws |
| [Zolkos, A Mermaid Validation Skill for Claude Code](https://www.zolkos.com/2025/11/26/mermaid-validation-skill-for-claude-code) | No licence stated on the page. | A check of each diagram before the work is complete |
| [Mermaid documentation](https://mermaid.js.org/), from [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) | MIT (its LICENSE file, checked) | The points in the table below that name a page |

## Points about Mermaid

This table gives the source of each Mermaid point. We searched the text of the five pages on 2026-12-28. "Our own test" means that we did not find the point on those pages. We did those tests with `scripts/check-mermaid.mjs`, the parsed data and Mermaid 11.16.1 on 2026-12-28. We did not draw the diagrams.

| Point | Source |
|---|---|
| Quotes let a flowchart label hold special characters, for example parentheses. | https://mermaid.js.org/syntax/flowchart.html |
| A node label with a bracket, a brace or a parenthesis does not parse without quotes. | Our own test |
| Arrow text with a bracket, a brace or a parenthesis does not parse without quotes. | Our own test |
| The lowercase word `end` is not a node id. | https://mermaid.js.org/syntax/flowchart.html |
| A class label has double quotes, as in `class Animal["Animal with a label"]`. | https://mermaid.js.org/syntax/classDiagram.html |
| A class label without quotes does not parse. | Our own test |
| A relation label in an `erDiagram` can be one word without quotes. | https://mermaid.js.org/syntax/entityRelationshipDiagram.html |
| A relation label of more than one word does not parse without quotes. | Our own test |
| The form `state "text" as s2` has quotes. The form `s2 : text` has no quotes. | https://mermaid.js.org/syntax/stateDiagram.html |
| Quotes in the form `s2 : "text"` stay in the label. | Our own test |
| Quotes around a participant alias stay in the label. | Our own test |
| The word `end` can break a sequence diagram. | https://mermaid.js.org/syntax/sequenceDiagram.html |
| `end` and `END` do not parse as a participant id. | Our own test |
| The word `end` in a message parses without brackets. | Our own test |
| `end` closes a `loop`, an `alt` or an `opt` block. | https://mermaid.js.org/syntax/sequenceDiagram.html |
| `[end]` does not close a block. | Our own test |
| A semicolon in a sequence message is `#59;`. | https://mermaid.js.org/syntax/sequenceDiagram.html |
| A raw semicolon ends a state description or a transition label. The text after it becomes other states. | Our own test |
| `#59;` parses in a state description and in a transition label. | Our own test |
| `+` and `-` after the message arrow start and stop an activation. | https://mermaid.js.org/syntax/sequenceDiagram.html |
| `<br/>` makes a line break in a sequence message. | https://mermaid.js.org/syntax/sequenceDiagram.html |
| A `style` statement in a `sequenceDiagram` does not parse. | Our own test |

The sequence page says to put the word `end` in parentheses, quotes or brackets. Our rule is different, because of the tests above.

These points are our own choice. We did not find them as rules on the five pages:

- The list of characters in the rule for quotes is ours. A colon, an equals sign, a comma, a semicolon and an ampersand also parsed without quotes.
- The limit of 25 characters for each line of a label is ours.
- The use of `stateDiagram-v2` is ours. The [state page](https://mermaid.js.org/syntax/stateDiagram.html) says that it is an alias for `stateDiagram`. The two names parse.
- The use of frontmatter in place of an `%%{init}%%` line is ours. The two forms parse.

The rule for a sentence before each diagram was ours before this survey.
