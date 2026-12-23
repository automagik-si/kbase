---
title: "Catch a broken plan before an agent works from it"
solves: "An agent built from a plan whose group had no acceptance criteria."
kind: how
asks:
  - "How do I validate WISH.md files in CI?"
  - "How do I lint my wish plans?"
  - "The review had nothing to check against"
  - "Como validar os wishes antes de executar?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/hacks"
---
Run the linter in the repository, in CI or in a pre-commit hook:

```bash
genie wish lint
```

It reads `.genie/wishes` and checks the template sections, the `Status` and `Date` fields, the routing columns of the execution table and the links into `.genie/brainstorms/`. It writes nothing.

| Exit code | Meaning |
|---|---|
| 0 | Clean |
| 1 | Findings |
| 2 | The `--dir` you gave is not a folder with wishes |

Treat 2 as a failure. A typo in `--dir` is never reported as clean.

A repository with no wishes yet reports 0 files and passes. To skip one file, start it with `<!-- wishes-lint:ignore -->`.

The linter checks structure. It does not judge whether the plan is good. Use [`review`](review-before-you-merge.md) for that.
