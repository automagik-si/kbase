---
title: "Move a project from rlmx to mikro"
solves: "I set mikro up when it was called rlmx and I get a legacy config warning."
kind: fix
asks:
  - "mikro: reading legacy config from .rlmx"
  - "What happened to rlmx?"
  - "How do I migrate .rlmx to .mikro?"
  - "Como migrar do rlmx para o mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/config"
---
mikro was called rlmx. Rename the old setup:

```bash
mikro migrate            # shows what would change, writes nothing
mikro migrate --apply    # does it
```

It renames `.rlmx/` to `.mikro/` and `rlmx.yaml` to `mikro.yaml`, and updates old `.mcp.json` entries and Claude Code plugin registrations. It looks in the current folder and your home folder. Add `--root <dir>` for other places.

Run it before your first question in an old project. An old `.rlmx/rlmx.yaml` still works on its own, but a question creates a fresh `.mikro/` with default settings, and that one wins from then on. If both exist, `migrate` only reports the old folder. Move your settings over by hand, then delete it.

Shell files that mention `~/.rlmx` are only reported. Add `--rc` to rewrite them, with a backup. Rename your own `RLMX_*` variables by hand.

If you used the Claude Code plugin, restart Claude Code afterwards.
