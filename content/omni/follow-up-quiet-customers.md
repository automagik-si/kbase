---
title: "Send a follow-up when a customer goes quiet"
solves: "The customer stops answering and you want your agent to write again later."
kind: how
asks:
  - "How do I set up follow ups in omni?"
  - "Can the bot message again if nobody replies?"
  - "omni follow-up set example"
  - "Como mandar follow-up automático quando o cliente não responde?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/management"
---
Set a sequence on an instance:

```bash
omni follow-up set instances <instance> '{
  "enabled": true,
  "schedule": { "kind": "fixed", "intervalsMinutes": [30, 120] },
  "maxFollowUps": 2,
  "promptTemplate": "The customer has been quiet for {{minutes}} minutes. Send a short, friendly reminder.",
  "stopOutsideMessagingWindow": true,
  "showTypingIndicator": true
}'
```

The text is a prompt for your agent, not the message the customer gets. Placeholders: `{{minutes}}`, `{{sequenceIndex}}`, `{{chatName}}`.

The scope is `agents`, `instances` or `chats`. The closest wins: chat, then instance, then agent. `"enabled": false` at one scope turns it off there.

```bash
omni follow-up get chats <chat-id>
omni follow-up unset chats <chat-id>   # inherit again
```

The JSON can also come from a file (`@follow-up.json`) or stdin (`-`).

For growing gaps, use `{"kind": "exponential", "initialMinutes": 15, "factor": 2, "maxMinutes": 720}`. `maxFollowUps` goes up to 50.

To stay silent at night, add:

```json
"quietHours": {"start": "22:00", "end": "08:00", "timezone": "America/Sao_Paulo"}
```
