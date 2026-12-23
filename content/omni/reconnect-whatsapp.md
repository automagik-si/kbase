---
title: "Reconnect WhatsApp after it disconnects"
solves: "Your WhatsApp instance was working and now it is disconnected."
kind: fix
asks:
  - "How do I reconnect WhatsApp in Omni?"
  - "Logged out from WhatsApp"
  - "Max reconnection attempts (5) exceeded"
  - "What is the difference between disconnect, logout and delete?"
  - "O WhatsApp desconectou do Omni, como reconectar?"
from: "https://docs.automagik.dev/omni/concepts/instances"
was: ["omni/concepts/instances"]
checked: "2026-12-23 against omni's code at f05cb2521"
---
Check the state, then reconnect:

```bash
omni instances status <instance-id>
omni instances restart <instance-id>
```

Omni retries a paired number five times on its own. After that you see `Max reconnection attempts (5) exceeded` and `restart` is your next step.

## If it says Logged out from WhatsApp

The link was removed, so you have to pair again:

```bash
omni instances connect <instance-id> --force-new-qr
omni instances qr <instance-id>
```

## Stop or remove an instance

| Command | What it does |
|---|---|
| `omni instances disconnect <id>` | Stops the connection. `connect` brings it back. |
| `omni instances logout <id>` | Clears the session. You must pair again. |
| `omni instances delete <id>` | Removes the instance. |

`omni instances list` shows your instances and their IDs.

Missed messages while it was down? See [recover missed messages](recover-missed-messages.md).
