---
title: "Get a second opinion before you build"
solves: "You are about to make a decision that is expensive to undo and want the case against it first."
kind: how
asks:
  - "I want a second opinion before I build"
  - "How do I make the agent argue against my plan?"
  - "Should I migrate? How do I ask a council?"
  - "What does gather-evidence mean in a council result?"
  - "Como pedir uma segunda opinião antes de implementar?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/skills/council"
was: ["genie/skills/council"]
---
Put the decision to `council`. It only assesses. It edits no file unless you ask.

```text
/council move our job queue from the database to Redis. Constraint: no downtime.
```

In Codex it is `$council`.

Separate subagents look at it, each without seeing the others: architecture, delivery, product, security and dissent. Dissent argues against the emerging answer. Put your constraints, evidence and open questions in the request, because the lenses do not see your conversation.

You get one of five decisions:

| Decision | What to do |
|---|---|
| `proceed` | Go ahead |
| `proceed-with-conditions` | Meet the listed conditions first |
| `revise` | Change the proposal |
| `stop` | Do not do it |
| `gather-evidence` | Find the missing fact, then ask again |

The result also lists where the lenses agree, the dissent in its own words, the evidence gaps and one next action.

The lenses can run on the same model. They are separate roles, not independent experts. A lens that did not answer is listed as not convened.

Then take the outcome to [a design](turn-an-idea-into-a-design.md) or [a pull request](deliver-your-first-task-with-wish.md).
