---
title: "Why a mikro.yaml value is ignored: which setting wins"
solves: "I changed mikro.yaml and mikro still uses another model or limit."
kind: why
asks:
  - "Why is mikro ignoring my mikro.yaml model?"
  - "What is the config priority in mikro?"
  - "mikro config set budget does nothing"
  - "Qual configuração tem prioridade no mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/config"
---
From strongest to weakest:

1. Flags on the command, such as `--model` or `--max-cost`.
2. `~/.mikro/settings.json`, for `model.provider`, `model.model` and `model.sub-call-model`.
3. `.mikro/mikro.yaml` in the project.
4. Built-in defaults.

So a model you set once with `mikro config set` beats every project file. Look and remove it:

```bash
mikro config list
mikro config delete model.provider
mikro config delete model.model
mikro config delete model.sub-call-model
```

`mikro config set` accepts any key and says `Set ...`, but mikro reads only API keys, the three model keys and a `providers` block from that file. Budgets, tool level, cache and Gemini options do nothing there, although `mikro config` help lists some of them. Put those in `.mikro/mikro.yaml` or use a flag.

`--model` works for a question, not for `mikro batch` or `mikro cache`. Those two use the settings and the project file.
