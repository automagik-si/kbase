---
title: "Edit, delete or star a WhatsApp message"
solves: "A message went out with a mistake, or you want to mark one to find it later."
kind: how
asks:
  - "How do I edit a message I already sent with Omni?"
  - "How do I delete a WhatsApp message for everyone?"
  - "How do I star a message?"
  - "How do I remove a reaction?"
  - "Como apagar uma mensagem enviada pelo Omni?"
checked: "2026-12-23 against omni's code at f05cb2521"
---
You need the message ID, the instance, and the chat's WhatsApp ID, such as `15550100123@s.whatsapp.net`.

```bash
omni messages edit <message-id> --instance <instance-id> --chat <chat-jid> --text "The right text"
omni messages delete <message-id> --instance <instance-id> --chat <chat-jid>
```

`delete` removes it for everyone. There is no undo.

| Task | Command |
|---|---|
| Star | `omni messages star <message-id> --instance <instance-id> --chat <chat-jid>` |
| Remove the star | `omni messages unstar <message-id> --instance <instance-id> --chat <chat-jid>` |
| Remove your reaction | `omni messages remove-reaction <message-id> --instance <instance-id> --emoji "👍"` |

To find the message ID, see [find messages](find-messages-and-media.md).
