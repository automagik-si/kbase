---
title: "Stop a mikro run from costing too much"
solves: "A hard question can loop for a long time and I want a ceiling."
kind: how
asks:
  - "How do I set a budget in mikro?"
  - "What does --max-cost do?"
  - "Error: RLM query timed out"
  - "Error: max recursive rlm_query depth 3 reached"
  - "Como limitar o custo de uma consulta no mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/config"
---
Pass the limits on the command:

```bash
mikro "Summarize the repo" --context ./src/ --ext .ts \
  --max-cost 0.50 --max-iterations 10
```

Or set them in `.mikro/mikro.yaml`:

```yaml
budget:
  max-cost: 0.50      # US dollars per run
  max-tokens: 200000  # input plus output
  max-depth: 2        # nested rlm_query runs
```

| Limit | Default | When it is reached |
|---|---|---|
| `--max-cost` | none | The loop stops and the model is asked for a final answer |
| `--max-tokens` | none | Same |
| `--max-iterations` | 30 | Same |
| `--max-depth` | 3 | Deeper `rlm_query` calls return an error to the model |
| `--timeout` | 300000 ms | The answer is `Error: RLM query timed out` |

The cost and token limits are checked after each model call, and the final answer is one more call. A run can end a little above the limit, so leave some room.

A timeout still exits with code 0. A script should check the answer text, not only the exit code.
