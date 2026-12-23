---
title: "See how many tokens and minutes a workflow run used"
solves: "I want to know what a wish run cost me."
kind: how
asks:
  - "How much did my wish cost?"
  - "How do I see tokens per stage in Genie?"
  - "wish report: no run record"
  - "Quantos tokens o wish gastou?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/workflows"
---
Run it with the run ID, which looks like `wf_...`:

```bash
genie wish report <runId>
```

It reads the run record that Claude Code saved and prints tokens and time for each stage. It does not print money.

- `--append` also saves the run to `~/.genie/metrics/wish-runs.jsonl`. The `wish` skill does this after its runs.
- `--summary` prints the number of runs and the average tokens and minutes per workflow.
- `--record <path>` reads a record file you point at.

`wish report: no run record` means it did not find the record for that ID on this machine.
