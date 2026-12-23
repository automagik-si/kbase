---
title: "Point mikro at your own OpenAI or Anthropic compatible endpoint"
solves: "My models are behind a gateway or server that mikro does not know about."
kind: how
asks:
  - "How do I add a custom provider to mikro?"
  - "Can mikro use an OpenAI compatible proxy?"
  - "Provider is not a built-in pi-ai provider and is not declared in config"
  - "Como configurar um provedor próprio no mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
---
Declare it under `providers:` in `.mikro/mikro.yaml`:

```yaml
model:
  provider: mygateway
  model: my-model
  sub-call-model: my-model

providers:
  mygateway:
    base-url: https://llm.example.com/v1
    api-key-env: MYGATEWAY_API_KEY
    models:
      my-model: { context-window: 128000, max-tokens: 16000 }
```

Then export the key and check that the model resolves:

```bash
export MYGATEWAY_API_KEY=your-key
mikro doctor
```

Under `Configured model` you should see `mygateway/my-model : resolves`.

- `base-url` is required. Every model you call must be listed under `models`.
- The default protocol is OpenAI chat completions. Set `api` on the provider for another one.
- Use a real environment variable for your own key name. `mikro config set` only passes the well-known key names on to providers.
- Leave out `api-key-env` for a server that needs no key.
- The same `providers` block also works in `~/.mikro/settings.json`, for every project.

`mikro doctor` also exits with code 1 when any of its six well-known keys is unset, even if your endpoint works. See [what doctor checks](doctor-exits-1.md).
