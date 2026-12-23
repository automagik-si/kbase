---
title: "See the same tasks from every git worktree"
solves: "You work in several git worktrees and need one task board for all of them."
kind: why
asks:
  - "Do git worktrees share the genie board?"
  - "My task does not show in the other worktree"
  - "Should I copy genie.db to a new worktree?"
  - "O board do genie funciona com worktree?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/hacks"
---
They already share it. Every linked worktree of a repository uses the same `.genie/genie.db`, found through git's common directory. There is nothing to sync between worktrees.

```bash
git worktree add ../feature-x -b feature-x
cd ../feature-x && genie task list
```

You see the same cards as in the main checkout.

Do not copy `genie.db` into a worktree, and do not commit it.

A second clone or another machine is different: it has its own database. To move the board there, read [See and add Genie tasks on the board](see-tasks-on-the-genie-board.md).
