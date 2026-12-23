---
title: "Get messages you missed, or import old history"
solves: "The instance was offline, or you connected it and the old chats are not there."
kind: how
asks:
  - "How do I recover messages after a disconnect?"
  - "Why are my old WhatsApp chats missing?"
  - "How do I sync contacts and groups?"
  - "Como sincronizar o histórico do WhatsApp?"
from: "https://docs.automagik.dev/omni/concepts/instances"
checked: "2026-12-23 against omni's code at f05cb2521"
---
For a gap, ask for a backfill from a point in time:

```bash
omni resync --instance <instance-id> --since 2h --dry-run
omni resync --instance <instance-id> --since 2h
```

`--since` also takes `30m`, `1d` or an ISO timestamp.

To import history or lists, start a sync. `--type` is required:

```bash
omni instances sync <instance-id> --type messages --depth 30d
omni instances sync <instance-id> --type contacts
omni instances syncs <instance-id>
```

Types are `profile`, `messages`, `contacts`, `groups` and `all`. Depth is `7d` (default), `30d`, `90d`, `1y` or `all`. Add `--chat <jid>` for one WhatsApp chat.

What comes back depends on what the channel is willing to send. It may not be everything.
