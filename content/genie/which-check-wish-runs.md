---
title: "Which check /wish runs before it opens a pull request"
solves: "You want to know what command /wish will run on your repository, and why it blocked over a check or a hook."
kind: look
asks:
  - "How does /wish find my test command?"
  - "What is the Genie gate?"
  - "Does /wish run my git hooks?"
  - "Which check does /wish run if I have no hooks?"
  - "Como o /wish descobre o comando de teste?"
checked: "2026-12-23 against genie's code at 96a8abfff"
---
`/wish` looks only at the root of the repository, and takes the first of these it finds:

1. A `check` script in `package.json`
2. A `check` target in the `Makefile`
3. A `check` recipe in the `justfile`
4. A `check` task in the Taskfile
5. A `test` script in `package.json`, unless it is npm's "no test specified" placeholder
6. A `test` target in the `Makefile`

Scripts of workspace packages do not count. The lockfile decides between `bun`, `pnpm`, `yarn` and `npm`, and installs run frozen. To choose the command yourself, name it in your request.

Then it looks at your git hooks:

| Your repository | What runs | What else must be true |
|---|---|---|
| No hook system at all | One focused test command for the files the task names | Nothing |
| Hooks and a check | The check | An executable `pre-push` or `pre-commit` where git looks |
| Hooks and no check | The focused test command | The same |

A hook system means `.husky`, `.githooks`, lefthook, `.pre-commit-config.yaml`, simple-git-hooks, `core.hooksPath` or any hook in git's hooks folder that is not a `.sample`. If hooks are configured but not live in the worktree, the run ends `blocked`. `/wish` does not repair them and never skips them.

When only the focused test ran, your CI is what checks the rest. For the other stops, see [wish refused or blocked](wish-refused-or-blocked.md).
