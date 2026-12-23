---
title: "Let Claude Code hand work to mikro"
solves: "I want my coding agent to send bulk reading to a cheaper model."
kind: how
asks:
  - "How do I use mikro from Claude Code?"
  - "Does mikro have an MCP server?"
  - "How do I add mikro as an MCP tool?"
  - "mikro MCP server failed to connect"
  - "Como usar o mikro dentro do Claude Code?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/cli/reference"
---
Register mikro as an MCP server:

```bash
claude mcp add mikro -- mikro mcp
```

Or install the plugin from your installed copy. It points mikro at the project you have open and adds two skills:

```bash
claude plugin marketplace add ~/.mikro/mikro && claude plugin install mikro@mikro
```

Use one of the two, then check:

```bash
claude mcp list
```

Claude Code now has `mikro_query`, plus one tool for each [microagent](create-a-microagent.md) you have. `mikro_query` takes:

| Field | What it is |
|---|---|
| `prompt` | The task, complete on its own. The run cannot ask you questions |
| `context` | A file or folder, relative to the server's directory |
| `model` | Another model, as `provider/model` |
| `session_id` | Continue an earlier call of the same tool |

If the server fails to connect, check that `command -v mikro` works in the shell that starts Claude Code.

Other MCP clients can run `mikro mcp --dir /path/to/project`.
