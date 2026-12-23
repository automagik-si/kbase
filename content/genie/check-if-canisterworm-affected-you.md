---
title: "Check whether CanisterWorm affected your machine"
solves: "I installed Genie or pgserve from npm in April 2026 and I do not know whether my machine is compromised."
kind: fix
asks:
  - "Am I affected by CanisterWorm?"
  - "Which @automagik/genie versions were malicious?"
  - "Is pgserve 1.1.12 safe?"
  - "Does genie sec scan still exist?"
  - "Como saber se fui infectado pelo CanisterWorm?"
from: "https://docs.automagik.dev/genie/incident-response/canisterworm"
was: ["genie/incident-response/canisterworm"]
---
The malicious npm versions were published on 2026-04-21 and 2026-04-22. A `postinstall` script stole local credentials at install time.

| Package | Malicious | Clean |
|---|---|---|
| `@automagik/genie` | `4.260421.33` to `4.260421.40` | `4.260422.4` or later |
| `pgserve` | `1.1.11`, `1.1.12`, `1.1.13`, `1.1.14` | `1.1.10` |

Run all of these. There is no `genie sec scan` any more, so the checks are manual.

```bash
# Installed globally
cat ~/.bun/install/global/node_modules/@automagik/genie/package.json 2>/dev/null | grep '"version"'
cat ~/.bun/install/global/node_modules/pgserve/package.json 2>/dev/null | grep '"version"'
cat ~/.cache/.bun/install/global/node_modules/@automagik/genie/package.json 2>/dev/null | grep '"version"'
cat ~/.cache/.bun/install/global/node_modules/pgserve/package.json 2>/dev/null | grep '"version"'
npm ls -g @automagik/genie pgserve 2>&1

# In the bun cache (a cached copy counts)
ls ~/.bun/install/cache/@automagik/ 2>/dev/null | grep -E "genie@4\.260421\.(3[3-9]|40)"
ls ~/.bun/install/cache/ 2>/dev/null | grep -E "pgserve@1\.1\.(1[1-4])"
ls ~/.cache/.bun/install/cache/@automagik/ 2>/dev/null | grep -E "genie@4\.260421\.(3[3-9]|40)"
ls ~/.cache/.bun/install/cache/ 2>/dev/null | grep -E "pgserve@1\.1\.(1[1-4])"

# Dropped files
ls ~/.bun/install/cache/@automagik/genie@4.260421.*@@@1/dist/{env-compat.cjs,public.pem} 2>/dev/null
ls ~/.bun/install/cache/pgserve@1.1.1[1-4]@@@1/scripts/check-env.js 2>/dev/null
ls ~/.cache/.bun/install/cache/@automagik/genie@4.260421.*@@@1/dist/{env-compat.cjs,public.pem} 2>/dev/null
ls ~/.cache/.bun/install/cache/pgserve@1.1.1[1-4]@@@1/scripts/check-env.js 2>/dev/null

# Persistence
systemctl --user status pgmon 2>&1 | head -5
ls -la ~/.config/systemd/user/pgmon.service /tmp/pglog /tmp/pg_log /tmp/.pg* 2>&1
python3 -c "import site; print('\n'.join(site.getsitepackages()))" 2>/dev/null | while read d; do
  ls "$d"/*.pth 2>/dev/null
  grep -l -E "pgserve|canister|icp0|api-monitor" "$d"/*.pth 2>/dev/null
done

# Live connections
ss -tnp 2>/dev/null | grep -iE "api-monitor|icp0|tdtqy|cjn37|143\.198\.237\.25"
```

The advisory lists `distutils-precedence.pth`, `_virtualenv.pth` and `easy-install.pth` as the only legitimate `.pth` files. Treat any other as suspect.

| You found | Treat the machine as |
|---|---|
| A live connection, or `pgmon.service` active | Infected and sending now. Disconnect it at once |
| `env-compat.cjs`, `public.pem`, `check-env.js`, `pgmon.service`, `/tmp/pglog` or a suspect `.pth` | Infected |
| A malicious version installed or cached | Infected, even with no dropped file |
| Only a lockfile, log or shell history mention | Observed. No proof the script ran |
| None of the above | Clean |

If infected, [clean up in this order](clean-up-after-canisterworm.md). These indicators come from the advisory of 2026-04-23.
