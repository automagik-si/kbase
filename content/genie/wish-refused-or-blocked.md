---
title: "Fix a /wish run that was refused or blocked"
solves: "/wish stopped without giving you a mergeable pull request."
kind: fix
asks:
  - "Why did /wish refuse my task?"
  - "The hooks are not live in the worktree"
  - "files over the maximum 25"
  - "wish says base branch main is rejected"
  - "O /wish recusou minha tarefa, o que eu faço?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/skills/wish"
---
Read the state and reason in the report.

`refused` means nothing was created. Follow the route it names:

| Route | Why | Do this |
|---|---|---|
| `plan` | More than 25 files or 2000 inserted lines estimated, or the change touches a protected area | [Write a plan](plan-work-bigger-than-one-task.md) |
| `brainstorm` | A product decision is open, or a linked design is not approved | [Settle the design](turn-an-idea-into-a-design.md) |
| `report` | The cause is unknown | Run `/fix` first. It finds the cause |

Protected areas include CI workflows, git and agent hooks, agent settings, `package.json` scripts, Makefile and similar task files, release scripts, and authentication, secrets or permissions.

`blocked` has other causes:

- **The hooks are not live in the worktree.** Your repository uses git hooks but there is no executable `pre-push` or `pre-commit` where git looks. Fix the hook install. It will not push over dead hooks.
- **No `gh`.** Install the GitHub CLI and sign in. Nothing was pushed.
- **No usable check.** Name the command in your request, so it is passed as `check` or `validation`.
- **A pull request exists and a check failed.** Look at it before you run again.

`main` or `master` as the base is rejected. Name an integration branch such as `dev`.

To retry after `blocked` or `missed`, run `wish` again with the same task and name. It reuses the worktree if it is clean and matches the remote. It never deletes your worktree or branch.
