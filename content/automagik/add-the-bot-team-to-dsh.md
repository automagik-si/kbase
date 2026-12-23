---
title: "Add the Bot team to the DSH you already use"
solves: "You use DeepSeek Harness and want Automagik Bots without a second app."
kind: how
asks:
  - "How do I install the Automagik Bot team in DSH?"
  - "What is the Automagik plugin market URL?"
  - "The Bot team plugin is incompatible with my DSH"
  - "Como instalo os bots do Automagik no DSH?"
checked: "2026-12-23 against automagik's code at 6f0d6b0f9"
from: "https://docs.automagik.dev/automagik/install/dsh"
was: ["automagik/install/dsh"]
---
Add the Automagik market to DSH and install **Bot team** (`@automagik/bots-dsh`). The current release needs DSH 0.3.0-rc.2 or newer, below 0.4.0, and Node.js 24.9 or newer.

1. In DSH, open **Settings**, **Plugins** and enable **Plugin market**.
2. Open **Market**, **Indexes** and add:

   ```text
   https://raw.githubusercontent.com/automagik-si/dsh-marketplace/main/index.json
   ```

3. Choose **Bot team**, then **Install**.
4. Open the Bot team. The first time, it creates a Main Bot called **Omni**.
5. Give the Bot a model from the providers you connected in DSH.

**Connect chat channels:** also install **Omni channels** (`@automagik/omni-channels-dsh`), then [connect your Omni](connect-your-omni.md). **Omni canvases** (`@automagik/omni-canvas-dsh`) adds live views in chats and needs both.

**No Channels page:** Omni channels is not installed.

**Incompatible plugin:** update DSH, or pick a compatible version in the installer. Do not edit the profile to force it.
