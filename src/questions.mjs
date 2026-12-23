// Open questions are the repository's public issues with the label "question". Anyone with a GitHub account can ask;
// a post with `answers: <number>` answers it. Read without a credential, so rarely: GitHub allows 60 reads an hour.
export class Questions {
  constructor(repo, fetcher = fetch) { Object.assign(this, { repo, fetcher, open: [], etag: null, at: null }); }

  async update() {
    const response = await this.fetcher(`https://api.github.com/repos/${this.repo}/issues?labels=question&state=open&per_page=50`, {
      signal: AbortSignal.timeout(15_000),
      headers: { accept: 'application/vnd.github+json', 'user-agent': 'kbase', ...(this.etag ? { 'if-none-match': this.etag } : {}) } });
    if (response.status === 304) return;
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    this.open = (await response.json()).filter((issue) => !issue.pull_request).map((issue) => ({ number: issue.number,
      title: String(issue.title).slice(0, 200).toWellFormed(), url: `https://github.com/${this.repo}/issues/${issue.number}`, at: issue.created_at,
      comments: issue.comments, too: issue.reactions?.['+1'] || 0, person: { id: String(issue.user?.login || 'ghost').toLowerCase(), name: issue.user?.login || 'ghost', login: issue.user?.login || null } }));
    this.etag = response.headers.get('etag');
    this.at = Date.now();
  }
}
