---
title: "What mikro does with a folder too big to paste into a prompt"
solves: "I want to know how mikro answers questions about a large codebase without sending all of it to the model."
kind: why
asks:
  - "What is mikro?"
  - "How is mikro different from RAG?"
  - "What is an RLM?"
  - "Does mikro send all my files to the model?"
  - "Para que serve o mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/index"
was: ["mikro/index"]
---
mikro puts your files in a Python process on your machine, not in the prompt. The model sees only a description of them (how many files, how big). It writes Python to search and read the parts it needs, mikro runs the code, and the model repeats until it calls `FINAL()` with an answer. This is the [Recursive Language Models algorithm](https://arxiv.org/abs/2512.24601).

```bash
mikro "How does authentication work?" --context ./src/ --ext .ts,.js
```

Inside that Python, the model can also:

- ask a model one question with `llm_query()`, or many at once with `llm_query_batched()`;
- start a smaller mikro run with `rlm_query()` or `rlm_query_batched()`.

So a large tree costs a few targeted reads instead of one huge prompt. The other way to work is [cache mode](reuse-context-with-cache.md), which does send everything, once per question, so your provider can cache it.

One warning: the code the model writes runs on your machine, as your user. mikro blocks `eval`, `exec` and a few other builtins, but the code can still import modules. It is not a security sandbox.

To try it, [install mikro](install-mikro.md).
