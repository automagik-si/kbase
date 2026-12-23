---
title: "Fire your own event from a script"
solves: "You want a script or a deploy job to start an Omni automation."
kind: how
asks:
  - "How do I trigger an event in omni?"
  - "Event type must start with \"custom.\""
  - "omni webhooks trigger example"
  - "Como disparar um evento manualmente no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/webhooks"
---
```bash
omni webhooks trigger \
  --type custom.deploy.completed \
  --payload '{"env": "production"}'
```

You see `Event triggered:` and the event ID. The type must start with `custom.`, or you get `Event type must start with "custom."`.

Every automation whose `--trigger` is `custom.deploy.completed` now runs.

Useful extras:

- `--idempotency-key <key>`: a second trigger with the same key publishes nothing and returns the first event's ID. Use it when your job retries.
- `--correlation-id <id>`: your own ID, to follow related events.
- `--instance <id>`: the instance the event is about.

Check what happened with `omni events trace <event-id>`.
