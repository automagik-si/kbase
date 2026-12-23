---
title: "The Automagik AppImage does not start"
solves: "You double-click the AppImage and nothing opens."
kind: fix
asks:
  - "The Automagik AppImage does not open"
  - "AppImage error: libfuse.so.2 not found"
  - "Why does nothing happen when I double-click the AppImage?"
  - "O AppImage do Automagik não abre"
checked: "2026-12-23 against automagik's code at 6f0d6b0f9"
---
Check that the file may run, then check for FUSE 2.

1. In the folder with the file:

   ```sh
   chmod +x Automagik-Linux.AppImage
   ./Automagik-Linux.AppImage
   ```

2. If it reports a missing FUSE library, install your distribution's FUSE 2 package. On recent Ubuntu:

   ```sh
   sudo apt install libfuse2t64
   ```

On Ubuntu or Debian you can also skip the AppImage and [install the deb](install-automagik-on-linux.md). The app needs a 64-bit x86 PC.
