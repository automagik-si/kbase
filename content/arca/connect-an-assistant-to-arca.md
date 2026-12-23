---
title: "Connect Claude Code or another assistant to your Arca node"
solves: "Arca is installed and your assistant cannot see it."
kind: how
asks:
  - "How do I add Arca as an MCP server?"
  - "claude mcp add arca command"
  - "Can an assistant on another computer reach Arca?"
  - "Como conecto o Claude Code ao Arca?"
checked: "2026-12-23 against arca's code at a30d3366"
---
On the same machine, add the node's local MCP address with the token the installer made:

```sh
claude mcp add --transport http arca http://127.0.0.1:7471/mcp --header "Authorization: Bearer $(cat ~/.config/arca/assistant-1.secret)"
```

The installer's report shows the port: it takes the next free one if 7471 is in use. Use `127.0.0.1`, not `localhost`.

The token is a `viewer` token. It can read and propose, and changes wait for your passkey. Your assistant stores the token in clear text in its config.

An assistant with a shell on the node can skip MCP setup:

```sh
arca call arca_status
```

`arca call` alone lists every verb.

**From another computer:** this address answers only the machine itself. To open another one, set `listen.tailnet` or `listen.proxy` in the node config. Both are off by default.
