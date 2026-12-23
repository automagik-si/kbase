---
title: "Transcribe or describe old voice notes, images and documents"
solves: "You have media from before and want text for it in one go."
kind: how
asks:
  - "How do I transcribe all old voice messages?"
  - "How do I reprocess media in Omni?"
  - "--days is required for time_based_batch jobs"
  - "Como transcrever áudios antigos?"
from: "https://docs.automagik.dev/omni/cli/tts-batch-prompts"
was: ["omni/cli/tts-batch-prompts"]
checked: "2026-12-23 against omni's code at f05cb2521"
---
Estimate first. It shows the item count and cost, and creates nothing:

```bash
omni batch estimate --instance <instance-id> --type time_based_batch --days 30 --content-types audio
```

Then create the job:

```bash
omni batch create --instance <instance-id> --type time_based_batch --days 30 --content-types audio
```

`create` prints an estimate and starts without asking you. Watch it with:

```bash
omni batch status <job-id> --watch
omni batch cancel <job-id>
```

## Job types

| `--type` | Also needs | Covers |
|---|---|---|
| `time_based_batch` | `--days` | All chats in the period |
| `targeted_chat_sync` | `--chat` | One chat |
| `media_redownload` | `--days` | Download the files again, then process |

`--content-types` takes `audio`, `image`, `video` and `document`, separated by commas. `--limit` caps the items. `--force` redoes items that already have text.

You need a provider key first, see [voice notes without text](voice-notes-not-transcribed.md). `omni batch list` shows past jobs.
