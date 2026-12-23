---
title: "Change the prompts Omni uses to describe media"
solves: "Image or document descriptions are not what your agent needs."
kind: how
asks:
  - "How do I change the image description prompt?"
  - "How do I make Omni extract tables from documents?"
  - "How do I reset a prompt to the default?"
  - "Como mudar o prompt de descrição de imagem?"
from: "https://docs.automagik.dev/omni/cli/tts-batch-prompts"
checked: "2026-12-23 against omni's code at f05cb2521"
---
```bash
omni prompts list
omni prompts get image
omni prompts set image "Describe the image. Copy any visible text." --reason "need the text"
omni restart
```

The restart applies the change. For a long prompt, pipe it in:

```bash
cat prompt.txt | omni prompts set document --reason "keep tables"
```

Names: `image`, `video`, `document`, `gate` (decides whether the agent replies), `tts-openai`, `tts-gemini`.

Go back to the default:

```bash
omni prompts reset image
```

A prompt you set applies to the whole server, not to one instance. Test on a few messages before you rely on it.
