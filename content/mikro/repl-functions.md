---
title: "Functions the model can call inside mikro"
solves: "I want to know what the model can do in its Python session at each tool level."
kind: look
asks:
  - "What does --tools standard add?"
  - "What is llm_query_batched?"
  - "What are pg_search and pg_slice?"
  - "Quais funções o mikro tem no REPL?"
checked: "2026-12-23 against mikro's code at 132ab94"
from: "https://docs.automagik.dev/mikro/cli/reference"
---
Choose the level with `--tools` or `tools-level` in `mikro.yaml`.

## core (default)

| Name | What it does |
|---|---|
| `context` | The loaded files |
| `llm_query(prompt)` | One model call |
| `llm_query_batched(prompts)` | Several calls at once |
| `rlm_query(prompt)` | A nested mikro run |
| `rlm_query_batched(prompts)` | Several nested runs |
| `SHOW_VARS()` | Lists the variables |
| `FINAL(answer)` | Ends with this answer |
| `FINAL_VAR(name)` | Ends with a variable's value |

Your functions from [`TOOLS.md`](add-your-own-python-tools.md) are added.

## standard adds

| Name | What it does |
|---|---|
| `describe_context()` | Overview of the files |
| `preview_context()` | A sample of the content |
| `search_context(query)` | Keyword search |
| `grep_context(pattern)` | Regular expression search |
| `chunk_context()` | Splits the context |
| `chunk_text(text)` | Splits any text |
| `map_query(items, template)` | One model call per item, using `{item}` |
| `reduce_query(results, prompt)` | Joins results, using `{results}` |
| `run_cli(cmd, *args)` | Runs a command on your machine |

With the Google provider it also adds `web_search()`, `fetch_url()` and `generate_image()`.

`full` is `standard` plus a note to the model about which Python packages are installed.

## Storage mode

For [large contexts](context-too-large.md): `pg_search(pattern)`, `pg_slice(start, end)`, `pg_sources()`, `pg_time(from_time, to_time)`, `pg_count()`, `pg_query(sql)`.
