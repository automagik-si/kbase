---
title: "Let Arca make changes, each approved with your passkey"
solves: "Arca is watch-only and you want it to create services for you."
kind: how
asks:
  - "How do I leave watch-only mode in Arca?"
  - "arca init --enable-changes"
  - "Where do I register my passkey in Arca?"
  - "Como deixo o Arca fazer mudanças?"
checked: "2026-12-23 against arca's code at a30d3366"
---
Run this on the node:

```sh
arca init --enable-changes --config ~/.config/arca/node.json
```

It asks before it writes. If you have a `doctor`, `operator` or `admin` token, it names it first: those act **without** waiting for your passkey.

Then:

1. On that machine, open `http://localhost:7471/auth/passkeys` and press **Get a setup code**. Without a screen, run `arca setup-code --config ~/.config/arca/node.json`. Use the port your node reported if it is not 7471.
2. Ask your assistant for something, such as a NATS service. It proposes. Nothing runs.
3. Open the approval link and confirm with your passkey.

The page cannot be opened from a phone, and it assumes you trust every account on the machine.

Postgres and NATS need Incus 7.3 or later. This step does not turn on virtual machines, tenants, or taking over services that already run. Those are set in the config by hand.

To go back:

```sh
arca init --watch-only --config ~/.config/arca/node.json
```
