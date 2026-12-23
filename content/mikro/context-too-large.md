---
title: "Query files that are bigger than the model's window"
solves: "My context is over the provider limit and I need mikro to still answer."
kind: how
asks:
  - "mikro: storage mode activated for large context"
  - "Context is ~N tokens, provider limit is N"
  - "Can mikro handle a very large repo?"
  - "What does LLM returned empty response mean?"
  - "O que fazer quando o contexto é grande demais no mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/batch"
---
For a question or a batch, you do nothing. With the default `storage.enabled: auto`, mikro sees that the files are too big, loads them into a local Postgres (pgserve) and prints:

```text
mikro: storage mode activated for large context (~1,250,000 tokens)
```

The model then searches them with `pg_search()`, `pg_slice()` and related [functions](repl-functions.md) instead of the `context` variable.

```yaml
storage:
  enabled: auto        # auto | always | never
  mode: persistent     # persistent | memory
  data-dir: ~/.mikro/data
```

`mikro cache` does not fall back. It stops with `Context is ~... tokens, provider limit is ...`. Load less instead:

```bash
mikro cache --context ./docs/ --estimate
mikro cache --context ./src/ --ext .ts
```

You can also add folders to `context.exclude` in `.mikro/mikro.yaml`.

If a run warns three times that the `LLM returned empty response` and exits with code 1, the request may be too big for the model. Load fewer files.
