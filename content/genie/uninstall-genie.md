---
title: "Uninstall Genie and keep your own files"
solves: "I want to remove Genie without losing my skills or project plans."
kind: how
asks:
  - "How do I uninstall Genie?"
  - "Does genie uninstall delete my skills?"
  - "Why is ~/.genie still there after uninstall?"
  - "Como desinstalar o Genie?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/installation"
---
Run:

```bash
genie uninstall
```

It removes the binary, `~/.genie` and the skills, workflows and Herdr mod files that Genie recorded and that you have not changed.

It keeps:

- Skills you added yourself.
- Genie files you edited. It names them, and keeps `~/.genie` until you deal with them.
- `~/.genie/state-backups`, and `~/.genie/worktrees` if it is not empty.
- The `.genie/` folder in each project.

Copy `~/.genie/config.json` first if you want your settings. It is deleted.

If Genie replaced a skill folder of yours at install time, uninstall does not put it back. Find the copy under `~/.genie/state-backups` and restore it yourself.
