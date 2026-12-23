---
title: "Turn one task into a pull request with /wish"
solves: "I installed Genie and want to try it on a real task."
kind: how
asks:
  - "How do I start using Genie?"
  - "What do I need before running /wish?"
  - "What does merge-ready or pr-open mean?"
  - "How do I get the agent to open a PR for one task?"
  - "Do I need a WISH.md for a small change?"
  - "wish ended refused, what now?"
  - "Como fazer o agente abrir um PR sozinho?"
  - "Como fazer meu primeiro wish?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/quickstart"
was: ["genie/quickstart", "genie/skills/wish"]
---
Open Claude Code in your repository and give `/wish` one decided, small task. Name the files and the result you expect:

```text
/wish Delete src/lib/defaults.ts, which has no callers, and its test.
```

Before that:

1. [Install Genie](install-genie.md) and run `genie init` in the repository.
2. Check that `origin` is on GitHub and `gh auth status` shows you signed in.
3. Have an integration branch on `origin`. `/wish` targets `dev` unless you name another. It refuses `main` and `master`.
4. Use a repository you trust. `/wish` runs its install and check commands.

The run works in its own git worktree and goes on in the background. `/workflows` shows progress. In Codex, `$wish` runs the same stages by hand.

It ends in one of these states:

- `merge-ready`: checks pass, the review says SHIP and the pull request is open.
- `pr-open`: the pull request exists but checks had not finished. Run `gh pr checks`.
- `refused`: nothing was created. The report says where to go: `plan`, `brainstorm` or `report`.
- `blocked`: something stopped it. The report names what.
- `missed`: repairs ran out or a stage failed. The branch and worktree are kept.

Genie never merges. Read the diff, then merge. The report gives the command that removes the worktree and branch afterwards.

When your sentence needs an "and also", [write a plan](plan-work-bigger-than-one-task.md) instead. For the other endings, read [wish refused or blocked](wish-refused-or-blocked.md).
