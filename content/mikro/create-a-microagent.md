---
title: "Turn a repeated chore into a microagent"
solves: "I ask for the same kind of job again and again and want it as one tool."
kind: how
asks:
  - "How do I create a mikro agent?"
  - "What is agent.yaml?"
  - "Unknown tool: mikro_ in Claude Code"
  - "Why does my agent answer without reading the file?"
  - "Como criar um microagente no mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
---
Make a folder in your project, `.mikro/agents/triage/`, with two files.

`agent.yaml`:

```yaml
schema_version: 1
tools_api: 1
shape: loop
model: google/gemini-3.1-flash-lite-preview
description: Reads a build log and names the failure, its file and line, and the cause.
system: SYSTEM.md
budget:
  max_iterations: 6
  max_cost: 0.50
```

`SYSTEM.md`: what the agent must do and what it must return.

With the [MCP server](use-mikro-from-claude-code.md) running, the tool `mikro_triage` appears without a restart.

- Use `shape: loop` when the agent reads files. The default, `single-step`, gives one pass, and it answers before it has opened anything.
- Write a `description`. The calling agent picks tools by it.
- For all projects, put the folder in `~/.mikro/agents/`.
- A folder ending in `.proposed` is a draft. It is not listed or callable until you rename it, and calling it answers `Unknown tool`.
- On local `station/` Qwen GGUF models, leave out `thinking`. With it, runs end empty.

Ready-made recipes are in `~/.mikro/mikro/examples/agents/`. Check the `model` line of a recipe before you use it, and change it to a model you have.
