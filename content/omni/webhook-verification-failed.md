---
title: "Fix \"Webhook verification failed\" on an Omni webhook source"
solves: "The service sending to your Omni webhook gets a 401."
kind: fix
asks:
  - "Webhook verification failed"
  - "Why does my omni webhook return 401?"
  - "Missing signature header"
  - "Webhook do Omni retorna 401, o que faço?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/webhooks"
---
The public URL `/api/v2/webhooks/ingress/<name>` gives the same 401 for every rejection. The server log has the real reason:

```bash
omni logs warn --limit 50
```

Check these:

1. The name in the URL is the source **name**, not its ID. Run `omni webhooks list`.
2. The source is enabled: `omni webhooks update <id> --enable`.
3. The source has a signature. Without one, the public URL refuses everything.
4. The header name and prefix match what the sender sends.
5. The secret is the same on both sides.

Set or replace the signature:

```bash
omni webhooks update <id> \
  --signature-algorithm hmac-sha256 \
  --signature-header X-Hub-Signature-256 \
  --signature-prefix 'sha256=' \
  --signature-secret-env HOOK_SECRET
```

A 400 is a different problem: the body is not a JSON object. Set the sender to JSON.

A service on your side that already has an Omni API key can post to `/api/v2/webhooks/<name>` with the `x-api-key` header instead.
