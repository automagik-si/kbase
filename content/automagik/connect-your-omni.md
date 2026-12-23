---
title: "Connect Automagik to your Omni"
solves: "You want your WhatsApp and other chats to show up in Automagik."
kind: how
asks:
  - "How do I connect Omni to Automagik?"
  - "Where do I get the Omni pairing code?"
  - "Pairing is off on this Omni"
  - "I do not know my Omni's address"
  - "Como conecto o Omni ao Automagik?"
checked: "2026-12-23 against omni's code at f05cb2521"
---
In the welcome, or on the **Channels** page, open **An Omni somewhere else**, type your Omni's address (for example `omni.example.com`) and choose **Continue**.

A **pairing code** and a QR code appear. Approve this device in one of these ways:

- Scan the QR code. If it opens your WhatsApp chat with yourself, the code is already typed. Send it.
- Open the approval page and approve with Face ID, Touch ID, a fingerprint or a code.
- On the computer that runs the Omni, run `omni approve` followed by the code shown.

The page goes live once you approve.

**No address?** Text `connect` to yourself on WhatsApp. Your Omni replies with a link. Paste it in the same box.

**No Omni yet?** Choose **Run Omni on this computer** (on a Mac, **Run Omni on this Mac**), then **Set it up**. It needs about 1 GB.

| Message | What to do |
| --- | --- |
| Pairing is off on this Omni | Its owner can turn it on, or you paste an API key. |
| This Omni is too old to pair from here | Update it, or paste an API key or the link it sent you. |
| The code expired | Start again for a new code. |

**To disconnect:** delete `omni.json` in the team's folder, then revoke the key in Omni. In your own DSH the folder is `.automagik/bots` in your home folder. The desktop app uses `.automagik/desktop/bots`.

In your own DSH you first need the [Omni channels plugin](add-the-bot-team-to-dsh.md).
