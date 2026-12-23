---
title: "Create, change or switch off an Omni agent"
solves: "You need an agent record, or want to change its model or backend."
kind: how
asks:
  - "How do I create an agent in omni?"
  - "Missing --provider. agents create takes two identifiers"
  - "How do I change the model of my omni agent?"
  - "Como criar um agente no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/agents"
was: ["omni/cli/agents"]
---
```bash
omni agents create --name my-agent \
  --provider claude --agent-provider <provider-id>
```

The two look alike:

- `--provider` is the type, and is required: `claude`, `agno`, `openai`, `gemini`, `custom` or `omni-internal`.
- `--agent-provider` is the UUID from `omni providers list`.

`--type` is `assistant` (default), `workflow`, `team` or `tool`. If your backend knows the agent by its own name, such as an Agno agent, add `--provider-agent-id support-bot`.

Change only what you pass:

```bash
omni agents update <id> --model <model-name>
omni agents update <id> --metadata '{"team": "ops"}'   # merged with what is there
omni agents update <id> --inactive
omni agents delete <id>                                # also only deactivates
```

An agent answers nothing until an instance or a route points to it. See [connect an agent](connect-an-agent.md) and [route one chat to another agent](give-one-chat-a-different-agent.md).
