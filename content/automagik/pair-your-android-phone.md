---
title: "Put your coding agents on your Android phone"
solves: "You want to watch and answer your agents from your phone."
kind: how
asks:
  - "How do I install Automagik on Android?"
  - "How do I pair my phone with Herdr?"
  - "Is there an Automagik app for iPhone?"
  - "Como pareio meu celular Android com o Herdr?"
checked: "2026-12-23 against automagik's code at 6f0d6b0f9"
from: "https://docs.automagik.dev/automagik/install/android"
was: ["automagik/install/android"]
---
Install the app on the phone, then run `am pocket pair` on the computer. You need Android 8.0 or newer, and a Mac or Linux computer with [Herdr and the Automagik pack](install-code-mode-on-herdr.md) and Node.js 20.3 or newer. There is no iPhone app.

## On the phone

1. Open the [newest Pocket build](https://github.com/automagik-si/automagik/releases/download/pocket-lane/latest.json) and then the link in its `url` field. It downloads the APK.
2. If you have the old **Herdr Pocket** app, uninstall it first.
3. Open the APK and allow your browser to install apps when Android asks.

## On the computer

```sh
am pocket pair
```

It installs Pocket Link, starts it and shows a QR code and a link. The first install downloads about 25 MB.

## Pair

In the app, tap **Pair with Herdr desktop**, then **Scan the QR code**. You can paste the link instead. The code works once and lasts 10 minutes.

A paired phone can use every Herdr session on that computer. Pair only your own phones.

If it fails, see [the phone does not connect](phone-does-not-connect-to-pocket-link.md).
