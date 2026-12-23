---
title: "Connect a Telegram, Discord or Slack bot"
solves: "You have a bot token and want Omni to receive and send with that bot."
kind: how
asks:
  - "How do I connect a Telegram bot to Omni?"
  - "How do I add my Discord bot?"
  - "Which Slack tokens does Omni need?"
  - "Como conectar um bot do Telegram no Omni?"
from: "https://docs.automagik.dev/omni/concepts/instances"
checked: "2026-12-23 against omni's code at f05cb2521"
---
Create an instance with the token, then connect it.

```bash
omni instances create --channel telegram --name "my-telegram" --telegram-token <bot-token>
omni instances connect <instance-id>
```

```bash
omni instances create --channel discord --name "my-discord" --discord-token <bot-token>
omni instances connect <instance-id>
```

Slack takes a bot token and an app token:

```bash
omni instances create --channel slack --name "my-slack" --slack-bot-token <bot-token> --slack-app-token <app-token>
omni instances connect <instance-id>
```

Then check the state:

```bash
omni instances status <instance-id>
```

You should see that it is connected. To use your own Slack user instead of the bot, see `--slack-auth-mode user` in `omni instances create --help`.

For WhatsApp, see [connect your WhatsApp number](connect-whatsapp.md).
