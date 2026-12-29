---
title: "Clean up a machine infected by CanisterWorm, in order"
solves: "My machine ran a malicious version and I need to know what to do first."
kind: how
asks:
  - "I installed a compromised genie version, what do I do now?"
  - "How do I remove pgmon.service?"
  - "How do I purge the malicious packages from the bun cache?"
  - "Can I just reinstall Genie over the infected one?"
  - "Fui infectado pelo CanisterWorm, o que faço agora?"
from: "https://docs.automagik.dev/genie/incident-response/canisterworm"
---
Disconnect the machine from the network if you can. A new Genie install on it does not clean it and proves nothing about it.

1. **Keep evidence before you delete.** Copy `env-compat.cjs`, `public.pem` and `check-env.js`, and save egress logs from 2026-04-21 to 2026-04-22.

```bash
ps -eo pid,ppid,user,etime,comm,args > /tmp/ps-snapshot-$(date -u +%Y%m%dT%H%M%SZ).txt
ss -tnp
journalctl --user -u pgmon
last; who
```

2. **[Block the attacker's servers](block-canisterworm-servers.md).**
3. **Remove persistence.** Delete any suspect `.pth` file by hand too.

```bash
systemctl --user stop pgmon 2>/dev/null
systemctl --user disable pgmon 2>/dev/null
rm -f ~/.config/systemd/user/pgmon.service
rm -f /tmp/pglog /tmp/pg_log
systemctl --user daemon-reload
```

4. **Purge the malicious packages.**

```bash
for v in 33 34 35 36 37 38 39 40; do
  rm -rf ~/.bun/install/cache/@automagik/genie@4.260421.${v}@@@1
  rm -rf ~/.cache/.bun/install/cache/@automagik/genie@4.260421.${v}@@@1
done
for v in 11 12 13 14; do
  rm -rf ~/.bun/install/cache/pgserve@1.1.${v}@@@1
  rm -rf ~/.cache/.bun/install/cache/pgserve@1.1.${v}@@@1
done
bun remove -g @automagik/genie pgserve
npm uninstall -g @automagik/genie pgserve
```

Then run the cache checks from [the detection post](check-if-canisterworm-affected-you.md) again. They must print nothing.

5. **[Rotate every credential](rotate-credentials-after-canisterworm.md) from a separate trusted machine.**
6. **Rebuild.** Restore an image or snapshot from before 2026-04-21, or provision a fresh one. Restore your data from backups, not from the infected machine.

The advisory of 2026-04-23 also points to [Aegis](https://github.com/automagik-si/aegis), a separate scanner and remediation tool. It is not part of Genie, and on 2026-12-23 its repository was archived.

For help, or a question about privacy, write to the contacts at the top of [the advisory](canisterworm-security-advisory.md). Em português: [o aviso completo](canisterworm-security-advisory.md).
