---
title: "Install Omni and point the CLI at it"
solves: "You want Omni running on your machine, or the CLI talking to a server you already have."
kind: how
asks:
  - "How do I install Omni?"
  - "How do I connect the omni CLI to a remote server?"
  - "omni says Not authenticated"
  - "Como instalar o Omni?"
from: "https://docs.automagik.dev/omni/quickstart"
checked: "2026-12-23 against omni's code at f05cb2521"
---
Run the installer. It installs the CLI and sets up a local server.

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/omni/dev/install.sh | bash
```

Keep the API key it prints. Then check:

```bash
omni status
```

You should see the API address, `authenticated`, and the running services. If none are running:

```bash
omni start
```

## Only the CLI, for a server that already runs

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/omni/dev/install.sh | bash -s -- --cli
printf '%s' "$OMNI_API_KEY" | omni auth login --api-url https://omni.example.com --api-key-stdin
```

`--api-key-stdin` keeps the key out of your shell history. Put the key in `OMNI_API_KEY` first.

Next: [connect WhatsApp](connect-whatsapp.md).
