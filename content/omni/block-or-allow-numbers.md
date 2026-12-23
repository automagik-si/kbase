---
title: "Block a number, or let only some numbers talk to your agent"
solves: "You want to stop one person, or open your agent only to people you choose."
kind: how
asks:
  - "How do I block a number in omni?"
  - "How do I allow only my own number to talk to the bot?"
  - "Access DENIED: Not in allowlist"
  - "Como liberar o agente só para alguns números?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/management"
---
Block one number. New instances use `blocklist` mode, where everyone else gets through:

```bash
omni access create --instance <instance-uuid> --type deny --phone +15550100
```

Allow only chosen numbers. Add the rules first, then change the mode:

```bash
omni access create --instance <instance-uuid> --type allow --phone +15550100
omni access mode <instance-uuid> allowlist
```

`--phone` takes `*`, such as `+55*`. A rule without `--instance` applies to all instances. For channels with their own user IDs, use `--user <id>` instead of `--phone`. `--message "..."` sets the text a blocked person receives, and `--action silent_block` blocks without one.

Check and undo:

```bash
omni access list --instance <instance-uuid>
omni access delete <rule-id>
omni access mode <instance-uuid> disabled   # no access control
```

When people are waiting for approval in `allowlist` mode:

```bash
omni access pending <instance-uuid>
omni access approve <instance-uuid> <request-id>
omni access deny <instance-uuid> <request-id>
```
