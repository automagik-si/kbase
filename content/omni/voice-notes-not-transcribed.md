---
title: "Voice notes or images arrive without text"
solves: "Incoming audio has no transcription, or images and documents have no description."
kind: fix
asks:
  - "Why are my voice notes not transcribed?"
  - "Groq API key not configured"
  - "No vision API configured"
  - "Where do I see the transcription of an audio?"
  - "O áudio não é transcrito no Omni"
from: "https://docs.automagik.dev/omni/architecture/media"
was: ["omni/architecture/media"]
checked: "2026-12-23 against omni's code at f05cb2521"
---
Set a provider key on the server.

```bash
omni settings set groq.api_key <key>
omni settings set gemini.api_key <key>
```

| Key | Used for |
|---|---|
| `groq.api_key` | Audio transcription |
| `openai.api_key` | Fallback for audio and vision |
| `gemini.api_key` | Images, video, documents |

The key stays in your shell history, so clear that line if others use the machine.

Send a new voice note, then read the result:

```bash
omni chats messages <chat-id> --audio-only
omni messages get <message-id>
```

`transcription` should hold the text. For images see `imageDescription`, for documents `documentExtraction`.

Still empty? Look at the server's reason:

```bash
omni logs warn --limit 100
```

Messages that arrived before you set the key are not redone on their own. See [transcribe old media](transcribe-old-media.md).

## It worked, then stopped for a few minutes

Omni retries a failing AI provider up to 3 times. After 5 failures within 10 minutes it stops calling that provider for 5 minutes (the circuit is `open`), then sends one test call (`half-open`). If it works, calls resume. Look for `Circuit breaker state change` in `omni logs warn`, fix the key or wait for the provider, then [process what was missed](transcribe-old-media.md).
