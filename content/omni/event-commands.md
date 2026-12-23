---
title: "Omni event commands: list, search, watch and count"
solves: "You need the right command and flags to look at what happened."
kind: look
asks:
  - "How do I watch omni events live?"
  - "How do I search messages in omni?"
  - "omni events stream flags"
  - "Como ver os eventos em tempo real no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/events"
was: ["omni/cli/events"]
---
| Goal | Command |
|---|---|
| Recent events | `omni events list --since 24h` |
| One chat | `omni events list --chat-id <id> --since 7d` |
| Custom events only | `omni events list --type 'custom.*'` |
| Search text | `omni events search "invoice" --since 7d` |
| One event | `omni events get <id>` |
| Watch live | `omni events stream --instance <instance>` |
| Watch failures | `omni events stream --errors-only` |
| Wait for one match | `omni events wait --type message.received --timeout 60` |
| Which types exist | `omni events types --since 7d` |
| Totals, last 24 hours | `omni events analytics` |
| Totals, ever | `omni events analytics --all-time` |
| Processing metrics | `omni events metrics` |

`list` also takes `--instance`, `--channel`, `--until` and `--limit` (default 50).

`stream` hides presence, delivered, read and progress events. Add `--all` to see them. `--since 1h` starts in the past. `--pretty` prints one readable line per event. `--ndjson` prints one JSON object per line:

```bash
omni events stream --ndjson | jq 'select(.type == "message.received")'
```

Stop a stream with Ctrl+C.
