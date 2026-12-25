---
title: "Which Genie skill to use for the job you have"
solves: "You do not know which Genie skill to ask for."
kind: look
asks:
  - "Which genie skill should I use?"
  - "What skills does genie have?"
  - "What is the difference between wish and work?"
  - "Qual skill do genie eu uso?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/skills/index"
was: ["genie/skills/index"]
---
In Claude Code, type `/` and the name, such as `/wish`. In Codex, type `$wish`. In other agents, ask by name or in plain words. If you are not sure, use `genie`: it picks the route and resumes a related plan.

| Your job | Skill |
|---|---|
| One decided change, ending in a pull request | [`wish`](deliver-your-first-task-with-wish.md) |
| An idea with open decisions | [`brainstorm`](turn-an-idea-into-a-design.md) |
| A plan for work bigger than one task | [`wish`, plan entry](plan-work-bigger-than-one-task.md) |
| Build an approved plan | [`wish`, with the plan's name](run-an-approved-plan.md) |
| A second opinion on a decision | [`council`](get-a-second-opinion-before-you-build.md) |
| A verdict on a design, plan or diff | [`review`](review-before-you-merge.md) |
| Close the gaps a review found | [`fix`](fix-the-gaps-a-review-found.md) |
| A failure with an unknown cause | `fix`, which finds the cause first |
| Proof that "done" is true | `verify` |
| Finish a merge or rebase with conflicts | `merge` |
| Answer a question from outside sources, with citations | `research` |
| Cut filler from prose or code | `deslop` |

`genie install` and `genie update` put these skills in your agents' skill folders.

Is a skill you used not in the list? See [what was removed](commands-and-hooks-genie-removed.md).
