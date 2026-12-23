---
title: "Make the agent stop answering every message"
solves: "Your bot replies to everything, including group chatter."
kind: fix
asks:
  - "My bot answers every message in the group"
  - "How do I make omni reply only when mentioned?"
  - "--reply-on-mention not working"
  - "Como fazer o bot responder só quando for mencionado?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/management"
---
Set the reply filter to `filtered` and say what may wake the agent:

```bash
omni instances update <instance> \
  --reply-filter-mode filtered \
  --reply-on-dm --reply-on-mention --reply-on-reply
```

This answers direct messages, mentions and replies to the agent. The `--reply-on-*` flags need `--reply-filter-mode filtered`.

To also answer when someone writes its name:

```bash
omni instances update <instance> --reply-filter-mode filtered \
  --reply-on-dm --reply-on-name --reply-name-patterns "max,maxbot"
```

Turn one off with the `--no-` form, such as `--no-reply-on-dm`.

To go back to answering everything:

```bash
omni instances update <instance> --reply-filter-mode all
```

To stop all replies, remove the agent: `omni instances update <instance> --agent null`.

For one chat only, a route also takes `--reply-filter-mode`. See [route one chat to another agent](give-one-chat-a-different-agent.md).
