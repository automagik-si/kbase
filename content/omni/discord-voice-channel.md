---
title: "Join a Discord voice channel and capture the audio"
solves: "You want your Discord bot to join a voice channel so you can listen to or record it."
kind: how
asks:
  - "How do I make my bot join a Discord voice channel?"
  - "How do I record Discord voice with Omni?"
  - "Does Omni support Discord DAVE encryption?"
  - "Como gravar um canal de voz do Discord?"
from: "https://docs.automagik.dev/omni/architecture/voice"
was: ["omni/architecture/voice"]
checked: "2026-12-23 against omni's code at f05cb2521"
---
You need a connected Discord instance, the server (guild) ID and the voice channel ID.

```bash
omni voice join --instance <instance-id> --guild <guild-id> --channel <voice-channel-id>
omni voice sessions
```

`sessions` shows the session ID. Listen to it:

```bash
omni voice stream <session-id> --format pcm --save ./recordings
```

`--format` is `opus` (default) or `pcm`. `--user <user-id>` keeps one speaker. `--events-only` shows who joins, leaves and speaks. Press Ctrl+C to stop. Without `--save`, the stream writes no audio files.

Leave with the session ID:

```bash
omni voice leave --session <session-id>
```

Discord voice is end-to-end encrypted (DAVE). Omni's voice client handles that itself.

Tell people in the channel before you record them.
