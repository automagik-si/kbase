---
title: "Remove files left by the old Genie plugins"
solves: "An old Genie plugin is still registered in Claude Code or Codex."
kind: how
asks:
  - "The genie plugin still shows in Claude Code"
  - "How do I remove genie@automagik?"
  - "Can I delete the genie codex agents?"
  - "Como remover o plugin antigo do Genie?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/release-notes"
---
Genie 6 ships no Claude Code or Codex plugin and does not clean up the old ones. If you never updated through a 5.x release, remove them yourself. Back up anything you are unsure about.

| What | Where |
|------|-------|
| Claude marketplace and cache | `~/.claude/plugins/marketplaces/automagik/`, `~/.claude/plugins/cache/automagik/genie/` |
| Claude enablement | The `genie@automagik` key under `enabledPlugins` in `~/.claude/settings.json` |
| Codex plugin cache | `~/.codex/plugins/cache/automagik/genie/` |
| Codex enablement | The `[plugins."genie@automagik"]` table in `~/.codex/config.toml` |
| Codex role agents | `~/.codex/agents/genie-*.toml` and `~/.codex/agents/.genie-role-agents.json` |
| Old workflow marker | `~/.claude/workflows/council.js.genie-sync.json` |

In `settings.json` and `config.toml`, remove only that key or table. Leave the rest of the file.
