---
title: "Change the identity that signs Genie releases"
solves: "A workflow, the repository name or the token issuer is changing, and releases must keep verifying."
kind: how
asks:
  - "How do I rotate the Genie signing key?"
  - "Do routine releases need a key rotation?"
  - "What breaks if I rename sign-attest.yml?"
  - "Como faço a rotação da chave de assinatura do Genie?"
from: "https://docs.automagik.dev/genie/security/key-rotation"
was: ["genie/security/key-rotation"]
checked: "2026-12-23 against genie's code at 24c9930dc"
---
There is no key to rotate. Releases are signed keyless, so you change the pinned [signing identity](what-genie-release-signatures-check.md). Do it only when a workflow path moves, the repository is renamed, the OIDC issuer changes, or Sigstore announces a new trust root. Routine releases need nothing.

Moving `release-publish.yml`, or signing from a branch other than `dev` or `main`, breaks `genie update` on every installed host, because each binary carries the old identity.

1. Open an issue named `SIGNING_CERT_IDENTITY_<YYYYMMDD>` from the `signing-key-fingerprint.md` template. Write the old and new values.
2. Check that the current copies agree. If they do not, stop and treat it as an incident.

```bash
scripts/check-fingerprint-pinning.sh
```

3. Find every copy and change all of them in one pull request.

```bash
git grep -n 'sign-attest.*@'
```

That includes `SECURITY.md`, `.well-known/security.txt`, the issue template, `.github/cosign.pub`, `scripts/verify-release.sh`, `install.sh`, `src/genie-commands/update.ts`, `scripts/reconcile-release-assets.sh` and `.github/workflows/release-publish.yml`.

4. Two security officers sign the pull request with `git commit -S`. CI does not count them, so reviewers check both signatures.
5. Verify the first release after the merge. If it fails, roll back.

```bash
scripts/verify-release.sh <tag>
```

6. For at least 72 hours, accept both the old and new identity. Keep the old one in `SECURITY.md` under `## Previous pinning`.
7. Retire the old identity in a second pull request. Never rewrite the rotation history.

The old test drill, which copies only `verify-release.sh` to a temporary folder, does not work now. The script also loads `release-certificate-ids.sh` from its own folder and requires this repository's ids.
