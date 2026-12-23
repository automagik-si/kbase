---
title: "Revoke a model API key in Arca"
solves: "A key leaked, you lost it or you no longer use it."
kind: how
asks:
  - "How do I delete an API key in Arca?"
  - "I lost my LLM key"
  - "Why does my key show Revogada?"
  - "Como revogo uma chave de API?"
---
Open **LLM Cloud**, then **Chaves API**. On the key's line, choose **Revogar**, then **Confirmar revogação**.

The key changes to **Revogada** and stops working. You cannot turn it back on. To replace it, [create a new key](create-a-model-key.md) and update the tool that used the old one.

A key can also show **Revogada** when you did not revoke it. Keys made by signing in from the command line last 7 days, and making a new one of that kind in the same organization revokes the one before. Create a new key to continue.
