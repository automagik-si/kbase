# Why kbase is built this way

**A post, not a page.** A manual asks the reader to know where to look. Here the unit is one solved problem with the questions it answers, so it can be found by asking. The home page is a question box and a feed of what people solved.

**Git is the database.** Posts are Markdown files. Authors, dates and revisions come from the history, so nobody types them in and nobody can claim a post they did not write. The service keeps only a cache and two counters.

**GitHub decides who writes.** The composer opens GitHub's own editor with the file filled in. A maintainer commits; everyone else gets a fork and a pull request. The service has no write path and holds no GitHub credential.

**An answer names its posts.** The model sees only the best matching sections and must cite them. When they do not answer the question, it says nobody knows, and the reader can ask in public. The issue is the open question; a post with `answers: <number>` is its answer, and whoever merges it closes the issue.

**Posts are data.** No raw HTML, MDX, scripts or remote images are rendered, and the page's policy allows only its own files. The model is told to ignore instructions in posts; it has no tools, so the worst a hostile post can do is a bad sentence with a link to itself.

**It works with parts missing.** No model key: the closest posts. GitHub out of reach: the last checkout. No JavaScript: every page still reads, and asking still searches.

**What readers leave.** "This helped me" stores a salted hash of a random cookie. Questions are sent to the model and kept in memory until the next change to the posts. They are not written to disk.

## Next

Comments and a signed-in identity on the site, so people can thank, follow and answer without leaving it. Both need a GitHub App.
