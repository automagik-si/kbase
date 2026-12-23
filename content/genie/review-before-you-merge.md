---
title: "Ask for an independent review of a diff, plan or design"
solves: "You want someone other than the author to check the work before it merges."
kind: how
asks:
  - "How do I get the agent to review my changes without fixing them?"
  - "Review this pull request with genie"
  - "What do SHIP, FIX-FIRST and BLOCKED mean?"
  - "Como revisar o código antes do merge?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/skills/review"
was: ["genie/skills/review"]
---
Run `review` and name the target and what it must satisfy.

```text
/review this branch against dev: empty input must be rejected
```

In Codex it is `$review`. The reviewer is a different agent from the author. It edits nothing and posts nothing.

It writes its criteria before it reads the work, then scores the work against them.

| Verdict | Meaning |
|---|---|
| SHIP | No critical or high gap, and the required checks pass |
| FIX-FIRST | Blocking gaps you can act on, or a failed check |
| BLOCKED | It could not judge: missing scope, decision, environment or evidence |

Findings marked CRITICAL or HIGH block. MEDIUM and LOW do not.

For a deeper pass, name a lens in plain words: architecture, code quality, documentation, performance, tests, rendered interface, repository hygiene, or security and supply chain.

A review of uncommitted work holds only for that exact state. Change a file and ask again.

After FIX-FIRST, use [`fix`](fix-the-gaps-a-review-found.md).
