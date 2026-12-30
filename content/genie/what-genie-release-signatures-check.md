---
title: "Which signing identity Genie releases must carry"
solves: "I want to know what install and update check, and the exact values a Genie release is signed with."
kind: look
asks:
  - "Does genie update verify signatures?"
  - "What is the certificate identity of Genie releases?"
  - "signature verification failed for genie tarball: gh attestation verify"
  - "Do I need a GitHub login to run genie update?"
  - "O genie verifica a assinatura antes de instalar?"
from: "https://docs.automagik.dev/genie/security/index"
checked: "2026-12-23 against genie's code at 24c9930dc"
---
Genie ships as signed GitHub Releases, not through npm. Releases are signed with cosign keyless through GitHub Actions. There is no long-lived signing key.

```text
certificate-identity-regexp: ^https://github\.com/automagik-si/genie/\.github/workflows/sign-attest\.yml@refs/heads/(main|dev)$
certificate-identity-regexp (pre-rename releases): ^https://github\.com/automagik-dev/genie/\.github/workflows/sign-attest\.yml@refs/heads/main$
certificate-oidc-issuer:     https://token.actions.githubusercontent.com
provenance source-uri:       github.com/automagik-si/genie
provenance source-uri (pre-rename releases): github.com/automagik-dev/genie
source-repository-id:        1030039430
source-repository-owner-id:  245047546
```

The repository was renamed from `automagik-dev/genie` to `automagik-si/genie` in November 2026. A release is accepted under either name only if its certificate carries both ids.

Releases are built and signed on `dev`. Older ones were signed on `main`, which is retired and signs no more.

| Command | What it checks before unpacking |
|---|---|
| `install.sh` | GitHub attestation with `gh`, or `cosign verify-blob` if that fails. If neither passes, it refuses |
| `genie update` | Signed delivery evidence, offline, signed by `release-publish.yml` on `dev`, or on `main` for older releases, and the tarball digest recorded in it |

`genie update` needs no GitHub login. It also runs `gh attestation verify` as a second check. If `gh` says the tarball does not verify, the update stops. If the check cannot run (no `gh`, no login, no network), the update says it is unavailable and continues.

The same values are in [`SECURITY.md`](https://github.com/automagik-si/genie/blob/dev/SECURITY.md) and [`security.txt`](https://raw.githubusercontent.com/automagik-si/genie/dev/.well-known/security.txt). If any copy disagrees, do not install, and [report it](report-a-genie-vulnerability.md).

To check a file by hand, [verify a release](verify-a-genie-release.md).
