---
title: "Build an approved plan with wish"
solves: "You have an approved WISH.md and want agents to build it in order, with review."
kind: how
asks:
  - "How do I execute a wish?"
  - "How do I use /work?"
  - "Where did the work skill go?"
  - "wish says the plan is not approved"
  - "Do agents review each other in genie?"
  - "Como executar um plano aprovado?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/skills/work"
was: ["genie/skills/work"]
---
Run `wish` with the plan's slug:

```text
/wish token-auth
```

In Codex it is `$wish token-auth`. Up to version 6.261223.2 this was a skill of its own, `/work`.

The plan in `.genie/wishes/<slug>/WISH.md` must have the status `APPROVED`, or `IN_PROGRESS` to resume. If it does not, get it [reviewed](plan-work-bigger-than-one-task.md) first.

`wish` then:

1. Orders the groups by their `depends-on`.
2. Gives each group to its own worker, with its files and criteria.
3. Has a different reviewer check each group, and sends FIX-FIRST to [`fix`](fix-the-gaps-a-review-found.md).
4. Marks a card done only after SHIP and passing validation.

See progress from any terminal:

```bash
genie board --wish token-auth
genie task list --wish token-auth
```

A card shown as ready can still be waiting on another group. The plan holds the order.

A worker stops to ask you only for a destructive or irreversible action, a security decision, something outside its worktree, or a plan too broken to follow. Its other decisions appear as `Ruling:` lines in its report on the card.

The wish stays `IN_PROGRESS` until you merge and the plan's QA evidence is in. Without subagents in your agent, there is no independent review, and `wish` says so.
