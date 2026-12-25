---
title: "Find where an agent run is stuck"
solves: "A run stopped making progress and you cannot tell where."
kind: fix
asks:
  - "My agent is stuck, how do I debug it?"
  - "How do I see which tasks are blocked?"
  - "genie run stopped making progress"
  - "Como descubro onde o agente travou?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/hacks"
was: ["genie/hacks", "genie/test-a-microagent-prompt"]
---
Look at the install, then at the cards:

```bash
genie doctor
genie task list --status blocked
genie task list --status in_progress
genie task status <task-id>
genie board --wish my-wish
```

`task status` shows the card's dependencies and stage log. For a post-mortem, save the whole state as JSON:

```bash
genie task export > genie-state.json
```

If the cause is still unclear, ask your agent to run `/fix` and to find the cause only. It then investigates without editing source code, and opens a GitHub issue only if you ask.

Before you take over an `in_progress` card, confirm that its worker is gone. Time alone proves nothing. Then run `genie task release <task-id>`. Do not use `genie task done` to get unstuck: it says the work was done and reviewed.
