---
title: "Keep the plan when the agent loses track or the session ends"
solves: "Your agent forgets the plan after a long session, a restart or a context reset."
kind: fix
asks:
  - "My agent keeps losing the plan"
  - "How do I resume work in a new session?"
  - "A task is stuck in_progress after the agent crashed"
  - "How do I move my genie board to another machine?"
  - "O agente esqueceu o plano, como retomar?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/skills/work"
---
Keep the plan in a file, not in the chat, then point the new session at it.

```text
/wish token-auth
```

This reads `.genie/wishes/token-auth/WISH.md` again and resumes an `IN_PROGRESS` wish. If you do not remember the name, use `/genie`: it looks for related wishes and brainstorms before it starts a new plan.

No plan file yet? [Write one](plan-work-bigger-than-one-task.md).

To see where things stopped:

```bash
genie board --wish token-auth
genie task status <task-id>
```

`task status` shows dependencies and the stage log.

If a card is still `in_progress` for a worker that is gone, confirm it is really gone, then free it:

```bash
genie task release <task-id>
```

For the next machine:

1. Commit `.genie/wishes/`.
2. Run `genie task export --write`, which writes `.genie/roadmap.json`. Commit it.
3. On the other machine, after you pull, run `genie task sync`.

The database `.genie/genie.db` stays local. Do not commit it.

A single `/wish` run that stopped resumes when you run it again with the same task and name. A brainstorm resumes from its `DRAFT.md`.
