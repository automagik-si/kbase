---
title: "Choose which files mikro reads"
solves: "mikro answers as if it never saw my code."
kind: fix
asks:
  - "Why does mikro only read markdown files?"
  - "Context is a list of 0 items with 0 total characters"
  - "How do I include .py files in mikro?"
  - "Can I pipe data into mikro?"
  - "Como fazer o mikro ler arquivos TypeScript?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/quickstart"
---
Name the extensions. A folder loads only `.md` files unless you say otherwise:

```bash
mikro "Review this code" --context ./src/ --ext .ts,.js,.py
```

To see what was loaded, add `--verbose`. The `loaded context` line shows how many files mikro found.

To make it permanent, set it in `.mikro/mikro.yaml`:

```yaml
context:
  extensions:
    - .ts
    - .js
    - .md
  exclude:
    - node_modules
    - .git
    - dist
```

`exclude` matches file and folder names, and `*` works as a wildcard. Folders whose names start with a dot are always skipped.

A single file works too, whatever its extension:

```bash
mikro "What are the key findings?" --context paper.md
```

A `.json` file is parsed into a list or a dictionary. Anything else is read as one string.

**Pipes.** Standard input is read as the question, and only when you give no question:

```bash
echo "Summarize the API" | mikro --context ./docs/
```

`cat data.csv | mikro "Analyze this"` ignores the piped data. Pass data with `--context data.csv`.
