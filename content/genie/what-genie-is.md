---
title: "What Genie is and how a change moves through it"
solves: "I want to know what Genie does before I install it."
kind: why
asks:
  - "What is Genie?"
  - "Is Genie an agent or a CLI?"
  - "Does Genie run a background service?"
  - "Which coding agents work with Genie?"
  - "O que é o Genie e para que serve?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/index"
was: ["genie/index"]
---
Genie is a set of skills for coding agents, plus a small `genie` command line tool. It takes a task through a plan, the code and an independent review to a pull request. You merge it.

For one decided task, use the `wish` skill. Claude Code runs it as `/wish`, Codex as `$wish`, and other agents by name. See [your first task](deliver-your-first-task-with-wish.md).

Bigger work takes more steps:

1. `brainstorm` settles the idea into a `DESIGN.md`.
2. `wish` writes a `WISH.md` plan.
3. `wish` builds the approved plan.
4. `review` checks it, and `fix` repairs what blocks it.

Each review is done by an agent that did not write the work.

What stays in your repository:

- Designs, plans and review results, as markdown under `.genie/`. They go through git with your code.
- Task state, in a local database you can [view as a board](see-tasks-on-the-genie-board.md).

No Genie process stays running. Each `genie` command does its work and exits.

Claude Code also runs [saved workflows](saved-workflows.md). Other agents run the same stages by hand.

Questions or something to show? Join the [Automagik Discord](https://discord.gg/xcW8c7fF3R).
