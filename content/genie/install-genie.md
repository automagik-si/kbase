---
title: "Install Genie on Linux or macOS"
solves: "I want Genie on my machine and need to know what it requires."
kind: how
asks:
  - "How do I install Genie?"
  - "Does Genie work on Windows or an Intel Mac?"
  - "genie: command not found after install"
  - "missing prerequisite when installing genie"
  - "Como instalar o Genie?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/installation"
was: ["genie/installation"]
---
Run:

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/genie/main/install.sh | bash
```

It runs on Linux (x64 and arm64) and Apple Silicon Macs. Intel Macs are not supported. On Windows, use WSL.

You need:

- `curl`, `tar` and `git`
- Node.js with `npx`, used to install the skills
- A coding agent such as Claude Code or Codex
- The GitHub CLI `gh`, signed in, for pull requests

The script verifies the release signature, installs under `~/.genie`, links `genie` into `~/.local/bin` and installs the skills into the agents it finds. An agent counts when its folder, such as `~/.claude` or `~/.codex`, already exists.

To read the script first, download it, open it, then run `bash install.sh`.

Check the result from inside a git repository:

```bash
genie doctor
```

If you see `genie: command not found`, open a new shell, or run `export PATH="$HOME/.local/bin:$PATH"`.

If the script prints `Legacy install detected`, run the uninstall command it shows. Otherwise the old `genie` can keep running first.

Restart your agent session so it picks up the skills.

Other choices: [keep Genie's skills out of your agents](choose-which-agents-get-genie-skills.md), or [install only the skills](install-genie-skills-without-the-cli.md).
