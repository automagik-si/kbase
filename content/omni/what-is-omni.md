---
title: "What Omni is and what it connects"
solves: "You want to know if Omni can connect your messaging channels before you install it."
kind: why
asks:
  - "What is Omni?"
  - "Does Omni work with WhatsApp and Telegram?"
  - "Is there one API for WhatsApp, Discord and Slack?"
  - "What do I need to connect an AI agent to WhatsApp?"
  - "O que é o Omni?"
from: "https://docs.automagik.dev/omni/index"
was: ["omni/index"]
---
Omni is one CLI and one API for messaging channels. You connect a WhatsApp number, a Telegram bot, a Discord bot or a Slack app, then send, read and automate all of them the same way. It is open source (Apache 2.0) and you run it yourself.

Words you will meet:

- **Instance**: one connection, such as one WhatsApp number or one bot.
- **Agent**: the program that answers messages.
- **Provider**: the backend behind an agent, such as a webhook.
- **Route**: a rule that gives one chat or one person a different agent.

Common channel types for `--channel`:

| Channel | Type |
|---|---|
| WhatsApp, linked like WhatsApp Web | `whatsapp-baileys` |
| WhatsApp Cloud API from Meta | `whatsapp-business` |
| Telegram | `telegram` |
| Discord | `discord` |
| Slack | `slack` |

Omni also has adapters for several WhatsApp business providers, including Twilio, Gupshup and Zenvia.

Start here: [install Omni](install-omni.md), then [connect WhatsApp](connect-whatsapp.md) or [connect a bot](connect-telegram-discord-or-slack.md).

Questions or something to show? Join the [Automagik Discord](https://discord.gg/xcW8c7fF3R).
