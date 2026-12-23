---
title: "The Automagik sidebar is missing in Herdr"
solves: "The pack installed, but Herdr looks the same as before."
kind: fix
asks:
  - "I installed the Automagik pack and there is no sidebar"
  - "Herdr still shows the old layout"
  - "How do I switch to the automagik layout?"
  - "A barra lateral do Automagik não aparece no Herdr"
checked: "2026-12-23 against automagik's code at 6f0d6b0f9"
---
Switch Herdr to the `automagik` layout. Press **Ctrl+Shift+L** and choose **automagik**, or run:

```sh
herdr-app do layout.switch '{"name":"automagik"}'
```

The pack shows only in a layout that names it.

If it is still missing:

- Check that the app is Herdr from herdr.dev. Another app named Herdr does not load the pack.
- Run the installer again. It checks each mod and names the one that fails.
- If the installer says Node is missing or too old, install Node.js 22.7 or newer, open a new terminal and run it again.

The installer command is in [Set up Code mode](install-code-mode-on-herdr.md).
