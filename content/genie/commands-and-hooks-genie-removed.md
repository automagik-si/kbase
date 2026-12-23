---
title: "Replace Genie features that were removed"
solves: "A genie command or guard I relied on is gone."
kind: fix
asks:
  - "error: unknown command 'mcp'"
  - "genie orca unknown command"
  - "Why can my agent push to main now?"
  - "genie omni is missing, how do I approve from chat?"
  - "O comando genie mcp sumiu, o que usar?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/release-notes"
was: ["genie/release-notes"]
---
| Removed | Do this instead |
|---------|-----------------|
| `genie mcp` and the Genie MCP server | Use `genie task` and `genie board`. `genie init` removes the old entry from `.mcp.json` |
| `genie orca` and `genie setup --orchestration-mode` | Delete the call from your scripts. Remove any Orca plugin from Orca itself |
| `genie omni`, and approving prompts from chat | Approve in the session, or set your agent's permissions so trusted actions do not prompt |
| All agent hooks, including the block on pushing to `main` | Protect the branch on your git host |
| The guard that stopped agents changing branches in a shared checkout | Give each agent its own git worktree, and write the rule in `AGENTS.md` |
| The warning that a wish had changed | Read `WISH.md` again, or run `genie task status <id>`, before you continue |

About `main`: require pull requests and a review, and block direct pushes. To see your GitHub rules:

```bash
gh api repos/OWNER/REPO/rulesets
```

An agent that uses your `gh` credentials has your powers. Branch rules cannot tell you apart. If that matters, give agents their own limited credentials.

Old Claude Code or Codex plugin files are a [separate cleanup](remove-old-genie-plugin-files.md).
