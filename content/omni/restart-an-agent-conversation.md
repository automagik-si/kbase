---
title: "Reset the agent for one chat, or wake a paused agent"
solves: "The agent is stuck in old context, or stopped after a handoff, and you want it to start fresh."
kind: how
asks:
  - "How do I clear the agent session for a chat?"
  - "How do I reset the bot conversation?"
  - "The agent stopped answering after a handoff"
  - "Como reiniciar a conversa com o agente?"
from: "https://docs.automagik.dev/omni/cli/messaging"
checked: "2026-12-23 against omni's code at f05cb2521"
---
Call the clear-session endpoint with the instance ID and the channel's chat ID:

```bash
curl -X POST https://omni.example.com/api/v2/chats/clear-session \
  -H "x-api-key: $OMNI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"instanceId":"<instance-id>","chatId":"15550100123@s.whatsapp.net"}'
```

You get `"success": true` and a new session ID. The next message starts a new agent session.

It also cancels pending follow-ups and unpauses the agent if it was paused for this chat. Your message history stays.

Sending only the trash emoji in the chat does the same kind of reset.
