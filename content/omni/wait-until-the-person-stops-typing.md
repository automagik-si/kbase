---
title: "Let the person finish before the agent answers"
solves: "People write in several short messages and your agent answers each one."
kind: how
asks:
  - "How do I group several messages into one agent turn?"
  - "What does --debounce-mode do?"
  - "The bot replies before I finish typing"
  - "Como fazer o bot esperar a pessoa terminar de digitar?"
checked: "2026-12-23 against omni's code at f05cb2521"
---
A debounce holds incoming messages for a moment and hands them to the agent together. It is off by default.

```bash
omni instances update <instance-id> --debounce-mode presence
```

`presence` waits until the person has been quiet for 5 seconds, and starts again while they type, up to 30 seconds from the first message.

| Flag | What it sets |
|---|---|
| `--debounce-mode` | `disabled`, `fixed`, `randomized` or `presence` |
| `--debounce-min <ms>` | The wait. In `randomized`, the shortest wait |
| `--debounce-max <ms>` | In `randomized`, the longest wait |
| `--debounce-group <ms>` | A different wait for group chats |
| `--debounce-restart-on-typing` | Start the wait again while the person types |
| `--debounce-max-wait <ms>` | In `presence`, the longest a message waits under constant typing |

Typing is only noticed on channels that report it. This delays what goes **to** the agent. To space out what comes **from** it, see [pause between replies](pause-between-agent-messages.md).
