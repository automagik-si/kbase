---
title: "Write a post"
solves: "You solved something and want the next person to find it."
kind: how
asks:
  - "How do I contribute to the docs?"
  - "How do I write a post on kbase?"
  - "Can I edit a page?"
  - "Why did GitHub ask me to fork the repository?"
---
1. Open [Write a post](/write).
2. Say what you solved, in the title and in one sentence.
3. List the questions people would type. This is how your post gets found.
4. Write the answer first, then the steps with the exact commands.
5. Choose **Continue on GitHub** and commit the file.

GitHub decides what happens next. A maintainer's post goes live about a minute after the commit. For everyone else, GitHub makes a copy of the repository and opens a pull request, and a maintainer merges it.

To fix a post that is already here, choose **Improve it** under it.

## What makes a post useful

- One problem per post. Two problems are two posts.
- Commands you ran, copied exactly. Say what the reader should see after each one.
- What does not work yet, said plainly.
- No secrets, private addresses or customer names. kbase is public.

The file starts with these fields:

| Field | What goes in it |
|---|---|
| `title` | The task or the answer, up to 110 characters |
| `solves` | The problem, in one sentence |
| `kind` | `how` for steps, `fix` for an error, `why` for an explanation, `look` for a table to look things up in |
| `asks` | Questions a person would type |
| `checked` | Optional: when you checked it, and against what, like `"2026-12-23 against omni 2.4"` |
| `answers` | Optional: the number of the open question this answers |
