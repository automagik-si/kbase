---
title: "Show which agent did what on the task board"
solves: "Every claim and comment on the board is signed \"cli\"."
kind: fix
asks:
  - "Why does the board show cli as the worker?"
  - "How do I set the worker name for genie task checkout?"
  - "GENIE_AGENT_NAME"
  - "Como identificar qual agente pegou a tarefa?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/hacks"
---
Set the name before the agent starts:

```bash
export GENIE_AGENT_NAME=my-agent
```

`genie task checkout`, `comment` and `report` then use it. Or pass it on one command:

```bash
genie task checkout <task-id> --worker my-agent
genie task comment <task-id> --worker my-agent -- 'started on the parser'
```

Without either, the name is `cli`.

Give parallel agents different names. Only the worker that holds a card can add its `report`, so use the same name from checkout to report.
