---
title: "Fix \"Pending update recovery failed\" after an interrupted update"
solves: "An update was cut off by a restart and now every genie update fails."
kind: fix
asks:
  - "✖ Pending update recovery failed: pending install transaction could not be recovered safely"
  - "genie command not found after a failed update"
  - "another Genie lifecycle command is active"
  - "O genie update falha depois que o computador reiniciou"
checked: "2026-12-23 against genie's code at 24c9930dc"
---
Run the installer. It recovers using the release it downloads:

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/genie/main/install.sh | bash
```

On the dev channel, put `GENIE_CHANNEL=dev` before `bash`, or you move to stable.

If it still refuses, move the folder `~/.genie/.install-transaction-<id>` somewhere outside `~/.genie` and run the installer again. Do not delete it. It holds what is left of the previous install.

If it says `Another Genie lifecycle command is active` and none is running, a lock was left behind. It expires after 10 minutes. If the message stays, remove `.genie-lifecycle-<id>.lock`, which sits next to `~/.genie`.

If you set `GENIE_HOME`, look there instead of `~/.genie`.
