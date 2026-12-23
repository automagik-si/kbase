---
title: "Get JSON output from mikro for a script"
solves: "I want to parse mikro's answer, cost and iterations in a script."
kind: how
asks:
  - "How do I get JSON from mikro?"
  - "Can mikro stream its progress?"
  - "How do I see how many tokens a run used?"
  - "Como pegar a resposta do mikro em JSON?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/cli/reference"
---
Add `--output json`:

```bash
mikro "Summarize this" --context paper.md --output json
```

One line of JSON comes out, with `answer`, `references` (file names found in the answer), `usage` (`inputTokens`, `outputTokens`, `cacheReadTokens`, `cacheWriteTokens`, `totalCost`, `llmCalls`), `iterations`, `model` and `budgetHit`.

Other options:

| Flag | What you get |
|---|---|
| `--output stream` | One JSON line per step (`"type":"iteration"`), then `"type":"final"` |
| `--stats` | Run statistics, inside the JSON with `--output json`, otherwise on stderr |
| `--log run.jsonl` | A step-by-step log in a file |
| `--verbose` | Progress on stderr |

Print every flag and the output schema as JSON:

```bash
mikro --schema
```

Exit code 1 means an error, a missing question, or three empty model responses. A timeout exits 0 with `Error: RLM query timed out` as the answer, so check for it.

To force a shape for the answer on Google models, set `output.schema` to a JSON Schema in `.mikro/mikro.yaml`.
