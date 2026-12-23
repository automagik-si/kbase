---
title: "Connect an agent so it answers your messages"
solves: "Messages arrive and you want a program or AI agent to reply to them."
kind: how
asks:
  - "How do I connect an AI agent to WhatsApp?"
  - "How do I make Omni call my webhook?"
  - "What is the difference between a provider and an agent?"
  - "How do I stop the bot from replying?"
  - "Como colocar um agente de IA no WhatsApp?"
from: "https://docs.automagik.dev/omni/concepts/agents"
was: ["omni/concepts/agents"]
checked: "2026-12-23 against omni's code at f05cb2521"
---
`omni setup agent` creates the provider and the agent and binds them to an instance in one step. For a webhook:

```bash
omni setup agent --instance <instance-id> --schema webhook --name my-agent --webhook-url https://agent.example.com/hook
```

The **provider** holds the address and key of your backend. The **agent** is what the instance hands messages to.

Other values for `--schema`:

| Schema | Also needs |
|---|---|
| `agno`, `ag-ui`, `a2a` | `--base-url` |
| `claude-code` | `--base-url` and `--project-path` |
| `nats-genie` | optional `--nats-url` |

By default the agent replies to every message. Add `--reply-filter filtered` to narrow it, then set the rules as in [the agent does not reply](agent-does-not-reply.md).

Check the result, then send a message from another number:

```bash
omni instances get <instance-id>
```

## Stop the replies

```bash
omni instances update <instance-id> --agent null
```

To give one chat a different agent, see [route one chat](give-one-chat-a-different-agent.md).
