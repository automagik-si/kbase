---
title: "Back up Omni: what you can save, and what has no command"
solves: "You want a copy of your Omni setup before you change or move it."
kind: how
asks:
  - "How do I back up omni?"
  - "Is there an omni export command?"
  - "How do I copy an automation to another server?"
  - "Como fazer backup do Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/automations"
---
Omni has no command that backs up or restores a whole server.

**Automations** you can save one by one, as files:

```bash
omni automations list
omni automations get <id> --json > forward-messages.json
```

Create it again, on this server or another, from the file:

```bash
omni automations create --file forward-messages.json
```

The ID and timestamps in the file are ignored. Check any instance, agent and provider IDs inside it, because another server has different ones.

**The rest** (messages, instances, contacts, routes, keys) is in PostgreSQL. Media files are under the server's data directory. These commands show what is configured:

```bash
omni config get server.databaseUrl
omni config get server.dataDir
```

Back them up with your usual PostgreSQL and file tools. If you installed with `omni install --database-url`, that is your own database. We have not checked a restore procedure, so test yours before you need it.
