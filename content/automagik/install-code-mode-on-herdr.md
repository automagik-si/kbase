---
title: "Set up Code mode: Herdr and the Automagik pack"
solves: "You want your coding agents in the Herdr window with the Automagik sidebar."
kind: how
asks:
  - "How do I install the Automagik pack on Herdr?"
  - "How do I set up Code mode?"
  - "Does the desktop app install Herdr for me?"
  - "Como instalo o modo de código do Automagik?"
checked: "2026-12-23 against automagik's code at 6f0d6b0f9"
from: "https://docs.automagik.dev/automagik/install/herdr"
was: ["automagik/install/herdr"]
---
Run the installer. It works on a Mac with Apple silicon and on Linux (x86_64 or ARM64) with a graphical desktop. You need `curl` and Node.js 22.7 or newer. On Linux, install Node from nodejs.org first.

```sh
curl -fsSL https://raw.githubusercontent.com/automagik-si/automagik/main/herdr/install.sh -o install-automagik-herdr.sh
bash install-automagik-herdr.sh
```

If Herdr is missing, the installer asks before it runs Herdr's own installer. Another app also called Herdr does not load this pack. The installer also installs the usage meter and asks about optional setup.

Then:

1. Open **Herdr**.
2. If you do not see the Automagik sidebar, press **Ctrl+Shift+L** and choose **automagik**.
3. If this was Herdr's first launch, run the installer once more. That adds the pack's shortcuts and keeps yours.

Run the installer again at any time to repair or update the pack. To remove it, switch to another layout first, then run:

```sh
bash install-automagik-herdr.sh --uninstall
```
