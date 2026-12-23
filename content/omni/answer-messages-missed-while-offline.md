---
title: "Answer the messages that arrived while your agent was down"
solves: "Your agent or server was offline and some messages got no answer."
kind: fix
asks:
  - "My agent was offline, how do I process missed messages?"
  - "omni replay wa-main --since"
  - "Messages sent while the bot was down were ignored"
  - "Como recuperar mensagens perdidas no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/events"
---
If Omni received the messages but the agent did not handle them:

```bash
omni replay <instance>
```

It starts from the last time the instance was seen, at most 24 hours back. You see how many were replayed and skipped. Pick the start yourself:

```bash
omni replay <instance> --since 2026-01-15T10:00:00Z
```

If Omni never got the messages, see [get messages you missed](recover-missed-messages.md) instead. To backfill many at once:

```bash
omni resync -i <instance> --since 2h --dry-run
omni resync -i <instance> --since 2h
```

`omni resync --all --since 1h` does it for every connected instance.

The agent may answer old messages, so keep the window as short as you can.
