---
title: "mikro doctor exits with code 1 although your model works"
solves: "My script treats mikro as broken because mikro doctor fails."
kind: fix
asks:
  - "Why does mikro doctor exit 1?"
  - "mikro doctor set (no)"
  - "How do I check my mikro setup?"
  - "Why is the model UNRESOLVABLE in mikro doctor?"
  - "mikro doctor falha mas o mikro funciona, por quê?"
checked: "2026-12-23 against mikro's code at 132ab94"
---
`mikro doctor` exits 1 when any one of these is unset: `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GROQ_API_KEY`, `XAI_API_KEY`, `OPENROUTER_API_KEY`. You need only the key for the provider you use, so exit 1 is a warning, not a failure.

Run it from your project folder and read the output:

```bash
mikro doctor
```

What to look at:

- `LLM providers`: your provider should say `set (yes)`.
- `Configured model`: it should say `resolves`. `UNRESOLVABLE` comes with the reason.
- `Config-declared providers`: your [own endpoints](add-your-own-endpoint.md) and whether their keys are set.

`resolves` means mikro knows the model name. It does not call the provider, so a wrong key still shows up only on a real run. For `station/` models, the name is not checked at all.
