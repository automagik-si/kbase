---
title: "Update the Automagik desktop app"
solves: "You want the newest version, or the app says one is out."
kind: how
asks:
  - "How do I update Automagik?"
  - "What does \"Automagik X is out\" mean?"
  - "Restart to update button in Automagik"
  - "Como atualizo o Automagik?"
checked: "2026-12-23 against automagik's code at 6f0d6b0f9"
---
On a Mac and with the AppImage, Automagik updates itself. It checks at start and every 15 minutes, and downloads in the background.

When the top of the window says **Automagik X is ready**, choose **Restart now**. If you choose **Later**, a **Restart to update** button stays there, and quitting the app also installs the update.

To check by hand:

- **Mac:** **Automagik**, then **Check for Updates…**.
- **Linux:** right-click the top bar.

**The deb does not replace itself**, because your package manager owns it. The top bar says **Automagik X is out**. Choose **Download**, then install the new deb over the old one:

```sh
sudo apt install ./Automagik-Linux.deb
```
