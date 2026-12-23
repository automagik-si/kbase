---
title: "Fix \"API key is invalid or expired\""
solves: "The omni CLI no longer accepts your key."
kind: fix
asks:
  - "API key is invalid or expired"
  - "keyValid no in omni status"
  - "Not logged in for server, run omni auth login"
  - "Perdi a chave de API do Omni, como recupero?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/routes-persons-auth"
---
Check which server and key you are using:

```bash
omni auth status
```

If you have a valid key, sign in again:

```bash
omni auth login --api-key-stdin < key-file
```

If you run the server on this machine and lost the key:

```bash
omni auth recover
```

It needs PM2 on the same machine. It first tries to read the current key from the server process, and makes a new one if it cannot. To force a new key:

```bash
omni auth recover --rotate
```

After a rotation, update every script that used the old key.

On a remote server, ask its owner for a new key. See [create an API key](create-an-api-key.md).
