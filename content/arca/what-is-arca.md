---
title: "What Arca is, and what it does not do yet"
solves: "You want to know whether Arca fits before you install it."
kind: why
asks:
  - "What is Automagik Arca?"
  - "Is Arca open source or a hosted service?"
  - "Can Arca run my own Docker image?"
  - "O que é o Arca?"
checked: "2026-12-23 against arca's code at ad95ef20"
from: "https://docs.automagik.dev/arca/index"
was: ["arca/index"]
---
Arca runs services on Linux machines you own. An assistant can look at everything and propose changes. You approve them with a passkey.

It is one program, open source under Apache-2.0, and it needs no outside service. It is alpha software.

What works today:

- Postgres, NATS, Omni, Automagik, a Cloudflare tunnel and a workspace virtual machine, from ready templates.
- Start, stop and restart, snapshots onto a disk you plug in, and functions that run on a timer.
- Pairing two machines with a one-time code.
- A journal of the changes it applies, which is only added to.
- Pools of GitHub runners. A GitLab runner pool ships too, but has not yet run against a real GitLab.

What does not work yet:

- Running any app you name as a service. A service comes from a template, or Arca takes over one that already runs.
- Restoring a snapshot for you. You do it by hand with Incus.
- One-click connection from the ChatGPT and Claude apps.
- Spreading services across machines by itself.
- Repairing a service by itself.
- A Mac installer.
- A download of Arca OS, the system for a machine given wholly to Arca.

`arca init --enable-changes` does not turn on virtual machines (the workspace and the runner pools), tenants, or taking over a service that already runs. Each of those is set in the config by hand.

To try it, [install it on a Linux machine](install-arca-on-linux.md). It starts in watch-only mode.

There is also a hosted Arca at [arca.automagik.si](https://arca.automagik.si). You get in [with an invite](accept-your-arca-invite.md).
