---
title: "Stop or start your machine in Arca"
solves: "You want to turn your machine off, or it shows Parado and you want it back."
kind: how
asks:
  - "How do I turn on my Arca machine?"
  - "What does Parado mean?"
  - "Does Parar delete my machine?"
  - "Como ligo ou desligo minha máquina no Arca?"
---
On **Workspace**, find your machine under **Serviços**. Choose **Iniciar** (start) or **Parar** (stop).

**Parar acts at once. It does not ask you to confirm.** The machine turns off, and programs and SSH sessions end. What was only in memory is lost, including `/tmp` if it lives in memory. The disk stays.

**Iniciar** asks for approval: confirm it in **Aprovações** as in [a restart](restart-your-arca-machine.md).

The card shows the state:

| State | Meaning |
| --- | --- |
| **Rodando** | On. |
| **Iniciando** | Starting. |
| **Parado** | Off. |
| **Indisponível** | Arca could not read a normal state. Reload, then ask whoever set up your machine. |

The Arca page has no terminal and no machine logs. Get into the machine with SSH as usual.

If **Iniciar** fails, do not delete or recreate anything. Ask for help.
