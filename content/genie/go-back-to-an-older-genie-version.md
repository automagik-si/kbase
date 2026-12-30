---
title: "Go back to an older Genie version"
solves: "A new Genie release broke something and I want the previous one."
kind: how
asks:
  - "How do I roll back genie?"
  - "genie update --rollback does nothing"
  - "How do I install a specific genie version?"
  - "Como voltar para uma versão anterior do Genie?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/installation"
---
Run the installer with the version you want, without the leading `v`:

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/genie/dev/install.sh | GENIE_VERSION=X.Y.Z bash
```

Then run `genie doctor` and restart your agent session. The skills and saved workflows of that version come back with it, and your task cards stay.

For example, `6.261223.2` is the last stable version with the skills `work`, `report`, `docs` and `refine`.

The next `genie update` takes you forward again. Do not run it while you want to stay.

`genie update --rollback` changes nothing. It only prints this command.

The installer takes versions from `5.260901.1` up to major 6, with the same signature checks as a normal install. Nothing is migrated backwards. It warns you about what the older version cannot read or will change. Read those warnings, especially these:

- Below `5.260920.1`, it cannot open a task database that a newer Genie has used.
- Below `6.261111.2`, `genie update` cannot reach current releases. To move forward again, run the installer without `GENIE_VERSION`.
- Below `6.261226.1`, moving forward to the latest release takes two runs of `genie update`.
