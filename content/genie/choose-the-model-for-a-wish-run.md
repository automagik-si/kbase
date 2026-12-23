---
title: "Choose which model each part of a /wish run uses"
solves: "Your runs spend a strong model on steps that only run a check or push a branch."
kind: how
asks:
  - "Which model does /wish use?"
  - "How do I use a cheaper model for the check step?"
  - "Can I force one model for the whole wish?"
  - "Como escolher o modelo do /wish?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/hacks"
---
Say it in the request. In Claude Code:

```text
/wish fix the date format in the export; use haiku for the gate and the publisher
```

By default the saved workflow runs the worker steps (scout, gate, publisher) on Sonnet and the reasoning steps (judge, executor, reviewer, repair) on Opus.

You can set three things:

| Setting | Effect |
|---|---|
| `model` | One model for every step |
| `gateModel` | Only the gate, which runs your check and reads the result |
| `publishModel` | Only the publisher, which pushes and opens the pull request |

`gateModel` and `publishModel` win over `model`.

In agents without saved workflows, the same steps run by hand and your agent's own settings pick the model.

Spend also follows scope. Give each task a clear finish line: "move the auth middleware into `src/middleware/auth.ts`", not "refactor the codebase".

To see whether it paid off, [read what the run cost](see-what-a-wish-run-cost.md).
