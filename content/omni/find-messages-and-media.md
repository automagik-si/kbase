---
title: "Read chats, search messages and download media"
solves: "You want to see what was said, find an old message, or save a received file."
kind: how
asks:
  - "How do I search WhatsApp messages in Omni?"
  - "How do I read a chat from the terminal?"
  - "How do I download a received file?"
  - "Como buscar mensagens antigas no Omni?"
from: "https://docs.automagik.dev/omni/cli/messaging"
checked: "2026-12-23 against omni's code at f05cb2521"
---
List chats, then read one:

```bash
omni chats list --instance <instance-id>
omni chats messages <chat-id> --limit 20
```

Useful filters: `chats list --unread`, `--type group` or `--search <name>`; `chats messages --since 1d` or `--search <text>`.

## Search everything

```bash
omni messages search "invoice" --since 30d
```

The default range is 7 days.

## Media

```bash
omni media list --instance <instance-id> --type audio,document
omni media download --message <message-id> --output ./file.pdf
```

`media list` wants the instance's UUID. Add `--remote-only` to see what is not downloaded yet.

`omni messages get <message-id>` shows one message with its transcription or description.
