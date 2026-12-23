---
title: "Create an API key that can only do what it needs"
solves: "You want to give a script or a teammate access without your full key."
kind: how
asks:
  - "How do I create a read only omni API key?"
  - "How do I limit a key to one instance?"
  - "Either --profile or --scopes is required"
  - "Como criar uma chave de API no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/routes-persons-auth"
---
```bash
omni keys create --name monitoring \
  --scopes "messages:read,events:read" \
  --instances <instance-uuid> \
  --rate-limit 100 \
  --expires 2030-01-01T00:00:00Z
```

The key is printed once. Save it now.

You must pass `--scopes` or `--profile`. Profiles are `cs`, `personal`, `scout`, `coworker` and `admin`. An `admin` key asks for confirmation in an interactive terminal.

Change or stop a key:

```bash
omni keys list
omni keys update <id> --instances ""   # remove the instance limit
omni keys revoke <id> --reason "left the team"
```

Prefer `revoke` to `delete`. `delete` removes the key for good.

The other person signs in with:

```bash
omni auth login --api-url https://omni.example.com --api-key-stdin < key-file
```
