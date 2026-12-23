---
title: "Install Arca on your own Linux machine"
solves: "You want Arca on a machine you own, without giving it permission to change anything yet."
kind: how
asks:
  - "How do I install Arca?"
  - "curl get.automagik.si/arca what does it do?"
  - "Does Arca work on ARM or on a Mac?"
  - "Como instalo o Arca no meu servidor?"
checked: "2026-12-23 against arca's code at a30d3366"
---
Download the installer, read it, and run it as your own user:

```sh
curl -fsSL -o install.sh https://get.automagik.si/arca
less install.sh
sh install.sh
```

You need Linux on x86_64 or aarch64 with glibc 2.34 or newer (Ubuntu 22.04, Debian 12, Enterprise Linux 9, or newer), `curl`, `sha256sum` and a running Incus your user can reach. If Incus is missing, `sh install.sh --install-incus` installs it with `sudo`. Without that flag the installer uses no `sudo`. There is no Mac installer.

It ends with the node's answer. Look for the mode `watch-only`: assistants can read your projects, instances and alerts, and cannot change anything. Check it again with:

```sh
arca status
```

If the shell does not find `arca`, add `~/.local/bin` to your `PATH`.

Running the installer again upgrades in place. `sh install.sh --uninstall` removes the program and service, and keeps your config, tokens and state.

Next: [connect an assistant](connect-an-assistant-to-arca.md), or [let Arca make changes](let-arca-make-changes.md).
