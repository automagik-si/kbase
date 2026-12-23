---
title: "Pair two machines that run Arca"
solves: "You have Arca on two machines and want one to reach the other."
kind: how
asks:
  - "How do I pair two Arca nodes?"
  - "What is arca link?"
  - "Do I need to open SSH ports between machines?"
  - "Como pareio duas máquinas no Arca?"
checked: "2026-12-23 against arca's code at a30d3366"
---
Keep the link running on both machines, then pair them with a one-time link.

On both machines, in a terminal you leave open:

```sh
arca link serve
```

If the node config has `fleet.enabled: true`, `arca serve` already does this.

On the first machine:

```sh
arca link pair
```

It prints a one-time pairing link and QR code. On the second machine:

```sh
arca link join <link>
```

Check the connection:

```sh
arca link peers
```

Machines connect directly over QUIC, or through a relay. You do not open public SSH. An assistant can then call the other machine with a token that machine made: `arca call <verb> --peer <name>`.

Arca does not spread services across paired machines by itself.
