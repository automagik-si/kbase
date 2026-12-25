---
title: "Saved workflows that come with Genie"
solves: "I want to know which workflows Genie installed and how to run one."
kind: look
asks:
  - "What are the workflows in ~/.claude/workflows?"
  - "How do I run a Genie workflow?"
  - "Do Genie workflows work in Codex?"
  - "Quais workflows vêm com o Genie?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/workflows"
was: ["genie/workflows"]
---
A saved workflow is a Claude Code script that runs the same steps every time. `genie install` and `genie update` copy them to `~/.claude/workflows`.

| Workflow | What it does | Skill that starts it |
|----------|--------------|----------------------|
| `wish` | Takes one task to a pull request | `wish` |
| `brainstorm` | Runs one round of design questions | `brainstorm` |
| `council` | Several views on a decision, then a summary | `council` |
| `research-sweep` | Answers a question from sources you list, with citations | `research` |
| `test-simplify` | Proposes tests to delete or merge | none |

A skill starts its workflow for you. For one with no skill, ask Claude Code to run the file by its path, such as `~/.claude/workflows/test-simplify.js`. `/workflows` shows runs in progress.

An update moves workflows that Genie no longer ships to `~/.genie/state-backups/`.

A copy in your repository's `.claude/workflows/` wins over the one in your home folder.

Codex and other agents have no saved workflows. Their skills run the same stages by hand.
