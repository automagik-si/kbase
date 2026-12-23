---
title: "Run old events through automations again"
solves: "You added or fixed an automation and want it to see events from earlier."
kind: how
asks:
  - "How do I replay events in omni?"
  - "Another replay is already running"
  - "Does omni events replay send messages again?"
  - "Como reexecutar eventos antigos no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/events"
---
Count first. A dry run publishes nothing:

```bash
omni events replay --start --since 24h --types message.received --dry-run
omni events replay --status <session-id>
```

Without `--dry-run`, events are published to the live pipeline, so automations can send messages and call webhooks:

```bash
omni events replay --start --since 24h --types message.received
omni events replay --cancel <session-id>
```

Only one replay runs at a time.

**Know this before you use it:** a replayed event does not carry the original payload. It holds the instance ID, the channel, the text and replay markers. There is no `chatId` or `content`, so conditions and templates that use them will not work.

To run a `webhook` automation on one past event with its chat and text restored, use this instead:

```bash
omni automations execute <automation-id> --event <event-id>
```

For messages your agent missed while it was down, see [answer messages missed while offline](answer-messages-missed-while-offline.md).
