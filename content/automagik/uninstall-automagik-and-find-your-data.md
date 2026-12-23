---
title: "Uninstall Automagik, and where it keeps your data"
solves: "You want to remove the app, back it up or know what it stores."
kind: how
asks:
  - "How do I uninstall Automagik?"
  - "Where does Automagik keep my data?"
  - "How do I delete everything Automagik saved?"
  - "Como desinstalo o Automagik?"
checked: "2026-12-23 against automagik's code at 6f0d6b0f9"
---
What Automagik keeps is in one folder, `.automagik` in your home folder. The window also keeps a little of its own, such as sign-ins in a Bot's browser, in a folder named `Automagik`: in `~/Library/Application Support` on a Mac and `~/.config` on Linux.

To uninstall:

- **Mac:** quit Automagik and drag it from Applications to the Trash.
- **Linux deb:**

  ```sh
  sudo apt remove automagik
  ```

- **AppImage:** delete the file.

Uninstalling keeps your data. To remove it too, delete both folders above. On a Mac, press ⌘ ⇧ . in Finder to see hidden folders. An Omni that runs on the same computer keeps its own files in `.omni`.

Your chats stay in your Omni. What your Bots read and write goes to the AI account you connected, under that company's terms.
