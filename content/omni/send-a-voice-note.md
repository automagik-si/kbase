---
title: "Send a voice note, from a file or from text"
solves: "You want the recipient to get a playable voice note, not a file attachment."
kind: how
asks:
  - "How do I send a voice note with Omni?"
  - "My audio arrives as a file instead of a voice message"
  - "ElevenLabs API key not configured"
  - "ffmpeg failed to start. Is ffmpeg installed?"
  - "Como mandar áudio pelo Omni?"
from: "https://docs.automagik.dev/omni/cli/messaging"
checked: "2026-12-23 against omni's code at f05cb2521"
---
For an audio file, add `--voice`:

```bash
omni send --to +15550100123 --media ./audio.mp3 --voice
```

Without `--voice`, the audio can arrive as a normal audio file. The server converts it to the voice note format with `ffmpeg`.

## From text

```bash
omni send --to +15550100123 --tts "Your order is ready"
```

This uses ElevenLabs. Set the key once:

```bash
omni settings set elevenlabs.api_key <key>
```

The key stays in your shell history, so clear that line if others use the machine. To pick a voice, list them and pass one:

```bash
omni tts voices
omni send --to +15550100123 --tts "Hello" --voice-id <voice-id>
```

## Another voice engine

`omni speak` uses the server's speech provider (`gemini`, `openai` or `elevenlabs`):

```bash
omni speak "Bom dia" --language pt-BR --instance <instance-id> --chat <chat-id>
omni speak "Test" --output test.ogg
```

With `--output` it saves the file and sends nothing.

## Errors

- `ElevenLabs API key not configured`: set the key as above.
- `ffmpeg failed to start`: install `ffmpeg` on the machine that runs the server.
