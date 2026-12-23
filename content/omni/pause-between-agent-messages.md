---
title: "Add a pause between the parts of a long reply"
solves: "Your agent sends several bubbles at once and it feels like a machine."
kind: how
asks:
  - "How do I delay messages between chunks in omni?"
  - "The bot sends all messages at the same time"
  - "--split-delay-mode randomized"
  - "Como colocar um intervalo entre as mensagens do bot?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/management"
---
Omni can split a reply at blank lines and wait between the parts:

```bash
omni instances update <instance> \
  --enable-auto-split \
  --split-delay-mode randomized \
  --split-delay-min 600 \
  --split-delay-max 1200
```

Times are in milliseconds.

For a fixed pause:

```bash
omni instances update <instance> --split-delay-mode fixed --split-delay-fixed 800
```

To send the parts back to back:

```bash
omni instances update <instance> --split-delay-mode disabled
```

To send one long message instead, use `--no-enable-auto-split`.
