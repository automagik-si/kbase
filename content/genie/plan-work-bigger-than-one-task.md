---
title: "Write a plan for work bigger than one task"
solves: "The change is too big for one pull request and you want a plan reviewed before anyone builds it."
kind: how
asks:
  - "How do I make genie write a plan instead of coding?"
  - "How do I create a WISH.md?"
  - "My task is too big for /wish"
  - "genie wish lint fails on my plan"
  - "Como criar um plano para uma tarefa grande?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/skills/wish"
---
Ask `wish` for a plan:

```text
/wish plan: move authentication from sessions to tokens
```

1. It writes `.genie/wishes/<slug>/WISH.md`: scope, decisions, success criteria, and groups with their files, criteria, validation and `depends-on`.
2. Check the structure:

```bash
genie wish lint
```

It writes nothing. Exit 0 is clean, 1 means findings, 2 means the folder you gave was refused. To check another checkout, use `genie wish lint --dir ../other`. It works in CI or a pre-commit hook.

3. An independent `review` scores the plan. On SHIP the plan is marked `APPROVED`.
4. Each group gets a card on the board:

```bash
genie task create --title "Token issue" --wish token-auth --group token-issue
genie board --wish token-auth
```

Then [run `wish` again to build it](run-an-approved-plan.md). The skill does the steps for you. The commands show what to check.

If open decisions keep you from writing testable criteria, [brainstorm](turn-an-idea-into-a-design.md) first.
