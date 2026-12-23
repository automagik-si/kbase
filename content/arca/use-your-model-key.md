---
title: "Use your Arca model key in a tool"
solves: "You have the key and want your program to call the models."
kind: how
asks:
  - "What base URL do I use with my Arca key?"
  - "How do I test my LLM key with curl?"
  - "Limite mensal de orçamento LLM atingido"
  - "Como uso a chave do Arca na minha ferramenta?"
---
Point your tool at an OpenAI-compatible endpoint with the base URL and key that Arca shows you. Test the key first:

```sh
curl 'https://llm.automagik.si/v1/models' -H "Authorization: Bearer $OPENAI_API_KEY"
```

Set `OPENAI_API_KEY` to your key. You should get the list of models the key may use. Use the address shown in the box after you create a key: yours may differ. **Copiar instruções** copies a ready test command.

In tools that read OpenAI settings:

```sh
export OPENAI_BASE_URL='https://llm.automagik.si/v1'
export OPENAI_API_KEY='your-key'
```

Pick a model name from that list, such as `alex-code`. Keep the key out of code and chat messages. A pasted key can stay in your shell history.

**Check your use** in **LLM Cloud**, **Visão geral** (overview), for 24 hours to 30 days. **Análises** filters by key and model and exports CSV.

**Limite mensal de orçamento LLM atingido:** the monthly limit is spent. You cannot edit a key's limit on this page. Make a key with a higher limit, or wait for next month.

Call contents are not stored unless you turn on **Logs (opt-in)**.
