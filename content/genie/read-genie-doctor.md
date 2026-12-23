---
title: "Read the warnings from genie doctor"
solves: "genie doctor shows warnings and I do not know which ones to act on."
kind: look
asks:
  - "What does stale, binary is mean in genie doctor?"
  - "skills: channel no install record"
  - "genie doctor shows not detected"
  - "global db per-repo tables present"
  - "O que significa o aviso do genie doctor?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/installation"
---
Run `genie doctor` inside a git repository. Outside one, the repository checks warn.

| Line | Meaning | What to do |
|------|---------|------------|
| `skills: <agent>` with `18/18 @ v<version>` | All recorded skills are there | Nothing |
| `skills: <agent>` with `not detected` | That agent is not on this machine | Nothing |
| `<n>/<m>` with fewer present | Skills are missing | `genie update` |
| `(stale, binary is v<newer>)` | Skills come from an older release | `genie update` |
| `(unrecorded)` or `no install record` | Genie does not know who put them there | `genie update` |
| `skills: legacy leftovers` | Folders from before the install record | `genie update` archives the ones it can prove are Genie's. Review the rest yourself |
| `skills: collision backups` | Genie kept copies of folders it replaced | Review them, then delete them yourself |
| `workflows: catalog` warns | A saved workflow was edited, deleted or left behind | See [saved workflows](saved-workflows.md) |
| `global db` with `per-repo tables present` | An old run wrote repository tables into `~/.genie/genie.db` | `genie doctor --fix-global-db` |

`--fix-global-db` backs the file up first and drops only those tables.

`genie doctor` never installs or repairs skills, not even with `--fix`. After an update, restart your agent session so it sees new skills.

## Leftover worktrees

Doctor looks for leftover launch worktrees under `<GENIE_HOME>/worktrees`. Set `GENIE_WORKTREES_DIR` to look somewhere else. It does not change where `/wish` puts its worktree.
