---
title: "Check numbers, create groups and block contacts on WhatsApp"
solves: "You want to do WhatsApp account chores from the terminal."
kind: look
asks:
  - "How do I check if a number is on WhatsApp?"
  - "How do I create a WhatsApp group with Omni?"
  - "How do I get a group invite link?"
  - "Como bloquear um contato pelo Omni?"
from: "https://docs.automagik.dev/omni/concepts/instances"
checked: "2026-12-23 against omni's code at f05cb2521"
---
All commands start with `omni instances` and take the instance ID.

| Task | Command |
|---|---|
| Is this number on WhatsApp? | `omni instances check <id> +15550100123` |
| List contacts | `omni instances contacts <id> --search <name>` |
| List groups | `omni instances groups <id>` |
| Members of a group | `omni instances group-members <id> <group-jid>` |
| Create a group | `omni instances group-create <id> --subject "Test" --participants +15550100123 +15550100456` |
| Invite link | `omni instances group-invite <id> <group-jid>` |
| New invite link | `omni instances group-revoke-invite <id> <group-jid>` |
| Join with a code | `omni instances group-join <id> <code>` |
| Block or unblock | `omni instances block <id> <contact-id>` and `unblock` |
| Blocked list | `omni instances blocklist <id>` |
| Change your "about" | `omni instances update-bio <id> "Available"` |
| Change your picture | `omni instances update-picture <id> --url https://example.com/avatar.jpg` |
| Privacy settings | `omni instances privacy <id>` |

A group ID ends in `@g.us`.

## Reject a call

```bash
omni instances reject-call <id> --call-id <call-id> --from <caller-jid>
```

Omni publishes no event for a call, so an automation cannot reject one. The server log has a `Call received` line with `callId` and `from`:

```bash
omni logs info --limit 200
```
