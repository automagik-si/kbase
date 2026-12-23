---
title: "Saved workflows that come with Genie"
solves: "I want to know which workflows Genie installed and how to run one."
kind: look
asks:
  - "What are the workflows in ~/.claude/workflows?"
  - "How do I run a Genie workflow?"
  - "Do Genie workflows work in Codex?"
  - "Quais workflows vêm com o Genie?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/workflows"
was: ["genie/workflows"]
---
A saved workflow is a Claude Code script that runs the same steps every time. `genie install` and `genie update` copy them to `~/.claude/workflows`.

| Workflow | What it does | Skill that starts it |
|----------|--------------|----------------------|
| `wish` | Takes one task to a pull request | `wish` |
| `brainstorm` | Runs one round of design questions | `brainstorm` |
| `council` | Several views on a decision, then a summary | `council` |
| `docs-audit` | Ranks where docs differ from the product | `docs` |
| `research-sweep` | Answers a question from sources you list, with citations | `research` |
| `skill-audit-sweep` | Sorts skills into keep, improve, merge or retire | `skill-audit` |
| `skill-intake` | Judges skills from outside the catalog | `skill-audit` |
| `workfly` | Builds a new saved workflow | `workfly` |
| `evidence-gate` | Checks claims against files and commands | none |
| `observability-review` | Proposes rule changes from traced sessions in Phoenix | none |
| `pm-ledger-verify` | Challenges uncommitted edits to a plan's records | none |
| `test-simplify` | Proposes tests to delete or merge | none |

A skill starts its workflow for you. For one with no skill, ask Claude Code to run the file by its path, such as `~/.claude/workflows/test-simplify.js`. `/workflows` shows runs in progress.

A copy in your repository's `.claude/workflows/` wins over the one in your home folder.

Codex and other agents have no saved workflows. Their skills run the same stages by hand.
