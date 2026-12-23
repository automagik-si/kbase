---
title: "Configure mikro for one project with the .mikro folder"
solves: "I want this project to always use the same model, files and output rules."
kind: how
asks:
  - "Where is the mikro config file?"
  - "What goes in mikro.yaml?"
  - "How do I change the mikro system prompt?"
  - "Why is my mikro.yaml ignored?"
  - "Como configurar o mikro em um projeto?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/config"
was: ["mikro/config"]
---
Run this in the project root:

```bash
mikro init                    # general purpose
mikro init --template code    # for source code
```

It creates `.mikro/` and keeps any file you already have:

| File | What it holds |
|---|---|
| `mikro.yaml` | Model, files to load, limits, cache and storage |
| `SYSTEM.md` | The system prompt. Leave it unless you have a reason |
| `CRITERIA.md` | Rules for the answer, such as "cite file paths" |
| `TOOLS.md` | [Your own Python functions](add-your-own-python-tools.md) |

The `code` template also loads source extensions and uses the `standard` [function set](repl-functions.md).

A short `mikro.yaml`:

```yaml
model:
  provider: google
  model: gemini-3.1-flash-lite-preview
context:
  extensions: [.md, .ts]
budget:
  max-cost: 0.50
tools-level: core
```

mikro reads `.mikro/` from the folder you run it in. It does not search parent folders, and it ignores a `mikro.yaml` outside `.mikro/`. It also reads `SYSTEM.md`, `CRITERIA.md` and `TOOLS.md` only when `mikro.yaml` is there.

`mikro.yaml` has no `system:` or `criteria:` keys. Edit the Markdown files.
