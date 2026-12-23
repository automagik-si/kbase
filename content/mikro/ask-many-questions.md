---
title: "Run a list of questions against the same files"
solves: "I have many questions about one codebase and do not want to run them one by one."
kind: how
asks:
  - "How do I run mikro in batch mode?"
  - "Can mikro answer a file of questions?"
  - "mikro batch: no questions found in file"
  - "How do I save batch answers?"
  - "Como fazer várias perguntas de uma vez no mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/batch"
was: ["mikro/batch"]
---
Write one question per line. Empty lines and lines that start with `#` are skipped.

```text
# Security
Are any credentials hardcoded?
Where is user input validated?
Are SQL queries parameterized?
```

Then run it:

```bash
mikro init
mikro batch audit.txt --context ./src/ --ext .ts,.js --max-cost 1.00 > answers.jsonl
```

`answers.jsonl` gets one JSON object per question, with `question`, `answer` and `stats` (`iterations`, `inputTokens`, `outputTokens`, `cost`), and a last line with `"type":"aggregate"` and the totals.

[Cache mode](reuse-context-with-cache.md) is always on. If the files are too big for the model, batch switches it off and says so.

What to expect:

- `--max-cost` covers the whole batch. It is checked between questions, and `completed` shows how many ran.
- Questions run one at a time. `--parallel` is accepted but changes nothing.
- `--batch-api` does not submit a Gemini batch job yet, so there is no batch discount.
- `--output`, `--model`, `--thinking` and `--temperature` have no effect here. Set the model in the [settings](which-setting-wins.md).
- Do not use `cache_savings` for accounting. It is derived from the total cost, not measured.
