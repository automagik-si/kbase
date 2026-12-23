---
title: "WhatsApp will not pair: no QR code, or it expired too many times"
solves: "The QR code does not appear, keeps expiring, or the phone never finishes linking."
kind: fix
asks:
  - "QR code expired too many times. Please manually reconnect when ready to scan."
  - "No QR code available. Instance may already be connected or connection not initiated."
  - "Why does omni instances qr show nothing?"
  - "Connection closed. Please reconnect manually."
  - "O QR code do WhatsApp não aparece no Omni"
from: "https://docs.automagik.dev/omni/concepts/instances"
checked: "2026-12-23 against omni's code at f05cb2521"
---
Ask for a fresh QR code:

```bash
omni instances connect <instance-id> --force-new-qr
omni instances qr <instance-id>
```

`--force-new-qr` erases the stored WhatsApp session of this instance, so use it when you mean to pair again.

## What the messages mean

- **No QR code available**: the instance is already connected, or no connection was started. Check with `omni instances status <instance-id>`.
- **QR code expired too many times**: Omni stops after about six unscanned codes. Run the two commands above when your phone is ready.
- **Connection closed ... Please reconnect manually**: the link failed after the scan. Get a new code and scan again.

## Still failing

Try a pairing code instead. See [connect your WhatsApp number](connect-whatsapp.md).

WhatsApp can ask for a passkey during pairing. Then no QR code is shown. `omni instances passkey <instance-id>` shows the pending request. The CLI can send a passkey response from a file (`passkey-submit --response-file`), but it does not create that response for you.

To read the server's reason:

```bash
omni logs warn --limit 50
```
