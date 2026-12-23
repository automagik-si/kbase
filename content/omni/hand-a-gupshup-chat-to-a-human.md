---
title: "Hand a chat to a human through the handoff API"
solves: "Your code must pause the agent and pass the customer to a person."
kind: how
asks:
  - "How do I do a human handoff in omni?"
  - "Gupshup handoff payload fields"
  - "404 on /v2/messages/handoff"
  - "Como transferir o atendimento para um humano no Omni?"
from: "https://docs.automagik.dev/omni/cli/providers"
---
Call `POST /api/v2/messages/send/handoff`:

```bash
curl -X POST https://omni.example.com/api/v2/messages/send/handoff \
  -H "x-api-key: $OMNI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "instanceId": "<instance-uuid>",
    "chatId": "<chat-id>",
    "to": "+15550100",
    "text": "A person will continue from here.",
    "dadosLead": "Asked about prices for a large plan",
    "motivoHandoff": "asked for a person",
    "handoffFields": { "city": "Curitiba" }
  }'
```

`instanceId`, `chatId`, `to` and `text` are required.

The agent is paused on that chat. On Gupshup, the handoff and the extra fields also go to Gupshup, where `handoffFields` fills your flow variables.

On a channel with no native handoff, the `text` is not sent. Omni only pauses the agent and records the handoff, so send the goodbye message yourself.

`extraInfo` is the old name of `dadosLead` and is still accepted. If you send both, `dadosLead` wins.
