---
title: "My machine is slow: check memory, disk and processes"
solves: "Your Linux machine crawls and you want to know why before restarting it."
kind: fix
asks:
  - "Why is my machine so slow?"
  - "No space left on device"
  - "My server is out of memory"
  - "Minha máquina está lenta"
---
Get in with SSH and run these. They only read.

```sh
free -h
swapon --show
df -h / /data /tmp
findmnt /tmp
du -sh /tmp 2>/dev/null
ps aux --sort=-rss | head -n 11
```

How to read them:

- **Memory:** look at `available` in the `Mem:` line. A low `free` alone is normal, because Linux uses spare memory as cache. A small `available` means you are short of memory.
- **Swap:** `USED` close to `SIZE` also means memory is short. No output means no swap.
- **Disk:** `Use%` near 100% is a full disk. An error about `/data` only means you have no such folder.
- **/tmp:** if `findmnt` shows `tmpfs`, files there use RAM.
- **Processes:** `RSS` is memory in KiB, largest first.

Before you end a process or delete a file, check that it is yours and you do not need it. If you send this output to someone, remove passwords and keys that show in command lines.

The bars in Arca show reserved resources, not use. If nothing here explains it, save your work and [restart the machine](restart-your-arca-machine.md).
