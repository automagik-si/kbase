---
title: "Update mikro, and what to do when the update refuses"
solves: "I want the newest mikro, or mikro update stops with an error."
kind: fix
asks:
  - "How do I update mikro?"
  - "Refusing to update with local changes"
  - "mikro update requires a git-installed checkout"
  - "Como atualizar o mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/cli/reference"
---
```bash
mikro update
```

It fetches the newest `main` commit into the installed copy, rebuilds it, and prints the commit before and after, or `Already up to date.`

`Refusing to update with local changes`: someone edited files in the installed copy (usually `~/.mikro/mikro`). Save what you want to keep, then:

```bash
mikro update --force
```

`--force` throws away those changes, including new files that git does not ignore.

`mikro update requires a git-installed checkout`, or `could not fetch main`: run the installer again. It repairs the copy in place:

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/mikro/main/scripts/install.sh | bash
```

If an update is interrupted, run `mikro` again. It repairs missing dependencies before it starts.
