---
title: "Update Omni, or repair it when it misbehaves"
solves: "Omni is out of date, or something broke after an install or update."
kind: how
asks:
  - "How do I update omni?"
  - "CLI and server version mismatch"
  - "omni doctor --fix"
  - "Como atualizar o Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/management"
was: ["omni/cli/management"]
---
Run these on the server machine.

Update:

```bash
omni update
```

It updates Omni and restarts the services that were already running. Add `-y` to skip questions, or `--no-restart` to update the CLI only.

Check the health:

```bash
omni status
omni doctor
```

`doctor` reports configuration drift, stale keys and version mismatch. Let it repair what it can:

```bash
omni doctor --fix
```

It does not touch the database files.

Start, stop and restart:

```bash
omni start
omni stop
omni restart
```

Still broken? Look at `omni logs error --limit 50`, or follow the server process with `omni logs --process api --follow`.
