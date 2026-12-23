---
title: "Measure whether mikro saves tokens on your model"
solves: "I want numbers for mikro against a plain model call before I rely on it."
kind: how
asks:
  - "Is mikro cheaper than a direct LLM call?"
  - "How do I benchmark mikro?"
  - "What is mikro benchmark oolong?"
  - "Como comparar o custo do mikro com uma chamada direta?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/cli/reference"
---
Run the built-in comparison. It asks the same questions directly and through the mikro loop, on your configured model. These are real, billed calls.

```bash
mikro benchmark cost
```

You get a table with tokens, cost and time for each question, the savings, and totals.

For answer quality as well, use the Oolong Synth dataset:

```bash
mikro benchmark oolong               # 5 samples
mikro benchmark oolong --samples 20
mikro benchmark oolong --idx 42      # one sample
```

It downloads the dataset from Hugging Face, after setting up a Python environment for it.

| Flag | Applies to | What it does |
|---|---|---|
| `--output json` | `cost` | Prints JSON instead of the table |
| `--tools <level>` | both | [Function set](repl-functions.md) for the mikro runs |

Both modes use their own data, so `--context` does not apply. Results are also saved in `~/.mikro/benchmarks/`.

The built-in data is not your data. A saving there is a hint, not a promise for your codebase.
