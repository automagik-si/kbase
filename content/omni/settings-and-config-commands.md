---
title: "Omni CLI config and server settings commands"
solves: "You want to set a default instance, get JSON output or change a server setting."
kind: look
asks:
  - "How do I set a default instance in omni?"
  - "How do I get JSON output from omni?"
  - "omni config set keys"
  - "Como definir a instância padrão no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/system"
was: ["omni/cli/system"]
---
`omni config` is your CLI. `omni settings` is the server.

| Goal | Command |
|---|---|
| See CLI config | `omni config list` |
| Default instance | `omni config set defaultInstance <id>` |
| Always JSON | `omni config set format json` |
| JSON once | add `--json` |
| Read one value | `omni config get apiUrl --raw` |
| Remove a value | `omni config unset <key>` |
| Server settings | `omni settings list` |
| One setting | `omni settings get <key>` |
| Change it | `omni settings set <key> <value> --reason "why"` |
| Prompts for media and gating | `omni prompts list` |
| Bulk media processing jobs | `omni batch list` |
| Shell completion | `omni completions bash >> ~/.bashrc` |
| Show hidden commands | `omni --help --all` |

To change what media prompts say, see [media prompts](change-how-media-is-described.md). For bulk jobs, see [old media](transcribe-old-media.md).

The default instance key is `defaultInstance`, not `instance`. Completions also work for `zsh` and `fish`.
