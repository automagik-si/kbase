---
title: "Keep your changes to a Genie workflow"
solves: "genie update replaced the workflow file I edited."
kind: fix
asks:
  - "genie update overwrote my workflow"
  - "workflows-collision folder in state-backups"
  - "Can I customize the wish workflow?"
  - "Onde foi parar o workflow que eu editei?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/workflows"
---
Your edit is in `~/.genie/state-backups/workflows-collision-<timestamp>/`. `genie update` copies a file there before it replaces it, and names the folder in its output.

Do not keep edits in `~/.claude/workflows`. Put your version in your repository:

```text
.claude/workflows/wish.js
```

The Genie skills run the repository's copy when it exists, and `genie update` does not write there. It will not get later fixes either, so compare it with the new release from time to time.
