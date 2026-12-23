---
title: "Turn a vague idea into a reviewed design before any code"
solves: "You have an idea, but the approach and scope are not decided and the agent starts coding anyway."
kind: how
asks:
  - "How do I stop the agent from coding before we agree on the design?"
  - "I have an idea but I do not know the scope yet"
  - "How do I continue a brainstorm from yesterday?"
  - "How does /brainstorm work?"
  - "Como planejar uma ideia antes de codar?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/skills/brainstorm"
was: ["genie/skills/brainstorm"]
---
Run `brainstorm` with your idea. It asks you questions and changes no code.

```text
/brainstorm let users export their reports
```

In Codex it is `$brainstorm`.

1. It works one round at a time. Each round brings at most four questions. Answer them and the next round runs.
2. When a fact is in your repository, it looks it up instead of asking you.
3. When nothing is open, it writes `.genie/brainstorms/<slug>/DESIGN.md`.
4. A reviewer that did not write the design returns SHIP, FIX-FIRST or BLOCKED.

A SHIP means you can go on to a [plan](plan-work-bigger-than-one-task.md) or to [one pull request](deliver-your-first-task-with-wish.md).

To continue later, run `brainstorm` again on the same topic. The state of every round is in `.genie/brainstorms/<slug>/DRAFT.md`.

If you edit `DESIGN.md` after the review, the approval no longer matches and it needs a new review.

If you stop a brainstorm, that slug stays stopped. Start again under a new name.

If the decisions are already made, skip this and use `wish`. If something is broken and you do not know why, use `report`.

## What each run ends with

| State | What it means | What to do |
|---|---|---|
| `round` | It has questions, or none yet | Answer them, or run it again |
| `done` | `DESIGN.md` has a verified SHIP | Go on to `wish` |
| `answered` | You ended it with a verdict and no design | Nothing |
| `blocked` | Something only you can settle, a BLOCKED review, or your stop | Read the reason |
| `failed` | An agent it needs returned nothing, or a piece is missing | Read which, then run it again |
