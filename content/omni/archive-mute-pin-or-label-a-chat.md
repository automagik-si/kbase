---
title: "Archive, mute, pin or label a chat from the terminal"
solves: "You want to tidy a conversation without picking up the phone."
kind: look
asks:
  - "How do I archive a WhatsApp chat with Omni?"
  - "How do I mute or pin a chat from the CLI?"
  - "How do I turn on disappearing messages?"
  - "How do I know if a chat is a group?"
  - "Como arquivar ou silenciar uma conversa pelo Omni?"
checked: "2026-12-23 against omni's code at f05cb2521"
---
`omni chats list` shows the chat IDs.

| Task | Command |
|---|---|
| Archive, also on WhatsApp | `omni chats archive <chat-id> --instance <instance-id>` |
| Bring it back | `omni chats unarchive <chat-id> --instance <instance-id>` |
| Pin or unpin | `omni chats pin <chat-id> --instance <instance-id>` and `unpin` |
| Mute | `omni chats mute <chat-id> --instance <instance-id>` |
| Unmute | `omni chats unmute <chat-id> --instance <instance-id>` |
| Mark as read | `omni chats read <chat-id> --instance <instance-id>` |
| Disappearing messages | `omni chats disappearing <chat-id> --instance <instance-id> --duration 7d` |
| Hide or show in Omni's lists | `omni chats hide <chat-id>` and `unhide` |
| Label | `omni chats label <chat-id> follow-up` and `unlabel` |

`mute` lasts 8 hours unless you add `--duration` in milliseconds. `--duration` for disappearing messages is `off`, `24h`, `7d` or `90d`, and `24h` when left out. `archive` and `unarchive` without `--instance` change only Omni's record.

To list by label, use `omni chats list --label follow-up`.

## Group or direct chat

`omni chats list --type group` lists groups. `omni chats get <chat-id>` shows `isGroup`. An automation does not get `isGroup`: there, [test the chat ID](automation-conditions.md).
