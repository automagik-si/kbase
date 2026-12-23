---
title: "Test an automation without running it, or find out why it did not run"
solves: "Your automation does nothing, or you want to try it before it sends anything."
kind: fix
asks:
  - "Why did my omni automation not run?"
  - "Conditions did not match (and)"
  - "Trigger did not match: event type differs from the automation trigger"
  - "How do I dry run an automation?"
  - "Minha automação não dispara, como descubro o motivo?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/automations"
---
Take a real event and dry run the automation against it. Nothing is sent.

```bash
omni events list --type message.received --limit 5 --json
omni automations test <automation-id> --event <event-id>
```

You get one of these:

- `Automation matched the event (dry run — nothing executed)`
- `Conditions did not match (and)`, with a table showing what each field held. `(unresolved)` means the field path is wrong. See [automation conditions](automation-conditions.md).
- `Trigger did not match: event type differs from the automation trigger`

If it matches but nothing happens live:

1. `omni automations list` must show `enabled` as `yes`. Turn it on with `omni automations enable <id>`.
2. Events that arrived while it was off are not acted on. To include them, run `omni automations enable <id> --replay-since <ISO timestamp>`.
3. `omni automations logs <id>` shows each run as `success`, `failed` or `skipped`, with the error.

To run the actions for real against that event:

```bash
omni automations execute <automation-id> --event <event-id>
```

`execute` calls your webhook for real. It does not check your conditions. The body it sends is the payload only, without the event envelope. `send_message` and `call_agent` actions do not work this way yet: they fail with a "dependency not provided". Test those with a real message.
