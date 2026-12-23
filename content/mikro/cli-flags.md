---
title: "mikro commands and flags"
solves: "I need the exact name of a command or flag."
kind: look
asks:
  - "What commands does mikro have?"
  - "List of mikro CLI flags"
  - "What is the default for --max-iterations?"
  - "Quais são os comandos do mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/cli/reference"
was: ["mikro/cli/reference"]
---
## Commands

| Command | What it does |
|---|---|
| `mikro "question"` | [Answers it](choose-which-files-mikro-reads.md) |
| `mikro init` | [Creates `.mikro/`](configure-a-project.md). `--template default\|code`, `--dir <path>` |
| `mikro config set\|get\|list\|delete\|path` | [Global settings](which-setting-wins.md) |
| `mikro cache` | [Warms the provider cache](reuse-context-with-cache.md), or `--estimate` |
| `mikro batch <file>` | [Runs a list of questions](ask-many-questions.md) |
| `mikro stats` | [Past runs in storage mode](see-past-runs-and-costs.md) |
| `mikro doctor` | [Checks keys and model](doctor-exits-1.md) |
| `mikro benchmark cost\|oolong` | [Compares with a direct call](compare-rlm-with-a-direct-call.md) |
| `mikro update` | [Updates the install](update-mikro.md). `--force` |
| `mikro migrate` | [Moves an rlmx setup](rename-rlmx-to-mikro.md). `--apply` |
| `mikro mcp` | [MCP server](use-mikro-from-claude-code.md). `--dir <path>` |
| `mikro acp` | Agent Client Protocol agent over stdio. Experimental |

## Flags for a question

| Flag | Default | Meaning |
|---|---|---|
| `--context <path>` | none | File or folder to read |
| `--ext <list>` | `.md` | Extensions to load from a folder |
| `--model <ref>` | from config | `provider/model`, or a model on the current provider |
| `--output <mode>` | `text` | `text`, `json` or `stream` |
| `--tools <level>` | `core` | `core`, `standard` or `full` |
| `--max-iterations <n>` | `30` | Steps in the loop |
| `--timeout <ms>` | `300000` | Time limit |
| `--max-cost <n>` | none | US dollars |
| `--max-tokens <n>` | none | Total tokens |
| `--max-depth <n>` | `3` | Nested runs |
| `--cache` | off | Whole context in the prompt |
| `--thinking <level>` | unset | `minimal`, `low`, `medium`, `high` |
| `--temperature <n>` | unset | 0 to 2 |
| `--stats` | off | Run statistics |
| `--log <path>` | none | JSONL log file |
| `--verbose` | off | Progress on stderr |
| `--no-session` | off | Do not save the run |

Anywhere: `--help` (`-h`), `--version` (`-v`), `--schema`.

The flags `batch` and `cache` use are fewer. Each has its own post above. A misspelled flag is not rejected, so check the spelling.
