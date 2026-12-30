---
title: "Verify a Genie release yourself"
solves: "I want to check that a Genie tarball really came from Genie before I run it."
kind: how
asks:
  - "How do I verify a Genie release signature?"
  - "Where is the cosign public key for Genie?"
  - "error: missing signature material ... exit 5"
  - "gh attestation verify could not confirm the Genie tarball"
  - "Como verificar a assinatura de um release do Genie?"
from: "https://docs.automagik.dev/genie/security/index"
was: ["genie/security/index"]
checked: "2026-12-23 against genie's code at 24c9930dc"
---
Run the verify script from a clone of the Genie repository. You need `cosign` 2.2 or later and `slsa-verifier` 2.6 or later.

```bash
git clone https://github.com/automagik-si/genie.git
cd genie

# Download every tarball of a release and verify each one (also needs gh)
scripts/verify-release.sh v6.261222.2

# Or verify one tarball you already have
scripts/verify-release.sh --local genie-<version>-<platform>.tar.gz
```

`v6.261222.2` was the stable release on 2026-12-22. The current one is in `.well-known/v2/latest.json`.

With `--local`, keep the `.tar.gz.bundle` and `.tar.gz.intoto.jsonl` files beside the tarball.

A good run on one file ends like this:

```text
OK: genie-<version>-<platform>.tar.gz is cosign-signed AND SLSA-attested by automagik-si/genie from dev (repository id 1030039430)
OK: verified 1 tarball(s) for automagik-si/genie
```

Releases signed before Genie retired its `main` branch, like `v6.261222.2`, say `from main`.

| Exit code | Meaning |
|---|---|
| `0` | Verified |
| `2` | Signature check failed |
| `4` | SLSA provenance check failed |
| `5` | A signature file or the tarball is missing |
| `64` | Wrong arguments |
| `127` | A required tool is not installed |

On a failure, do not run that build. No supported flag skips the check.

A warning that `gh attestation verify could not confirm` a file does not fail the script. It is an extra check, after cosign and SLSA have passed.

There is no public key to download. Genie signs without a long-lived key, so you check [who signed it](what-genie-release-signatures-check.md). The script does that for you.

This proves where a file came from. It says nothing about whether your machine is clean.
