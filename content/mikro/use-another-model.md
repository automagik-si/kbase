---
title: "Use mikro with Anthropic, OpenAI or a local model"
solves: "mikro uses Gemini by default and I want it to use my own provider."
kind: how
asks:
  - "How do I use mikro with Claude?"
  - "Can mikro use OpenAI?"
  - "Can mikro run on a local model with no API key?"
  - "Where do I put my API key for mikro?"
  - "Como usar o mikro com um modelo da Anthropic?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/quickstart"
---
Store the key, then set the provider and both model names.

Anthropic:

```bash
mikro config set ANTHROPIC_API_KEY your-key
mikro config set model.provider anthropic
mikro config set model.model claude-sonnet-5
mikro config set model.sub-call-model claude-sonnet-5
```

OpenAI:

```bash
mikro config set OPENAI_API_KEY your-key
mikro config set model.provider openai
mikro config set model.model gpt-4o
mikro config set model.sub-call-model gpt-4o
```

Set `model.sub-call-model` too. It is the model for `llm_query()` calls, and a new project names a Gemini model there, which [fails on other providers](unknown-model-for-provider.md).

For one run only, `--model` sets both:

```bash
mikro "Summarize this" --context notes.md --model openai/gpt-4o
```

**Local model, no key.** The `station/<model>` provider talks to a Lemonade server at `http://localhost:13305/api/v1`. Set `STATION_BASE_URL` for another address.

```bash
mikro "Summarize this" --context notes.md --model station/your-model-id
```

Keys are stored in `~/.mikro/settings.json`, readable only by you. An environment variable with the same name wins over the stored key.

For any other OpenAI- or Anthropic-compatible server, see [your own endpoint](add-your-own-endpoint.md).
