---
title: "Nothing arrives: find where a message stopped"
solves: "You sent a message to your Omni number and nothing happens."
kind: fix
asks:
  - "Why are my WhatsApp messages not arriving in Omni?"
  - "Omni receives nothing"
  - "How do I see incoming messages?"
  - "Where are the Omni logs?"
  - "Por que as mensagens não chegam no Omni?"
from: "https://docs.automagik.dev/omni/cli/debug"
was: ["omni/cli/debug"]
checked: "2026-12-23 against omni's code at f05cb2521"
---
Work down this list. Stop at the first step that fails.

**1. Is the instance connected?**

```bash
omni instances status <instance-id>
```

If not, [reconnect it](reconnect-whatsapp.md).

**2. Did Omni record the message?** Send a test from a different number, then:

```bash
omni events list --instance <instance-id> --since 1h
```

You should see a `message.received` event. If you see it, Omni has the message and the problem is after it: see [the agent does not reply](agent-does-not-reply.md).

**3. What does the server say?**

```bash
omni logs warn --limit 100
omni logs error --limit 100
```

A line starting with `Dropping inbound:` names the reason a message was not handed to the agent.

**4. Is the server itself healthy?**

```bash
omni status
omni doctor
```

`omni doctor --fix` tries to repair what it reports.

**5. Did processing fail?** See [check and retry failed events](retry-failed-events.md).
