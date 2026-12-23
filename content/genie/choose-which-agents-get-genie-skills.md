---
title: "Choose which agents get Genie's skills"
solves: "I do not want Genie writing skills into all my coding agents."
kind: how
asks:
  - "How do I install Genie without the skills?"
  - "Stop genie from installing skills into Goose"
  - "Can genie update skip one agent?"
  - "Instalar o Genie sem mexer nos meus agentes"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/installation"
---
To install only the binary:

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/genie/main/install.sh | bash -s -- --integrations none
```

`genie install` reports `skills: skipped (consent: none)`.

Any other value of `--integrations` installs the skills to every agent Genie detects, not only the one you name.

To leave one agent out for good, add it to `~/.genie/config.json`. Use its skills.sh name. Keep the other keys in the file.

```json
{
  "skills": { "excludeAgents": ["goose"] }
}
```

`genie update` then does not deliver to that agent. Skills already in its folder stay there until you remove them.
