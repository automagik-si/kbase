---
title: "Rotate every credential CanisterWorm could have read"
solves: "My machine was infected and I need to know which secrets to revoke."
kind: how
asks:
  - "Which credentials did CanisterWorm steal?"
  - "Do I need to change my SSH keys after CanisterWorm?"
  - "Did the worm publish packages with my npm token?"
  - "Quais senhas e tokens preciso trocar depois do CanisterWorm?"
from: "https://docs.automagik.dev/genie/incident-response/canisterworm"
---
Revoke the old one and issue a new one, from a separate trusted machine. Anything on the infected machine at install time may already be stolen.

| What was read | What to do |
|---|---|
| npm tokens (`~/.npmrc`) | Revoke at `https://www.npmjs.com/settings/~/tokens` |
| GitHub CLI and tokens (`~/.config/gh/hosts.yml`) | Revoke at `https://github.com/settings/tokens`, then `gh auth login` |
| SSH keys (`~/.ssh/id_*`) | New key, and remove the old one from every `authorized_keys` |
| AWS (`~/.aws/`) | New access keys in IAM |
| GCP (`~/.config/gcloud/`) | `gcloud auth revoke --all`, then `gcloud auth login` |
| Azure (`~/.azure/`) | `az logout`, `az login`, rotate service principals |
| Kubernetes (`~/.kube/config`, service account tokens) | Rotate tokens and kubeconfig |
| Docker (`~/.docker/config.json`) | Rotate each registry |
| Every `.env` file, and environment variables of running processes | Rotate each secret in them |
| AI provider keys (Anthropic, OpenAI, Google) | Revoke and reissue, then check billing for odd use |
| Browser saved passwords | Change them |
| Shell history | Rotate any secret typed there |
| Crypto wallets | Treat the seed phrase as stolen. New seed on a clean device, move funds, revoke approvals |
| TLS private keys | Reissue certificates and keys |

Machines cloned from one template can share an SSH key pair. Give each one its own key.

## If you can publish to npm

The worm used stolen npm tokens to republish the victim's own packages. Look for versions you did not publish between 2026-04-21 and 2026-04-23:

```bash
npm view <your-package> versions --json | tail -10
npm view <your-package> time --json | tail -20
```

Deprecate any you find, and tell `security@npmjs.com`:

```bash
npm deprecate <package>@<version> "Malicious - CanisterWorm supply-chain attack"
```

If you only found a lockfile, log or history mention, with no installed or cached copy, the advisory says not to rotate yet. Rotate if you later find evidence that the script ran.
