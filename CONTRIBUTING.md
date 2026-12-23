# Contributing

The most useful thing you can add is a post about something you just solved. Read [Write a post](content/kbase/write-a-post.md), then use the [composer](https://docs.automagik.si/write) or open a pull request with one file in `content/<topic>/`.

- Run `npm run check` before you open the pull request.
- Fixing someone's post is welcome. You are credited beside them, from the git history.
- Do you know the answer to an [open question](https://github.com/automagik-si/kbase/issues?q=is%3Aopen+label%3Aquestion)? Write the post, and put the question's number in `answers`.
- This repository is public. Leave out secrets, private addresses and customer names.

For the code, run `npm test`. Keep it small: plain Node, server-rendered pages that work without JavaScript, and no new dependency without a reason in the pull request.
