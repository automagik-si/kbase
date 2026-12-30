---
title: "Install Genie's skills without the genie CLI"
solves: "I want the Genie skills in my agent but not the binary."
kind: how
asks:
  - "Can I use Genie skills without installing Genie?"
  - "npx skills add genie"
  - "Why are my skills newer than my genie version?"
  - "Como instalar só as skills do Genie?"
from: "https://docs.automagik.dev/genie/installation"
---
Use the skills.sh installer:

```bash
npx skills add automagik-si/genie -g
```

It asks which skills and which agents to install. You can answer with `--skill` and `--agent`.

- `-g` installs for your user. Without it, the skills are written into the current folder.
- Do not use `--all`. It creates a folder for every agent skills.sh knows, including ones you never installed.

This command installs the repository's default branch, `dev`, not a release, even if you add `@<ref>`. It can differ from your `genie` version. When you have the CLI, `genie update` installs the skills that shipped with your release.
