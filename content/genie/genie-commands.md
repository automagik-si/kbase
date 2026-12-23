---
title: "Genie commands"
solves: "I need to find the genie command for something."
kind: look
asks:
  - "What commands does genie have?"
  - "genie CLI reference"
  - "How do I see the options of a genie command?"
  - "Quais são os comandos do genie?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/cli-reference"
was: ["genie/cli-reference"]
---
Run `genie --help` for the list in your version, and `genie <command> --help` for options.

| Command | What it does |
|---------|--------------|
| `genie init` | Prepares a repository |
| `genie doctor` | Checks the install and the repository |
| `genie update` | Updates to the latest release of your major version |
| `genie upgrade` | Moves to the next major version, with no way back |
| `genie install` | Finishes an install. `install.sh` calls it |
| `genie uninstall` | Removes Genie |
| `genie setup` | Changes settings. `--show` prints them |
| `genie config get <key>` | Prints one setting |
| `genie idea <text>` | Adds an idea to the board |
| `genie task` | Creates and moves tasks |
| `genie board` | Shows tasks as columns |
| `genie context` | Prints the base branch and commit for a wish |
| `genie wish lint` | Checks the structure of your plans |
| `genie wish report <runId>` | Shows tokens and time of a workflow run |
| `genie metrics` | Local timing records, off until you run `genie metrics enable` |
| `genie mikro` | Runs small single-purpose agents |
| `genie desktop` | Downloads and opens the Automagik desktop app with Genie |
| `genie shortcuts` | Installs tmux keyboard shortcuts |

`--no-interactive` turns off prompts for scripts.

Environment variables:

| Variable | Effect |
|----------|--------|
| `GENIE_HOME` | Moves Genie's global folder from `~/.genie` |
| `GENIE_AGENT_NAME`, `GENIE_AGENT_ID` | Name used on task claims. Without them it is `cli` |
