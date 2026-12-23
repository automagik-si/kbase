---
title: "Close a turn that is stuck open"
solves: "A chat seems frozen because the agent never finished its turn."
kind: fix
asks:
  - "omni turn stuck open"
  - "How do I force close a turn?"
  - "The agent stopped answering one chat"
  - "Como fechar um turno travado no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/system"
---
List the open turns. Use `--json`, because the table shortens the IDs:

```bash
omni turns list --status open --json
```

Narrow with `--instance`, `--chat` or `--agent`. Close the one that is stuck:

```bash
omni turns close <turn-id> --reason "stuck on a timeout"
```

To close every open turn, for example before maintenance:

```bash
omni turns close-all --confirm --reason "maintenance"
```

Without `--confirm` it does nothing. It also closes turns that are working normally.

`omni turns stats` shows how many are open and how often they time out. If turns keep sticking, look at [why an event failed](find-why-an-event-failed.md).
