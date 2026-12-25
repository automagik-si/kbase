---
title: "Replace Genie features that were removed"
solves: "A genie command, skill or guard I relied on is gone."
kind: fix
asks:
  - "error: unknown command 'mcp'"
  - "genie orca unknown command"
  - "Where did /work go?"
  - "What happened to /report, /refine and /docs in genie?"
  - "error: unknown command 'shortcuts'"
  - "Why can my agent push to main now?"
  - "genie omni is missing, how do I approve from chat?"
  - "O comando genie mcp sumiu, o que usar?"
checked: "2026-12-25 against genie's code at d7a18af0e"
from: "https://docs.automagik.dev/genie/release-notes"
was: ["genie/release-notes"]
---
| Removed | Do this instead |
|---------|-----------------|
| The `work` skill | Give the plan's name to `wish`: `/wish token-auth`. See [Build an approved plan](run-an-approved-plan.md) |
| The `report` skill | Use `fix`. It finds the cause first, and stops there if that is all you ask for |
| The skills `docs`, `refine`, `authoring`, `skill-audit`, `workfly` and `genie-hacks` | Ask your agent in plain words, or [write your own skill](turn-a-repeated-procedure-into-a-skill.md) |
| The workflows `docs-audit`, `skill-audit-sweep`, `skill-intake`, `workfly`, `evidence-gate`, `observability-review` and `pm-ledger-verify` | Nothing replaces them |
| `genie metrics` | For one workflow run, use [`genie wish report`](see-what-a-wish-run-cost.md) |
| `genie shortcuts` | Edit `~/.tmux.conf` yourself. Shortcuts you already have stay |
| `genie mikro` | Nothing replaces it |
| `genie mcp` and the Genie MCP server | Use `genie task` and `genie board`. `genie init` removes the old entry from `.mcp.json` |
| `genie orca` and `genie setup --orchestration-mode` | Delete the call from your scripts. Remove any Orca plugin from Orca itself |
| `genie omni`, and approving prompts from chat | Approve in the session, or set your agent's permissions so trusted actions do not prompt |
| All agent hooks, including the block on pushing to `main` | Protect the branch on your git host |
| The guard that stopped agents changing branches in a shared checkout | Give each agent its own git worktree, and write the rule in `AGENTS.md` |
| The warning that a wish had changed | Read `WISH.md` again, or run `genie task status <id>`, before you continue |

The update moves the old copies of removed skills and workflows to `~/.genie/state-backups/`. A skill you changed yourself stays where it is. To keep one, copy it into your own skills folder under a new name. To have all of them back, [go back to 6.261223.2](go-back-to-an-older-genie-version.md), the last stable version with them.

About `main`: require pull requests and a review, and block direct pushes. To see your GitHub rules:

```bash
gh api repos/OWNER/REPO/rulesets
```

An agent that uses your `gh` credentials has your powers. Branch rules cannot tell you apart. If that matters, give agents their own limited credentials.

Old Claude Code or Codex plugin files are a [separate cleanup](remove-old-genie-plugin-files.md).
