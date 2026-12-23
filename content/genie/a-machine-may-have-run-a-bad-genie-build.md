---
title: "What to do if a machine may have run a compromised Genie build"
solves: "You suspect a machine ran a bad build and you want to know what is safe to do on it."
kind: how
asks:
  - "I think a machine ran a compromised Genie build, what now?"
  - "Does Genie have a host scanner?"
  - "Is a fresh Genie install enough to clean a machine?"
  - "O que fazer se a máquina rodou uma versão comprometida do Genie?"
checked: "2026-12-23 against genie's code at 96a8abfff"
---
Genie has no host scanner, and the `genie sec` command of earlier releases is gone. A verified download or a successful install does not clear a machine.

1. Isolate the machine.
2. Keep the evidence: what is running, and the files and logs, before you delete anything.
3. From a separate trusted machine, rotate every credential it could read.
4. Do not install another Genie build on it as a substitute for incident response.
5. [Report it privately](report-a-genie-vulnerability.md).

For the April 2026 incident, the exact files and commands are in [check whether CanisterWorm affected your machine](check-if-canisterworm-affected-you.md). To check a release before you run it, see [verify a Genie release](verify-a-genie-release.md).
