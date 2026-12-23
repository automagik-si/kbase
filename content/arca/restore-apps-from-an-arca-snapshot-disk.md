---
title: "Restore apps from an Arca snapshot disk"
solves: "You reinstalled a machine and have the disk with Arca snapshots."
kind: how
asks:
  - "How do I restore an Arca snapshot?"
  - "Arca has no restore button"
  - "Can I recover my services from the snapshot disk?"
  - "Como restauro um snapshot do Arca?"
checked: "2026-12-23 against arca's code at a30d3366"
---
Arca cannot restore for you yet. You do it with Incus.

1. Initialize Incus with the default bridge, `incusbr0`.
2. Create the snapshot project:

   ```sh
   incus project create arcak-snapshots -c features.networks=false -c features.profiles=true -c features.images=true -c features.storage.volumes=true
   ```

3. Plug in the disk and run `incus admin recover`. Give the pool its old name. For a whole disk that is its label `arca-snapshots-<name>`, shown by `lsblk -o NAME,LABEL`, with driver `btrfs`. For a folder, the driver is `dir`.
4. Copy each app back, then start it:

   ```sh
   incus copy <snapshot> <name> --project arcak-snapshots --target-project <project> --storage default
   incus config unset <name> boot.autostart --project <project>
   incus start <name> --project <project>
   ```

5. A data volume comes back with:

   ```sh
   incus storage volume copy <pool>/<snapshot> default/<name> --project arcak-snapshots --target-project <project>
   ```

Then add back any device the copy left out, listed in `user.arcasnapshot.dropped-devices`. Arca does not own the restored app until it is adopted again.
