---
title: "Merge two records of the same person"
solves: "The same customer shows up twice in your contacts."
kind: how
asks:
  - "How do I merge duplicate contacts in omni?"
  - "Same person on WhatsApp and Telegram, how do I link them?"
  - "omni persons merge"
  - "Como juntar contatos duplicados no Omni?"
checked: "2026-12-23 against omni's code at f05cb25"
from: "https://docs.automagik.dev/omni/cli/routes-persons-auth"
---
Find both records:

```bash
omni persons search "<name>"
omni persons get <person-id>
```

Merge the first into the second. The first record is deleted and its identities move to the second:

```bash
omni persons merge <source-person-id> <target-person-id> --reason "same customer"
```

Anything of yours that uses the old person ID, such as a dashboard or a person route, must use the new one.

To join two channel identities under one person, without picking records:

```bash
omni persons link <identity-id-a> <identity-id-b>
```

To undo a wrong link:

```bash
omni persons unlink <identity-id> --reason "linked by mistake"
```

That identity gets a new person record of its own.
