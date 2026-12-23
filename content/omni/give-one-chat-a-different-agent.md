---
title: "Give one chat or one person a different agent"
solves: "Your instance has a default agent and one conversation needs another one."
kind: how
asks:
  - "How do I route one chat to another agent?"
  - "How does Omni pick which agent answers?"
  - "required option --scope not specified"
  - "Como usar um agente diferente para um contato?"
from: "https://docs.automagik.dev/omni/concepts/routes"
was: ["omni/concepts/routes", "omni/cli/routes-persons-auth"]
checked: "2026-12-23 against omni's code at f05cb2521"
---
Create a route. `--scope` says if it is for a chat or a person:

```bash
omni routes create --instance <instance-id> --scope chat --chat <chat-id> --agent <agent-id>
omni routes create --instance <instance-id> --scope user --person <person-id> --agent <agent-id>
```

Chat and person IDs are UUIDs. Find a chat with `omni chats list` and a person with `omni persons search <name>`.

## Which agent wins

1. A route for the chat.
2. Else a route for the person.
3. Else the instance's own agent.

There is no route for a whole instance. Set the default with `omni instances update <instance-id> --agent <agent-id>`.

## Check and change

```bash
omni routes list --instance <instance-id>
omni routes test --instance <instance-id> --chat <chat-id>
omni routes update <route-id> --instance <instance-id> --agent <agent-id>
omni routes delete <route-id> --instance <instance-id>
```

`test` looks only at your routes. If none matches, the instance default is used.
