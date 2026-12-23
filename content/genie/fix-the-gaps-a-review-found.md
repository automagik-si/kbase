---
title: "Fix the gaps after a FIX-FIRST review"
solves: "A review returned FIX-FIRST and the agent keeps retrying without getting it right."
kind: fix
asks:
  - "My review says FIX-FIRST, what now?"
  - "The agent keeps trying the same fix again"
  - "How many repair attempts does genie make?"
  - "O que fazer quando o review volta FIX-FIRST?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/skills/fix"
was: ["genie/skills/fix"]
---
Run `fix` in the same session, and name the wish or group if you have one.

```text
/fix
```

In Codex it is `$fix`.

It finds why the work failed, sends a fixer after the blocking gaps only, runs the checks and asks a different reviewer to score the result.

The loop stops at your repair budget, 2 attempts by default. A new attempt needs a new approach or new evidence. Moving to another skill does not reset the count. To see or change it, read [Limit repair attempts](limit-repair-attempts.md).

When it stalls, it names the cause:

| Cause | What happens |
|---|---|
| `missing-context` | It gets the missing files, logs or criteria |
| `ambiguous-spec` | It asks which reading you meant |
| `env-tool-failure` | It repairs the tool or names the exact blocker |
| `overdesigned-plan` | The plan goes back to planning |
| `model-capacity` | It raises model or effort one step, only after ruling out the rest |

`fix` does not take MEDIUM or LOW findings. Send those to `deslop`, or accept them.

You do not need to run it inside `work` or `/wish`. Both repair on their own.
