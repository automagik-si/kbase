---
title: "Connect your WhatsApp number to Omni"
solves: "You installed Omni and want to link a WhatsApp number for the first time."
kind: how
asks:
  - "How do I connect WhatsApp to Omni?"
  - "Where do I scan the QR code?"
  - "Can I pair WhatsApp with a code instead of a QR code?"
  - "Como conectar o WhatsApp no Omni?"
from: "https://docs.automagik.dev/omni/quickstart"
was: ["omni/quickstart"]
checked: "2026-12-23 against omni's code at f05cb2521"
---
Create an instance, then scan its QR code with your phone.

```bash
omni instances create --channel whatsapp-baileys --name "my-whatsapp"
omni instances qr <instance-id>
```

The first command prints the instance ID. The QR code appears in the terminal and refreshes until you connect. On the phone, open WhatsApp, go to **Linked devices** and scan it. The terminal prints `Connected!`.

## Without a camera: pairing code

```bash
omni instances pair <instance-id> --phone +15550100123
```

Use your number with the country code. On the phone, open **Linked devices**, choose **Link with phone number** and type the code right away.

## Check it is the right number

```bash
omni instances whoami <instance-id>
```

## Make it the default

```bash
omni config set defaultInstance <instance-id>
```

Now you can [send a message](send-a-whatsapp-message.md) without `--instance`. If the QR code does not show up or keeps failing, see [WhatsApp will not pair](whatsapp-qr-code-not-working.md).
