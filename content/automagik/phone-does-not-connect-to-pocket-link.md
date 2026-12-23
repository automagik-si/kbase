---
title: "The phone does not connect to your computer"
solves: "Pairing fails, or the Android app lost its connection."
kind: fix
asks:
  - "My phone cannot connect to Pocket Link"
  - "The pairing code expired"
  - "Android will not update the Automagik app"
  - "O celular não conecta no computador"
checked: "2026-12-23 against automagik's code at 6f0d6b0f9"
---
Check the bridge on the computer:

```sh
am pocket link status
am doctor pocket.link
```

If it is off, run `am pocket link on`.

- **The pairing code expired:** run `am pocket pair` again and scan the new code.
- **The phone restarted, or Android stopped the app in the background:** open the app and connect again.
- **The app asks you to update Pocket Link:** run `am update` on the computer. Updating the phone does not update the computer.
- **Android refuses an update:** a debug build, or a copy signed with another key, cannot update. Uninstall it, install the release and pair again.
- **You expected SSH:** the app does not use SSH. The computer needs Herdr and Pocket Link.

To remove a phone, find its id with `am pocket link status`, then run `am pocket link forget ID`.
