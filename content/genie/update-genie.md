---
title: "Update Genie or switch channels"
solves: "I want the latest Genie and the skills that match it."
kind: how
asks:
  - "How do I update Genie?"
  - "How do I switch genie to the dev channel?"
  - "genie update says Genie 7 is a new major version"
  - "Como atualizar o Genie?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/installation"
---
Run:

```bash
genie update
```

It asks before it changes versions, verifies the signed release, swaps the binary and reinstalls the skills and saved workflows from that release. Add `-y` to skip the question. Then run `genie doctor` and restart your agent session.

From a version older than `6.261226.1`, run `genie update` twice to reach the latest release.

Channels:

```bash
genie update --dev      # pre-release builds
genie update --stable   # back to stable
```

If the skills step fails, the new binary stays. The command prints what to run and exits with an error. You can run it again.

`genie update` never moves you to a new major version. If it says Genie 7 is a new major version, the only way there is `genie upgrade`. There is no supported way back, so it asks first. Before Genie 7 is released, `genie upgrade` says so and changes nothing.

If `genie update` says you are up to date on an old version, read [this](genie-stuck-on-an-old-version.md).
