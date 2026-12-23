---
title: "Turn steps you keep explaining into a skill"
solves: "You type the same instructions to your agent again and again."
kind: how
asks:
  - "How do I create my own skill?"
  - "How do I save a procedure for my agent?"
  - "Where do I put SKILL.md?"
  - "Como criar minha própria skill?"
from: "https://docs.automagik.dev/genie/hacks"
---
Write them once in a `SKILL.md`. For Claude Code, put it in `~/.claude/skills/<name>/`. For Codex and other agents that read the shared folder, use `~/.agents/skills/<name>/`.

```bash
mkdir -p ~/.claude/skills/reset-dev
cat > ~/.claude/skills/reset-dev/SKILL.md <<'EOF'
---
name: reset-dev
description: "Reset the local dev environment: stop, migrate, seed, start."
---

Run in order, and stop at the first failure:

1. docker compose down
2. docker compose run --rm api rails db:reset db:seed
3. docker compose up -d
4. curl -s http://localhost:3000/health

Report the health check result.
EOF
```

Then run `/reset-dev` in Claude Code, or `$reset-dev` in Codex. Change the commands to yours.

The `description` is what your agent reads to decide when to use it, so say what it does.

When a procedure needs no input from you in the middle, ask `/workfly` to turn it into a saved workflow.
