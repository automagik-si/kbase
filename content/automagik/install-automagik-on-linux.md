---
title: "Install Automagik on Linux"
solves: "You want the desktop app on a Linux PC."
kind: how
asks:
  - "How do I install Automagik on Ubuntu?"
  - "Should I use the deb or the AppImage?"
  - "Does Automagik run on Fedora or Arch?"
  - "Como instalo o Automagik no Linux?"
checked: "2026-12-23 against automagik's code at 6f0d6b0f9"
from: "https://docs.automagik.dev/automagik/install/linux"
was: ["automagik/install/linux"]
---
On Ubuntu or Debian, use the deb. On other distributions, use the AppImage. You need a 64-bit x86 PC with a graphical desktop.

## Ubuntu or Debian

1. [Download the deb](https://github.com/automagik-si/automagik/releases/latest/download/Automagik-Linux.deb).
2. Double-click it and choose **Install**, or run this in the folder where you saved it:

   ```sh
   sudo apt install ./Automagik-Linux.deb
   ```

3. Open **Automagik** from your apps.

## Other distributions

1. [Download the AppImage](https://github.com/automagik-si/automagik/releases/latest/download/Automagik-Linux.AppImage) and put it in the folder you want to run it from.
2. Allow it to run, in **Properties**, **Permissions**, or with:

   ```sh
   chmod +x Automagik-Linux.AppImage
   ```

3. Double-click it.

If it does not open, see [the AppImage does not start](automagik-appimage-does-not-start.md).

Next: [the first setup](first-setup-after-installing-automagik.md).
