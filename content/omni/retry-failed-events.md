---
title: "Check and retry events that failed"
solves: "A message was received but processing or delivery failed and you want to see why and try again."
kind: how
asks:
  - "What are dead letters in Omni?"
  - "How do I retry a failed message?"
  - "Where is omni dead-letters in the help?"
  - "How do I see the raw webhook payload?"
  - "Como reprocessar mensagens que falharam no Omni?"
from: "https://docs.automagik.dev/omni/cli/debug"
checked: "2026-12-23 against omni's code at f05cb2521"
---
Failed events are kept as dead letters. List them:

```bash
omni dead-letters list
omni dead-letters get <id>
```

Fix the cause, then retry:

```bash
omni dead-letters retry <id>
```

To close one without retrying:

```bash
omni dead-letters resolve <id> --note "handled by hand"
omni dead-letters abandon <id>
```

`omni dead-letters stats` gives the totals.

## See what was sent at each step

```bash
omni events list --since 1h
omni payloads list <event-id>
omni payloads get <event-id> error
```

The stages are `webhook_raw`, `agent_request`, `agent_response`, `channel_send` and `error`.

`dead-letters`, `payloads` and `logs` are hidden from the normal help. `omni --all --help` shows them.

## How much of it is kept

Omni stores all five stages and keeps them 14 days. To see or change that for one event type:

```bash
omni payloads config
omni payloads config message.received --retention 7 --store-webhook false
omni payloads stats
```

The other switches are `--store-agent-request`, `--store-agent-response`, `--store-channel-send` and `--store-error`. To delete what one event kept:

```bash
omni payloads delete <event-id> --reason "holds personal data"
```
