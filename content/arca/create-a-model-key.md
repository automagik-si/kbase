---
title: "Create an API key for the models in Arca"
solves: "You want a key to call the Alex models from your own tool."
kind: how
asks:
  - "How do I create an LLM API key in Arca?"
  - "Where is my API key? I cannot see it again"
  - "Limite de chaves ativas atingido"
  - "Como crio uma chave de API no Arca?"
---
Open **LLM Cloud**, then **Chaves API**, then **+ Nova chave LLM**.

1. Tick the models the key may use.
2. Optionally set **Limite mensal em USD**, the monthly limit. Empty means the default limit.
3. Choose **Criar chave LLM** (create).
4. Choose **Copiar chave** and save it in a password manager.

**The key is shown once.** It disappears when you close the box, change area or reload. If you lose it, [revoke it](revoke-a-model-key.md) and make another.

A key made on this page has no expiry date. It works until you revoke it.

Then [use it in your tool](use-your-model-key.md).

If it is refused:

| Message | What to do |
| --- | --- |
| **Sua conta não tem permissão para esta ação.** | Your account or organization access is not active. Ask whoever invited you. |
| **Limite de chaves ativas atingido.** | Usually 5 active keys. Revoke one. |
| **Informe um limite mensal em USD maior que zero** | Lower the limit or leave it empty. |
| **Escolha pelo menos um modelo.** | Tick a model. |
