---
title: "Give the model your own Python functions"
solves: "I want mikro to call a helper of mine while it works."
kind: how
asks:
  - "How do I add a custom tool to mikro?"
  - "What is TOOLS.md?"
  - "Can mikro run a shell command?"
  - "'eval' is blocked in the REPL sandbox for safety"
  - "Como criar uma ferramenta em Python para o mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/config"
---
Add it to `.mikro/TOOLS.md`. Each tool is a `##` heading with the function name, followed by a `python` block:

````markdown
## search_docs

```python
def search_docs(keyword):
    """Return the paths of files that mention keyword."""
    return [f["path"] for f in context if keyword.lower() in f["content"].lower()]
```
````

The model sees the function in its Python session and can call it on the next run. For a folder, `context` is a list of `{path, content}` entries.

Your function can use:

- `context`, the loaded files;
- `llm_query()` and the other [built-in functions](repl-functions.md);
- normal Python imports.

`eval`, `exec`, `input`, `compile`, `globals` and `locals` are blocked and raise an error. Everything else runs as your user, so treat a tool like any script you run.

When a run uses [storage mode](context-too-large.md), `context` is not loaded. Use the `pg_*` functions there.
