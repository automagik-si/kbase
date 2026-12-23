---
title: "Find out why a message or event failed"
solves: "Something did not arrive or did not get an answer, and you do not know where it stopped."
kind: fix
asks:
  - "Why did my message not get a reply in omni?"
  - "How do I see omni errors?"
  - "omni event failed, how do I debug it?"
  - "Como descubro por que um evento falhou no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/events"
---
Start with the event. `--json` shows full IDs.

```bash
omni events list --since 1h --limit 20 --json
omni events get <event-id>
```

Then follow it:

```bash
omni events trace <event-id>        # what caused it and what it caused
omni journey show <correlation-id>  # timing of each step, channel messages only
omni payloads list <event-id>       # the raw data kept for each stage
```

The stages are `webhook_raw`, `agent_request`, `agent_response`, `channel_send` and `error`. Read one with `omni payloads get <event-id> error`.

If the event is not listed, or you see nothing wrong:

- Events that could not be processed: `omni dead-letters list`. See [retry failed events](retry-failed-events.md).
- An automation that failed or skipped: `omni automations logs <automation-id>`.
- Server errors: `omni logs error --limit 50`.

To watch it happen while you try again: `omni events stream --errors-only`.
