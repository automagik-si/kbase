---
title: "See and add Genie tasks on the board"
solves: "I want to see what Genie is working on in this repository."
kind: how
asks:
  - "Where does Genie store tasks?"
  - "How do I see the Genie board?"
  - "How do I add an idea to Genie?"
  - "Should I commit .genie/genie.db?"
  - "Onde o Genie guarda as tarefas?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/index"
---
Inside the repository, run:

```bash
genie board
```

It shows tasks as columns. To add an idea to the `roadmap` board:

```bash
genie idea Add dark mode to the settings page
```

For one task:

```bash
genie task list
genie task status <id>
```

State lives in `.genie/genie.db`, shared by all worktrees of the repository. It is local: do not commit it. `genie init` adds it to `.gitignore`.

To share the board through git, commit `.genie/roadmap.json`. Run `genie task sync` to load changes you pulled or to write yours into the file. If both sides changed in ways it cannot merge, it warns and changes nothing. Then choose one:

- `genie task import --replace` takes the file.
- `genie task export --write` keeps your database.
