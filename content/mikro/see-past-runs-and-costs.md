---
title: "See past mikro runs and what they cost"
solves: "I want to know what I asked, what was answered and how much it cost."
kind: how
asks:
  - "Where does mikro save answers?"
  - "How much did my mikro runs cost?"
  - "No stats yet. Run a query first."
  - "How do I stop mikro saving sessions?"
  - "Como ver o histórico de consultas do mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/cli/reference"
---
Every question is saved under `~/.mikro/sessions/<run id>/`: `meta.json`, `usage.json` (with the cost), `answer.txt`, `config.yaml` and `trajectory.jsonl` (empty unless you used `--log`). Add `--no-session` to skip it. `mikro batch` does not save sessions.

`mikro stats` reads something else, a database that only [storage mode](context-too-large.md) writes to. That is why you can see `No stats yet. Run a query first.` after many runs. To record every run, set this in `.mikro/mikro.yaml`:

```yaml
storage:
  enabled: always
```

Storage mode also changes how the model reads your files: it searches them with the `pg_*` functions.

Then:

```bash
mikro stats                      # last 20 runs
mikro stats --costs --since 24h  # cost by model
mikro stats --tools --since 7d   # function calls
mikro stats --output json        # includes full run ids
mikro stats --run <id>           # every step of one run
```

`--since` takes minutes, hours or days: `30m`, `24h`, `7d`. `--run` needs the full id, not the short one in the table.
