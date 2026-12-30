---
title: "genie update says Already up to date but you are on an old version"
solves: "genie update tells me I am up to date although newer releases exist."
kind: fix
asks:
  - "✔ Already up to date (v6.261108.1, channel stable)"
  - "Why does genie not update anymore?"
  - "Is genie still at automagik-dev?"
  - "genie diz que já está atualizado mas a versão é antiga"
checked: "2026-12-23 against genie's code at 24c9930dc"
from: "https://docs.automagik.dev/genie/incident-response/repository-rename"
was: ["genie/incident-response/repository-rename"]
---
Run the installer once. It moves you to current releases:

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/genie/dev/install.sh | bash
```

On the dev channel, keep your channel:

```bash
curl -fsSL https://raw.githubusercontent.com/automagik-si/genie/dev/install.sh | GENIE_CHANNEL=dev bash
```

You are affected if `genie --version` prints `6.261108.1` or lower on stable, or `6.261109.9` or lower on dev.

Why: the repository moved from `automagik-dev/genie` to `automagik-si/genie`. Releases are signed with the repository name, and older binaries accept only the old one. They read a channel file that no longer changes. Your installed Genie keeps working. It only stops getting updates.

A newer Genie that is still older than `6.261226.1` is not stuck, but needs two updates: it reads only the retired `main` branch, and the version it finds there also reads `dev`. Run `genie update` twice.

If you installed skills with `npx skills add automagik-dev/genie`, they still update. To move them to the new name, run `npx skills add automagik-si/genie -g` once. For a project install, leave out `-g` and run it in that project.
