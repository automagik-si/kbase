---
title: "The message arrives but the agent does not reply"
solves: "Omni shows the incoming message, but your agent stays silent."
kind: fix
asks:
  - "Why is my agent not answering on WhatsApp?"
  - "Dropping inbound: did not pass reply filter"
  - "Dropping inbound: access denied"
  - "Dropping inbound: agent paused (handoff active)"
  - "The bot does not answer in groups"
  - "O agente não responde no WhatsApp"
from: "https://docs.automagik.dev/omni/concepts/agents"
checked: "2026-12-23 against omni's code at f05cb2521"
---
Look for the reason first:

```bash
omni logs warn --limit 200
```

| Log line contains | What to do |
|---|---|
| `did not pass reply filter` | `omni instances update <id> --reply-filter-mode all` |
| `access denied` | Allow the sender, see below |
| `message from self` | Test from another number |
| `first-party cross-instance sender` | The sender is another of your instances. `omni instances update <id> --allow-first-party` |
| `agent paused (handoff active)` | [Restart the chat](restart-an-agent-conversation.md) |
| `chat closed` | The chat was closed by the agent or an operator |

No line at all? Check that the instance has an agent with `omni instances get <id>`. If not, [connect one](connect-an-agent.md).

## Only answer some messages

In `filtered` mode, list what counts:

```bash
omni instances update <id> --reply-filter-mode filtered --reply-on-dm --reply-on-mention
```

## Access control

```bash
omni access mode <instance-id>
```

`blocklist` (the default) lets everyone in except denied numbers. `allowlist` blocks everyone except allowed numbers:

```bash
omni access create --type allow --instance <instance-id> --phone +15550100123
omni access pending <instance-id>
omni access approve <instance-id> <request-id>
```

In `allowlist` mode, unknown senders show up under `pending`.
