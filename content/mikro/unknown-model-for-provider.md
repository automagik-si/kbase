---
title: "Fix \"Unknown model for provider\" after you change provider"
solves: "I switched provider and mikro now says it does not know a Gemini model."
kind: fix
asks:
  - "Unknown model \"gemini-3.1-flash-lite-preview\" for provider \"anthropic\""
  - "Unknown model for provider mikro"
  - "Why does llm_query still use Gemini?"
  - "Troquei de provedor e o mikro dá Unknown model, o que faço?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/quickstart"
---
Set the sub-call model to a model your provider has:

```bash
mikro config set model.sub-call-model claude-sonnet-5
```

Why it happens: mikro has two model settings. `model.model` runs the main loop and `model.sub-call-model` runs `llm_query()`. The `mikro.yaml` that mikro creates names a Gemini model for both. If you change only the provider and the main model, the sub-calls still ask your new provider for Gemini.

Use the hyphenated key exactly. `model.sub_call_model`, which the `mikro config` help prints, is stored but never read.

You can also fix it in the project file:

```yaml
model:
  provider: anthropic
  model: claude-sonnet-5
  sub-call-model: claude-sonnet-5
```

Values in `~/.mikro/settings.json` [win over the project file](which-setting-wins.md), so check both with `mikro config list`.

`--model provider/model` avoids the problem for one run, because it sets both.
