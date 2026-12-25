---
title: "Make a plan run its groups in parallel"
solves: "Your plan has many groups but they run almost one at a time."
kind: how
asks:
  - "Why does work run one group at a time?"
  - "How do I run agents in parallel with genie?"
  - "Can I run two wishes at the same time?"
  - "Como rodar vários agentes em paralelo?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/hacks"
---
Check each group's `depends-on` in `WISH.md`. `wish` builds its waves from those lines and the execution table. Groups with no dependency between them run together.

1. Remove a `depends-on` that only records the order you wrote the groups in. Keep the real ones.
2. Give parallel groups different files, or their own worktrees. Two writers on one file must run in sequence.
3. Run `genie wish lint`, then have the plan [reviewed](review-before-you-merge.md) again.

The run then takes about as long as its longest chain of dependencies.

Several approved wishes work the same way. Run `wish` on each, in the order their `depends-on` gives, and keep independent ones side by side. See them with:

```bash
genie board --wish auth-refactor
genie board --wish api-v2
genie task list --status in_progress
```

Parallel work needs an agent that has subagents, and it spends tokens faster.
