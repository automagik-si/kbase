---
title: "Limit how many times the agent retries a repair"
solves: "The repair loop keeps spending on work that should go back to you."
kind: how
asks:
  - "How do I stop the fix loop sooner?"
  - "How do I change the repair budget in genie?"
  - "Where is the genie config file?"
  - "maxEscalationsPerGroup"
  - "Como limitar as tentativas de correção do agente?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/hacks"
---
Set the budget in Genie's global config, `~/.genie/config.json`. Add the key to what is already there:

```json
{ "budgets": { "maxEscalationsPerGroup": 1 } }
```

Then check what Genie reads:

```bash
genie config get budgets.maxEscalationsPerGroup --json
```

`"source": "file"` means your value is in use.

| Key under `budgets` | Default | Highest |
|---|---|---|
| `maxEscalationsPerGroup` | 2 | 5 |
| `maxCouncilsPerBrainstorm` | 1 | 3 |

0 is allowed. A `/wish` run uses at most 3 repair rounds, even if you set more.

If the source says `default` after you edited the file, the file was not accepted. A value above the highest makes Genie fall back to the defaults for the whole file.

`genie config` only reads. Edit the file by hand.
