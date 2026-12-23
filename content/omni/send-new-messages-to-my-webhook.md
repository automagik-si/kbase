---
title: "Send every new message to your own webhook"
solves: "You want your own server to receive each message that arrives in Omni."
kind: how
asks:
  - "How do I forward WhatsApp messages to my webhook?"
  - "omni webhook on message.received"
  - "Can Omni POST every incoming message to my API?"
  - "Como mandar toda mensagem nova para o meu webhook?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/automations"
was: ["omni/cli/automations"]
---
Create an automation on `message.received` with a `webhook` action:

```bash
omni automations create \
  --name "Forward messages" \
  --trigger message.received \
  --action webhook \
  --action-config '{"url": "https://example.com/hook"}'
```

You see `Automation created:` and its ID. Send a message to a connected number, then check the run:

```bash
omni automations logs <automation-id>
```

Your server gets a POST with a JSON body: `id`, `type`, `payload`, `metadata` and `timestamp`. The text is in `payload.content.text`, the chat in `payload.chatId`. The headers `X-Omni-Event-Id` and `X-Omni-Delivery-Id` let you ignore a repeat.

The request times out after 30 seconds. Change that with `timeoutMs` in the action config.

To send a token, add headers. `{{env.NAME}}` reads a variable of the Omni server process, not of your shell:

```bash
--action-config '{"url": "https://example.com/hook", "headers": {"Authorization": "Bearer {{env.HOOK_TOKEN}}"}}'
```

To forward only some messages, see [automation conditions](automation-conditions.md).
