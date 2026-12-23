---
title: "Make images and video, or turn a file into text"
solves: "You want to generate a picture or clip for a chat, or get text out of an audio or image file."
kind: how
asks:
  - "How do I generate an image and send it on WhatsApp?"
  - "How do I transcribe a local audio file with Omni?"
  - "How do I ask what is in a screenshot?"
  - "Como gerar uma imagem pelo Omni?"
from: "https://docs.automagik.dev/omni/cli/messaging"
checked: "2026-12-23 against omni's code at f05cb2521"
---
These use the server's provider keys, see [voice notes without text](voice-notes-not-transcribed.md).

Read a file:

```bash
omni listen note.ogg --language pt-BR
omni see screenshot.png "What error is shown?"
```

Make something and save it locally:

```bash
omni imagine "a lighthouse at dawn" --aspect-ratio 16:9 --output lighthouse.png
omni film "rain on leaves" --aspect-ratio 9:16 --output rain.mp4
```

Without `--output`, the result is sent to the open chat. Open one first ([how](reply-in-a-chat-from-a-script.md)) or pass `--instance` and `--chat`.

Options that help:

- `listen`: `--provider openai|gemini|groq`, `--timestamps`, `--reply`.
- `imagine`: `--count 1` to `4`, `--model nano-banana-pro`.
- `film`: `--resolution 1080p`, `--no-audio`.
