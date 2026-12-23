---
title: "Send a Genie run's result to chat or CI"
solves: "Your team watches chat and CI, and you want the result of a run to show up there."
kind: how
asks:
  - "Can Genie post to Slack when a wish is done?"
  - "How do I start a CI workflow after a run?"
  - "Can Genie open a GitHub issue from a report?"
  - "Como avisar o time quando o Genie terminar?"
checked: "2026-12-23 against genie's code at 96a8abfff"
---
Ask your agent in the same session, and name the exact target. It uses the GitHub and chat connectors it already has. Every outward write, such as a message, an issue or a workflow dispatch, needs your go-ahead.

Where there is no connector, these are the shell forms. Replace the branch, the text and the file with yours:

```bash
curl -X POST "$SLACK_WEBHOOK_URL" -H 'Content-Type: application/json' \
  -d '{"text": "Genie: wish auth-refactor is ready for review"}'
gh issue create --title "Bug: auth token expiry" --body-file report.md
gh workflow run ci.yml --ref feat/my-feature
```

The last line works only for a workflow that has a `workflow_dispatch` trigger. A `/wish` pull request already starts the checks your repository runs on pull requests.
