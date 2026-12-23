---
title: "Automation conditions: fields and operators"
solves: "You want an automation to run only for some messages."
kind: look
asks:
  - "How do I filter an omni automation by instance?"
  - "How do I ignore group messages in an automation?"
  - "omni automations --condition example"
  - "Why is my automation skipped when I use payload.content.type?"
  - "Como filtrar mensagens numa automação do omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/automations"
---
Pass a JSON array to `--condition`:

```bash
omni automations update <id> \
  --condition '[{"field": "content.type", "operator": "eq", "value": "text"}]'
```

Field paths start inside the event payload. Do not write `payload.` in front. The key is `operator`, not `op`.

| Field | What it holds (`message.received`) |
|---|---|
| `chatId` | The chat on the channel |
| `from` | The sender |
| `content.type` | Kind of content, such as `text` |
| `content.text` | The text |
| `instanceId` | The Omni instance |
| `channelType` | The channel |

| Operator | Matches when the field |
|---|---|
| `eq`, `neq` | equals, or does not equal, the value |
| `gt`, `gte`, `lt`, `lte` | compares as a number |
| `contains`, `not_contains` | holds, or lacks, the text or list item |
| `exists`, `not_exists` | is present, or absent |
| `regex` | matches the pattern |

All conditions must match. Add `--condition-logic or` to need only one.

To skip WhatsApp groups, whose chat IDs contain `@g.us`:

```json
[{"field": "chatId", "operator": "not_contains", "value": "@g.us"}]
```

Check your conditions on a real event before you rely on them: [test an automation](test-an-automation.md).
