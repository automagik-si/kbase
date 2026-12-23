---
title: "Install mikro and ask your first question"
solves: "I want to install mikro and run one question against my code."
kind: how
asks:
  - "How do I install mikro?"
  - "Is mikro on npm?"
  - "mikro: command not found"
  - "Error: mikro requires Python 3.10+"
  - "Como instalar o mikro?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/quickstart"
was: ["mikro/quickstart"]
---
You need Node.js 22.19.0 or later with npm, Python 3.10 or later, git, and an API key for a model provider (or a [local model](use-another-model.md)).

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/mikro/main/scripts/install.sh | bash
mikro --version
```

The installer clones mikro into `~/.mikro/mikro`, builds it and links `mikro` into `~/.local/bin`. If you see `mikro: command not found`, add `~/.local/bin` to your PATH. mikro is not published to npm.

Set a key. The default model is Google Gemini:

```bash
mikro config set GEMINI_API_KEY your-api-key
```

Then ask about a folder, from the root of your project:

```bash
mikro "How does authentication work?" --context ./src/ --ext .ts,.js
```

The answer prints to your terminal. Add `--verbose` to watch each step.

The first run creates a `.mikro/` folder with the [project settings](configure-a-project.md). You can also create it yourself with `mikro init`.

If the installer stops with `error: legacy ~/.rlmx installation found`, you have the old version under its old name. The message prints the `mv` commands to run. Run them, then run the installer again.
