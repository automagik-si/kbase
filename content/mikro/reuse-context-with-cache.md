---
title: "Ask several questions about the same files with cache mode"
solves: "I keep asking about the same docs and pay for the same input every time."
kind: how
asks:
  - "How does --cache work in mikro?"
  - "How do I warm the cache in mikro?"
  - "How much will this context cost?"
  - "mikro: context exceeds model limit, disabling cache mode"
  - "Como usar cache no mikro para pagar menos?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/cache"
was: ["mikro/cache"]
---
Cache mode puts the whole context in the system prompt, so your provider can cache it and bill repeats at a lower rate. It is worth it for several questions on the same files that fit in the model's window.

```bash
mikro init
mikro cache --context ./docs/ --estimate    # size and cost, no model call
mikro cache --context ./docs/               # warm the cache
mikro "How are errors reported?" --context ./docs/ --cache
```

Keep the same files, `--ext`, model and project settings, or the cached prefix no longer matches. Run `mikro init` first: `mikro cache` does not create `.mikro/`, but a question does, and the prompt would change.

Good to know:

- Pass `--cache` on each question. `cache.enabled: true` in `mikro.yaml` does not turn it on for a question.
- `estimated cost` is a rough figure from a fixed price per provider, not your model's price.
- `cache warmup complete` prints even if the warmup call failed. Check your provider's usage page, or run a question with `--cache --stats` and look at `cache.hit`.
- `cache.retention` is `long` (default) or `short`, how long you ask the provider to keep it.
- `ttl` is only displayed, and `expire-time` does nothing.

Limits mikro assumes: Google 1,000,000 tokens, Anthropic 200,000, others 128,000. Above that, see [context too large](context-too-large.md).
