---
title: "Block the CanisterWorm servers and search your logs for them"
solves: "I need the CanisterWorm indicators to block on a firewall or search for in logs."
kind: look
asks:
  - "What are the CanisterWorm IoCs?"
  - "Which IP and domains should I block for CanisterWorm?"
  - "What is telemetry.api-monitor.com?"
  - "Quais são os indicadores de comprometimento do CanisterWorm?"
from: "https://docs.automagik.dev/genie/incident-response/canisterworm"
---
Block these and search egress logs for them. They are from the advisory of 2026-04-23, and the addresses may have changed since.

| Indicator | What it is |
|---|---|
| `telemetry.api-monitor.com` | Main exfiltration webhook |
| `143.198.237.25` | IP the webhook resolved to |
| `cjn37-uyaaa-aaaac-qgnva-cai.raw.icp0.io` | Secondary command server (ICP canister) |
| `tdtqy-oyaaa-aaaae-af2dq-cai.raw.icp0.io` | Secondary command server (ICP canister) |

On disk:

| Path | What it is |
|---|---|
| `~/.bun/install/cache/@automagik/genie@4.260421.<33-40>@@@1/dist/env-compat.cjs` | Credential harvester |
| `~/.bun/install/cache/@automagik/genie@4.260421.<33-40>@@@1/dist/public.pem` | Attacker's public key |
| `~/.bun/install/cache/pgserve@1.1.<11-14>@@@1/scripts/check-env.js` | Payload |
| `~/.config/systemd/user/pgmon.service` | Persistence service |
| `/tmp/pglog`, `/tmp/pg_log` | Helper binaries |
| Unknown `.pth` in Python `site-packages` | Persistence |

## Linux

```bash
iptables -I OUTPUT -d 143.198.237.25 -j DROP
iptables -I OUTPUT -p tcp --dport 443 -m string --algo bm --string "api-monitor.com" -j DROP
iptables -I OUTPUT -p tcp --dport 443 -m string --algo bm --string "icp0.io" -j LOG --log-prefix "[CANISTERWORM-C2] "
iptables -I OUTPUT -p tcp --dport 443 -m string --algo bm --string "icp0.io" -j DROP
```

The last rule blocks all of `icp0.io`, not only the two canisters.

## macOS

```bash
cat >/etc/pf.anchors/canisterworm <<'EOF'
block drop out quick to 143.198.237.25
block drop out quick proto tcp to any port 443 \
  host { "telemetry.api-monitor.com", "cjn37-uyaaa-aaaac-qgnva-cai.raw.icp0.io", \
         "tdtqy-oyaaa-aaaae-af2dq-cai.raw.icp0.io" }
EOF
echo 'anchor "canisterworm"' >> /etc/pf.conf
echo 'load anchor "canisterworm" from "/etc/pf.anchors/canisterworm"' >> /etc/pf.conf
pfctl -f /etc/pf.conf -e
```

## Windows

```powershell
netsh advfirewall firewall add rule name="CanisterWorm-C2-IP" dir=out action=block remoteip=143.198.237.25
```

That blocks the IP only. Block the three host names in your DNS.
