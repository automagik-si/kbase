---
title: "Read genie doctor results from a script"
solves: "genie doctor prints text and you want its warnings in a script or CI."
kind: how
asks:
  - "How do I parse genie doctor output?"
  - "genie doctor --json"
  - "How do I fail CI on a doctor warning?"
  - "Como pegar os avisos do genie doctor em JSON?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/hacks"
---
Add `--json`. For what each warning means, see [the doctor table](read-genie-doctor.md).

```bash
genie doctor --json | jq -r '.checks[] | select(.status != "pass") | "\(.status) \(.name)"'
```

The output has `ok` and a `checks` list. Each check has a `name`, a `status` such as `pass` or `warn`, and a `detail`. Some summary lines in the text output hold more entries in the JSON.

To stop a script when anything is not a pass:

```bash
genie doctor --json | jq -e 'all(.checks[]; .status == "pass")'
```

`jq -e` exits with an error when the result is `false`. Run it first by hand: a new machine can have warnings that you choose to accept.
