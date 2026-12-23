---
title: "Reply in one chat without repeating IDs"
solves: "You send several commands to the same conversation and do not want to type the instance and recipient each time."
kind: how
asks:
  - "How do I open a chat in the Omni CLI?"
  - "No instance in context"
  - "No chat in context"
  - "How does an agent reply with omni say?"
  - "Como responder uma conversa pelo terminal?"
from: "https://docs.automagik.dev/omni/cli/messaging"
checked: "2026-12-23 against omni's code at f05cb2521"
---
Pick the instance, open the chat, then type:

```bash
omni use my-whatsapp
omni open +15550100123
omni where
omni say "On my way"
omni history --limit 10
omni close
```

`where` shows the chat you are about to write to. Check it before you send. `close` clears the choice and sends nothing.

| Command | Does |
|---|---|
| `omni say "text" --reply` | Quotes the message that started the turn |
| `omni react "👍" --message <message-id>` | Reacts |
| `omni speak "text"` | Sends a voice note |
| `omni done "text"` | Sends a last message and ends the agent's turn |
| `omni done --skip` | Ends the turn without sending |

In scripts you can set `OMNI_INSTANCE`, `OMNI_CHAT` and `OMNI_MESSAGE`, or pass `--instance` and `--chat`. Omni sets those variables for agents it starts in turn-based mode.
