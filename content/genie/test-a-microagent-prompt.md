---
title: "Measure whether a microagent prompt change helped"
solves: "You changed an agent prompt and cannot tell if it got better."
kind: how
asks:
  - "How do I benchmark a genie mikro agent?"
  - "How do I teach an agent my repository conventions?"
  - "genie mikro init"
  - "Como saber se meu prompt melhorou?"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/hacks"
---
Score the agent on tasks taken from your own commits, before and after.

```bash
genie mikro init
genie mikro fixtures --from-commits HEAD~50..HEAD --agent wish-context
genie mikro bench wish-context
genie mikro coach wish-context --null-control
genie mikro coach wish-context
```

1. `init` copies the default `wish-context` and `review-prep` agents into `.mikro/agents/` and prints what to do next.
2. `fixtures` builds test cases from commits. It skips merges and commits whose files are gone.
3. `bench` scores the agent. It exits 0 when every bar passes and 1 when one fails.
4. `coach --null-control` runs with no change. It shows how much the score moves by itself.
5. `coach` proposes a prompt change and benches it on a copy.

`coach` never applies the change. It prints a diff for you to apply.

These runs call a model and cost money. The command's help puts one coaching round with five test cases at about $0.25 and twelve minutes.

`bench` runs what is in your working tree, so do not run it on a checkout you do not trust.
