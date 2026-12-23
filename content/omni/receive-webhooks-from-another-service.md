---
title: "Let another service send events into Omni"
solves: "You want GitHub, a shop or your own script to start automations in Omni."
kind: how
asks:
  - "How do I create a webhook source in omni?"
  - "What URL do I give GitHub to send events to Omni?"
  - "omni webhooks create signature secret"
  - "Como receber um webhook externo no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/webhooks"
was: ["omni/cli/webhooks"]
---
Create a source with a signature secret. The secret must be at least 8 characters. Read it from a variable so it does not stay in your shell history:

```bash
export HOOK_SECRET='choose-a-long-secret'
omni webhooks create --name github-events \
  --signature-algorithm hmac-sha256 \
  --signature-header X-Hub-Signature-256 \
  --signature-prefix 'sha256=' \
  --signature-secret-env HOOK_SECRET
```

The output shows the URL: `POST /api/v2/webhooks/ingress/github-events`. Put your server's public address in front and give that to the service, with the same secret. The body must be a JSON object.

Each delivery becomes the event `custom.webhook.github-events`. Use it as an automation trigger:

```bash
omni automations create --name "On push" \
  --trigger custom.webhook.github-events --action log \
  --action-config '{"level": "info", "message": "got one"}'
```

Other algorithms are `hmac-sha1` and `token-match` (the header carries the secret itself).

To get one event type per kind of delivery, add `--event-type-mapping '{"source":"header","header":"X-GitHub-Event"}'`. The type becomes `custom.github-events.<event>`.

Without a signature, the public URL rejects every delivery. See [webhook verification failed](webhook-verification-failed.md).
