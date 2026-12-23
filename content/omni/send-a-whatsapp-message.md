---
title: "Send a message, photo or file from the command line"
solves: "You connected a channel and want to send something from the terminal."
kind: look
asks:
  - "How do I send a WhatsApp message with Omni?"
  - "How do I send an image or a PDF?"
  - "No instance specified. Use --instance <id> or set default"
  - "How do I send a location or a contact?"
  - "Como mandar uma mensagem pelo Omni?"
from: "https://docs.automagik.dev/omni/cli/messaging"
was: ["omni/cli/messaging"]
checked: "2026-12-23 against omni's code at f05cb2521"
---
```bash
omni send --instance <instance-id> --to +15550100123 --text "Hello"
```

You see `Message sent`. `--to` takes a phone number, a WhatsApp ID (`...@s.whatsapp.net` or `...@g.us` for groups), a chat ID or a person ID. To skip `--instance`, run `omni config set defaultInstance <instance-id>` once.

Add `--to` (and `--instance`) to each line below.

| To send | Command |
|---|---|
| Photo, video or document | `omni send --media ./photo.jpg --caption "Look"` |
| Voice note | `omni send --media ./audio.mp3 --voice` |
| Spoken text | `omni send --tts "Good morning"` |
| Reply to a message | `omni send --text "Yes" --reply-to <message-id>` |
| Reaction | `omni send --reaction "👍" --message <message-id>` |
| Sticker | `omni send --sticker <url>` |
| Contact | `omni send --contact --name "Sample Contact" --phone +15550100456` |
| Location | `omni send --location --lat 51.5 --lng -0.12 --address "Example Street"` |
| Forward | `omni send --forward --message <message-id> --from-chat <chat-id>` |
| Typing indicator | `omni send --presence typing` |
| Poll (Discord) | `omni send --poll "Lunch?" --options "Pizza,Sushi"` |
| Embed (Discord) | `omni send --embed --title "Status" --description "All good"` |

`--presence` takes `typing`, `recording` or `paused`.

If nothing reaches the phone, check `omni instances status <instance-id>`. For spoken text and voice files, see [send a voice note](send-a-voice-note.md).
