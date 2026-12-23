# kbase

Docs you ask. kbase is Automagik's public knowledge base: no manual, no sidebar. People write down what they solved, one post per problem, and readers ask in their own words. Each answer shows the posts it came from. When nobody has written about something, the question goes public, and its answer is the next post.

**[docs.automagik.si](https://docs.automagik.si)**

## Write

Open [Write a post](https://docs.automagik.si/write), or add a file to `content/<topic>/`. [This post](content/kbase/write-a-post.md) explains the format. Maintainers commit straight to `dev`, and the post is live about a minute later. Everyone else opens a pull request.

## Run it

```sh
npm ci
npm run dev      # http://localhost:8080, reads your checkout
npm run check    # is every post valid?
npm test
```

Written answers need a model: put a key in a file named `LLM_API_KEY`, point `KBASE_SECRETS` at its folder, and set `LLM_BASE_URL` and `LLM_MODEL` for any OpenAI-compatible service. Without a key, asking shows the closest posts.

## How it works

One small Node service reads this repository. Git is the database: files are the posts, and the history says who wrote what and when. GitHub decides who may write, so the service holds no key to this repository. [docs/DESIGN.md](docs/DESIGN.md) has the reasons, and `deploy/arca/kbase.json` runs it on [Arca](https://github.com/automagik-si/arca).

The code and the posts are under [Apache-2.0](LICENSE). The Automagik name, logos and characters in `docs/brand` are not: see [the brand's rules](docs/brand/README.md).
