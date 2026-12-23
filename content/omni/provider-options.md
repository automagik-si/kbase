---
title: "Omni provider schemas, flags and health check"
solves: "You need the right schema and flags to create or change a provider."
kind: look
asks:
  - "What provider types does omni support?"
  - "Claude Code providers require --project-path"
  - "Invalid schema openclaw"
  - "omni providers update model"
  - "Quais tipos de provider o Omni suporta?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/providers"
was: ["omni/cli/providers"]
---
`--schema` takes: `webhook`, `claude-code`, `agno`, `a2a`, `ag-ui`, `nats-genie`. The old `genie` and `openclaw` names are not accepted.

`create` requires `--name`, `--schema` and `--base-url`:

```bash
omni providers create --name my-project --schema claude-code \
  --base-url http://localhost:8882 \
  --project-path /path/to/project
omni providers test <provider-id>
```

A working one prints `Provider is healthy`. To do provider, agent and instance in one step, see [connect an agent](connect-an-agent.md).

| Flag | Use |
|---|---|
| `--api-key <key>` | Key for the backend |
| `--timeout <seconds>` | Default 60 |
| `--stream` | Streaming. On by default for new providers |
| `--default-agent-id <id>` | Agent to use, for schemas other than `claude-code` and `nats-genie` |

| Schema | Its flags |
|---|---|
| `claude-code` | `--project-path` (required), `--max-turns`, `--permission-mode` (`default`, `acceptEdits`, `bypassPermissions`, `plan`), `--model`, `--system-prompt` |
| `nats-genie` | `--agent-name` and `--target-agent` (required), `--team-name` with `{chat_id}`, `{thread_id}`, `{sender_id}` |

`update <id>` takes `--name`, `--base-url`, `--api-key`, `--timeout`, `--stream` or `--no-stream`, `--active` or `--no-active`, and the schema flags.

`--schema-config <json>` on `update` replaces the schema settings with your JSON and overrides the schema flags, so include every field you want to keep.

Other commands: `list --active`, `get <id>`, `test <id>`, `delete <id>`. For Agno: `agents <id>`, `teams <id>`, `workflows <id>`.
