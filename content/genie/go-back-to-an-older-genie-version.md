---
title: "Go back to an older Genie version"
solves: "A new Genie release broke something and I want the previous one."
kind: how
asks:
  - "How do I roll back genie?"
  - "genie update --rollback does nothing"
  - "How do I install a specific genie version?"
  - "Como voltar para uma versão anterior do Genie?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/installation"
---
Run the installer with the version you want, without the leading `v`:

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/genie/main/install.sh | GENIE_VERSION=X.Y.Z bash
```

Then run `genie doctor`.

`genie update --rollback` changes nothing. It only prints this command.

The installer takes versions from `5.260901.1` up to major 6, with the same signature checks as a normal install. Nothing is migrated backwards. It warns you about what the older version cannot read or will change. Read those warnings, especially these:

- Below `5.260920.1`, it cannot open a task database that a newer Genie has used.
- Below `6.261111.2`, `genie update` cannot reach current releases. To move forward again, run the installer without `GENIE_VERSION`.
