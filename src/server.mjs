import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash, randomBytes } from 'node:crypto';
import http from 'node:http';
import { isIPv6 } from 'node:net';
import { dirname, extname, join, normalize } from 'node:path';
import { pipeline } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { Asker } from './ask.mjs';
import { config as settings } from './config.mjs';
import { load } from './content.mjs';
import { render } from './markdown.mjs';
import { Questions } from './questions.mjs';
import { Search } from './search.mjs';
import { Source } from './source.mjs';
import { Limit, Store } from './store.mjs';
import { Views } from './views.mjs';

const APP = join(dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
const SAFE = {
  'content-security-policy': "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', 'cross-origin-opener-policy': 'same-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=()',
};

// The first docs site also had files. Each old address goes to the file that replaces it here, or to the old page
// that showed it, which `was` then sends on to today's post.
const OLD_FILES = [
  [/^\/index(\.md)?$/, '/'],
  [/^\/docs\.zip$/, '/llms.txt'],
  [/^\/sitemap\.xml$/, '/sitemap.txt'],
  [/^\/favicon\.(ico|svg)$/, '/brand/favicon/favicon.$1'],
  [/^\/favicon\.png$/, '/brand/favicon/favicon-48.png'],
  [/^\/apple-touch-icon\.png$/, '/brand/favicon/apple-touch-icon.png'],
  [/^\/brand\/icon-512\.png$/, '/brand/favicon/icon-512.png'],
  [/^\/brand\/genie-logo\.png$/, '/genie.webp'],
  [/^\/brand\/((automagik|genie|omni)-lockup-three-colours-cream-header\.svg)$/, '/brand/logo/lockups/$1'],
  [/^\/brand\/arca-icon(-small)?-(ink|ivory)\.svg$/, '/arca'],
  [/^\/logo\/dark\.svg$/, '/brand/logo/lockups/automagik-lockup-three-colours-cream.svg'],
  [/^\/logo\/light\.svg$/, '/brand/logo/lockups/automagik-lockup-three-colours-ink.svg'],
  [/^\/fonts\/(fredoka-latin\.woff2|OFL-Fredoka\.txt)$/, '/brand/fonts/$1'],
  [/^\/genie\/videos\/genie-loop\.(mp4|jpg)$/, '/genie'],
  [/^\/genie\/videos\/quickstart-wish\.(mp4|jpg)$/, '/genie/quickstart'],
  [/^\/genie\/videos\/sop-(brainstorm|council|fix|review|wish|work)\.(mp4|jpg)$/, '/genie/skills/$1'],
  [/^\/captures\/genie\/(brainstorm|council|fix|review|wish|work)\.capture\.txt$/, '/genie/skills/$1'],
  [/^\/genie\/images\/skills\/[a-z-]+\.svg$/, '/genie/skills'],
  [/^\/genie-hero\/(face\.png|face-points\.json|lamp\.png)$/, '/genie'],
  [/^\/pet\/spritesheet\.webp$/, '/genie'],
  [/^\/fonts\/(geist|jetbrains-mono)-latin\.woff2$/, '/'],
];

export class Site {
  constructor(config, { asker = new Asker(config.llm), questions = new Questions(config.repo), store = new Store(config.data) } = {}) {
    Object.assign(this, { config, asker, questions, store, source: new Source(config), corpus: null, helped: store.helped(),
      perReader: new Limit(config.asksPerHour, 36e5), perNetwork: new Limit(config.asksPerHour * 5, 36e5), perDay: new Limit(config.asksPerHour * 10, 864e5), marks: new Limit(60, 36e5), previews: new Limit(1200, 36e5), faces: new Limit(300, 36e5), answers: new Map(), busy: 0 });
    this.stamp = createHash('sha256').update(readFileSync(join(APP, 'public/kbase.css'))).update(readFileSync(join(APP, 'public/kbase.js'))).digest('hex').slice(0, 10);
    this.views = new Views(this);
  }

  async refresh() {
    let offline = null;
    try { await this.source.update(); } catch (error) { offline = error; }
    const head = await this.source.head().catch(() => null);
    if (this.corpus && head && head === this.corpus.commit) { if (offline) throw offline; return; }
    let corpus = null;
    let root = this.source.root;
    try { corpus = await load(root); } catch (error) { offline ||= error; }
    if (!corpus?.posts.length) {
      if (this.corpus) throw offline || new Error('the new commit has no readable post; keeping the last one');
      corpus = await load(root = APP); // nothing to read yet: the posts that came with the image
      corpus.commit = 'built-in';
    }
    for (const problem of corpus.problems) console.error(`kbase: skipped ${problem}`);
    const old = this.search;
    this.search = new Search(corpus);
    Object.assign(this, { corpus, root });
    this.answers.clear();
    old?.close();
    console.log(`kbase: ${corpus.posts.length} posts at ${corpus.commit.slice(0, 12)}`);
    if (offline) throw offline;
  }

  near(post) { return this.search.search(`${post.title} ${post.asks[0]}`, { limit: 5 }).map((hit) => hit.post).filter((other) => other !== post).slice(0, 4); }

  hits(question, about = '') {
    const hits = this.search.search(question, { limit: 6 });
    const post = this.corpus.byId.get(about);
    if (!post) return hits;
    const here = { post, parts: this.search.parts.get(post.id) };
    return [here, ...hits.filter((hit) => hit.post !== post)].slice(0, 6);
  }

  handler() { return (request, response) => { this.route(request, response).catch((error) => this.failed(response, error)); }; }

  failed(response, error) {
    if (!error.status) console.error('kbase:', error);
    if (response.headersSent) return response.end();
    this.send(response, error.status || 500, 'text/plain; charset=utf-8', error.status ? error.message : 'Something broke here. Try again in a minute.');
  }

  send(response, status, type, body, headers = {}) {
    response.writeHead(status, { ...SAFE, 'content-type': type, 'cache-control': 'no-cache', ...headers });
    response.end(body);
  }

  html(response, body, status = 200) { this.send(response, status, 'text/html; charset=utf-8', body); }

  file(request, response, root, name, headers = {}) {
    const path = normalize(join(root, name));
    if (!path.startsWith(root + '/') || name.includes('\0') || name.split('/').some((part) => part.startsWith('.')) || !TYPES[extname(path)]) return false;
    const found = statSync(path, { throwIfNoEntry: false });
    if (!found?.isFile()) return false;
    const { size, mtimeMs } = found;
    const etag = `"${size.toString(36)}-${Math.floor(mtimeMs).toString(36)}"`;
    if (request.headers['if-none-match'] === etag) { response.writeHead(304, { etag }); response.end(); return true; }
    response.writeHead(200, { ...SAFE, 'content-type': TYPES[extname(path)], 'content-length': size, etag, 'cache-control': 'public, max-age=3600', ...headers });
    if (request.method === 'HEAD') response.end(); else pipeline(createReadStream(path), response, () => {}); // closes the file when the reader leaves early
    return true;
  }

  // The proxy in front (Cloudflare, then Arca's router) names the reader; without one it is the socket.
  who(request) {
    const address = String(request.headers['cf-connecting-ip'] || request.socket.remoteAddress || '').slice(0, 64);
    if (!isIPv6(address) || address.includes('.')) return address;
    const [head, tail = ''] = address.toLowerCase().split('::'); // a home or phone line holds a whole /64
    const start = head ? head.split(':') : [];
    const end = tail ? tail.split(':') : [];
    const all = address.includes('::') ? [...start, ...Array(8 - start.length - end.length).fill('0'), ...end] : start;
    return all.slice(0, 4).map((part) => part.replace(/^0+(?=.)/, '')).join(':');
  }

  async route(request, response) {
    const url = URL.parse(request.url, 'http://kbase');
    if (!url) throw Object.assign(new Error('That is not an address here.'), { status: 400 });
    const path = url.pathname;
    if (path === '/healthz') return this.send(response, this.corpus ? 200 : 503, 'application/json', JSON.stringify({ ok: Boolean(this.corpus), commit: this.corpus?.commit, posts: this.corpus?.posts.length, skipped: this.corpus?.problems.length, answers: this.asker.ready }));
    if (!this.corpus) return this.send(response, 503, 'text/plain; charset=utf-8', 'kbase is loading its posts. Try again in a few seconds.', { 'retry-after': '5' });
    if (request.method === 'POST') return this.post(request, response, path);
    if (!['GET', 'HEAD'].includes(request.method)) throw Object.assign(new Error('Only GET and POST work here.'), { status: 405 });
    if (path.startsWith('/brand/') && this.file(request, response, join(APP, 'docs/brand'), path.slice(7))) return;
    if (/^\/(kbase\.(css|js)|genie\.webp|fonts\/[a-zA-Z0-9.-]+)$/.test(path) && this.file(request, response, join(APP, 'public'), path.slice(1))) return;
    if (/^\/[a-z0-9-]+\/img\/[a-z0-9-]+\.(png|webp|jpg|gif)$/.test(path) && this.file(request, response, join(this.root, 'content'), path.slice(1))) return;
    if (path.startsWith('/avatar/')) return this.avatar(request, response, path.slice(8));
    if (/^\/(t\/)?mikro(\/|$)/.test(path)) return this.send(response, 302, TYPES['.txt'], '', { location: '/' }); // mikro is archived: its old addresses go to the start
    if (path === '/llms-full.txt') return this.send(response, 301, TYPES['.txt'], '', { location: '/llms.txt' }); // the first docs site had one
    const stood = OLD_FILES.find(([old]) => old.test(path));
    if (stood) return this.send(response, 302, TYPES['.txt'], '', { location: path.replace(...stood) });
    const raw = path.endsWith('.md') && this.corpus.moved.get(path.slice(1, -3)); // its Markdown addresses go to the new Markdown
    if (raw && !this.corpus.byId.has(path.slice(1, -3))) return this.send(response, 301, TYPES['.txt'], '', { location: `/${raw}.md` });

    const { corpus, views } = this;
    const text = (name, max) => (url.searchParams.get(name) || '').trim().slice(0, max);
    const page = Math.min(1000, Math.max(1, Number.parseInt(url.searchParams.get('page'), 10) || 1));
    if (path === '/') return this.html(response, views.feed({ page }));
    if (path === '/ask') {
      const q = text('q', 400);
      const about = text('about', 160);
      return this.html(response, views.answer({ q, about: corpus.byId.has(about) ? about : '', hits: q ? this.hits(q, about) : [], ready: this.asker.ready }));
    }
    if (path === '/questions') return this.html(response, views.questions());
    if (path === '/people') return this.html(response, views.people());
    if (path === '/write') return this.html(response, views.write({ title: text('title', 110), answers: /^\d{1,9}$/.test(text('answers', 9)) ? text('answers', 9) : '' }));
    if (path === '/api/search') {
      return this.send(response, 200, 'application/json', JSON.stringify(this.hits(text('q', 400)).map(({ post }) => ({ id: post.id, title: post.title, solves: post.solves, url: `${this.config.origin}/${post.id}`, markdown: `${this.config.origin}/${post.id}.md` }))));
    }
    if (path === '/llms.txt') return this.send(response, 200, TYPES['.txt'], this.llms());
    if (path === '/robots.txt') return this.send(response, 200, TYPES['.txt'], `User-agent: *\nDisallow: /ask\nDisallow: /api/\nSitemap: ${this.config.origin}/sitemap.txt\n`);
    if (path === '/sitemap.txt') return this.send(response, 200, TYPES['.txt'], ['/', ...corpus.posts.map((post) => `/${post.id}`)].map((at) => this.config.origin + at).join('\n') + '\n');
    const [, first, second] = path.split('/');
    if (first === 't') { const topic = corpus.topics.find((one) => one.id === second); if (topic) return this.html(response, views.feed({ topic, page })); }
    if (first === 'people') { const person = corpus.people.get(second); if (person) return this.html(response, views.person(person)); }
    const id = path.slice(1).replace(/\/$/, '');
    const post = corpus.byId.get(id.replace(/\.md$/, ''));
    if (post && id.endsWith('.md')) return this.send(response, 200, 'text/markdown; charset=utf-8', post.source, { 'access-control-allow-origin': '*' });
    if (post) return this.html(response, views.post(post));
    if (corpus.moved.has(id)) return this.send(response, 301, TYPES['.txt'], '', { location: `/${corpus.moved.get(id)}` });
    return this.html(response, views.lost(decode(path)), 404);
  }

  llms() {
    const { corpus, config } = this;
    return `# Automagik kbase\n\n> Posts by people who solved something with Automagik's products. Every link below is Markdown. Search: ${config.origin}/api/search?q=words\n\n` +
      corpus.topics.filter((topic) => topic.count).map((topic) => `## ${topic.name}\n\n${topic.line}\n\n` + corpus.posts.filter((post) => post.topic === topic.id)
        .map((post) => `- [${post.title}](${config.origin}/${post.id}.md): ${post.solves}`).join('\n')).join('\n\n') + '\n';
  }

  async post(request, response, path) {
    // A page of another site cannot send this: browsers name the origin on every POST.
    const from = request.headers.origin;
    if (request.headers['sec-fetch-site'] ? request.headers['sec-fetch-site'] !== 'same-origin' : from && URL.parse(from)?.host !== request.headers.host) throw Object.assign(new Error('Open this from kbase itself.'), { status: 403 });
    const body = await json(request, path === '/api/preview' ? 140_000 : 4000);
    if (path === '/api/preview' && !this.previews.take(this.who(request))) throw Object.assign(new Error('That is a lot of previews. Try again later.'), { status: 429 });
    if (path === '/api/preview') return this.send(response, 200, 'text/html; charset=utf-8', render(string(body.body, 128 * 1024), `${string(body.topic, 40) || 'x'}/x.md`));
    if (path === '/api/helped') {
      const post = this.corpus.byId.get(string(body.post, 160));
      if (!post) throw Object.assign(new Error('That post is gone.'), { status: 404 });
      if (!this.marks.take(this.who(request))) throw Object.assign(new Error('That is a lot of thanks. Try again later.'), { status: 429 });
      const known = /(?:^|; )kb=([\w-]{22})(?:;|$)/.exec(request.headers.cookie || '')?.[1];
      const token = known || randomBytes(16).toString('base64url');
      const n = this.store.help(post.id, token);
      this.helped.set(post.id, n);
      return this.send(response, 200, 'application/json', JSON.stringify({ n }), known ? {} : { 'set-cookie': `kb=${token}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${this.config.origin.startsWith('https:') ? '; Secure' : ''}` });
    }
    if (path === '/api/ask') return this.answer(request, response, body);
    throw Object.assign(new Error('Nothing here takes that.'), { status: 404 });
  }

  /** The answer as server-sent events: `text` while it is written, then `done` with the safe HTML and what it used. */
  async answer(request, response, body) {
    const question = string(body.q, 400).trim();
    const about = string(body.about, 160);
    if (!question) throw Object.assign(new Error('Ask something first.'), { status: 400 });
    if (!this.asker.ready) throw Object.assign(new Error('Answers are off right now. The posts below still work.'), { status: 503 });
    const { commit } = this.corpus;
    const key = `${commit}\n${about}\n${question.toLowerCase().replace(/\s+/g, ' ')}`;
    const kept = this.answers.get(key);
    if (!kept) {
      const who = this.who(request); // an IPv6 provider may hand one line many /64s: its /48 has a limit too
      if (!this.perReader.take(who) || (who.includes(':') && !this.perNetwork.take(who.split(':').slice(0, 3).join(':'))) || !this.perDay.take(who.includes(':') ? who.split(':').slice(0, 3).join(':') : who)) throw Object.assign(new Error('You asked a lot. The posts below still work, and you can ask again later.'), { status: 429 });
      if (this.busy >= 8) throw Object.assign(new Error('Many people are asking right now. Try again in a moment.'), { status: 503 });
      if (!this.store.spend(this.config.asksPerDay)) throw Object.assign(new Error('Today\u2019s answers are used up. The posts below still work.'), { status: 503 });
    }
    response.writeHead(200, { ...SAFE, 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store', 'x-accel-buffering': 'no' });
    const event = (name, data) => response.write(`event: ${name}\ndata: ${JSON.stringify(data)}\n\n`);
    if (kept) { event('done', kept); return response.end(); }
    const stop = new AbortController();
    response.on('close', () => stop.abort());
    this.busy++;
    try {
      const { words, sure } = await this.asker.words(question, stop.signal, !this.hits(question, about).length);
      const hits = this.hits(words, about);
      let text = '';
      let sent = 0;
      const end = {};
      for await (const part of hits.length ? this.asker.answer(question, hits, stop.signal, end) : []) {
        text += part;
        if (text.length > 24_000) break;
        if (!'NOBODY_KNOWS'.startsWith(text.trim().slice(0, 12))) { event('text', text.slice(sent)); sent = text.length; }
      }
      if (hits.length && !text.trim()) throw new Error('the model said nothing');
      const known = hits.length > 0 && !text.includes('NOBODY_KNOWS');
      const used = new Set();
      const html = known ? render(text, 'x/x.md', { ids: false, cite: hits.map((hit) => hit.post.id), used }) + (end.cut ? '<p>This answer was cut short. The posts have the rest.</p>' : '') : '';
      const done = { known, html, used: [...used].map((n) => ({ n, id: hits[n - 1].post.id, title: hits[n - 1].post.title })) };
      if (sure && !end.cut && this.corpus.commit === commit && this.answers.size < 500) this.answers.set(key, done);
      event('done', done);
    } catch (error) {
      if (!stop.signal.aborted) { console.error('kbase: answer failed:', error.message); event('failed', { why: 'The answer broke off. The posts below still work.' }); }
    } finally { this.busy--; response.end(); }
  }

  /** A writer's GitHub picture, kept here so a reader's browser never calls GitHub. Only for people in the history. */
  async avatar(request, response, login) {
    const known = /^[A-Za-z0-9-]{1,39}$/.test(login) && [...this.corpus.people.values()].some((person) => person.login === login);
    const file = join(this.config.data, 'faces', `${login}.png`);
    if (known && !existsSync(file) && this.faces.take('all')) {
      try {
        const got = await fetch(`https://github.com/${login}.png?size=96`, { signal: AbortSignal.timeout(8000) });
        const bytes = Buffer.from(await got.arrayBuffer());
        const image = bytes.subarray(1, 4).toString() === 'PNG' || bytes.readUInt16BE(0) === 0xffd8;
        if (got.ok && image && bytes.length < 300_000) { await mkdir(dirname(file), { recursive: true }); await writeFile(file, bytes); }
      } catch { /* shown as the mark below */ }
    }
    if (known && existsSync(file)) {
      const bytes = await readFile(file);
      return this.send(response, 200, bytes[0] === 0xff ? 'image/jpeg' : 'image/png', bytes, { 'cache-control': 'public, max-age=86400' });
    }
    if (!this.file(request, response, join(APP, 'docs/brand'), 'logo/svg/triskle-three-colours-32.svg')) this.send(response, 404, 'text/plain', '');
  }
}

const string = (value, max) => (typeof value === 'string' ? value.slice(0, max) : '');
const decode = (path) => { try { return decodeURIComponent(path); } catch { return ''; } };

async function json(request, max) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > max) throw Object.assign(new Error('That is too long.'), { status: 413 });
    chunks.push(chunk);
  }
  try {
    const value = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (value && typeof value === 'object') return value;
  } catch { /* the answer below */ }
  throw Object.assign(new Error('That is not JSON.'), { status: 400 });
}

export async function start(config = settings, parts) {
  const site = new Site(config, parts);
  const server = http.createServer({ requestTimeout: 30_000 }, site.handler());
  await new Promise((resolve) => server.listen(config.port, resolve));
  const timers = [];
  const loop = async (work, every, name, retry = every) => {
    let next = every;
    try { await work(); } catch (error) { console.error(`kbase: ${name}:`, error.message.split('\n')[0]); next = Math.min(every, retry); }
    if (every && !site.closed) timers[name] = setTimeout(() => loop(work, every, name, retry), next);
  };
  await loop(() => site.refresh(), config.every, 'posts', 15_000);
  if (config.every) loop(() => site.questions.update(), 5 * 60_000, 'questions');
  const close = async () => { site.closed = true; for (const name of ['posts', 'questions']) clearTimeout(timers[name]); server.closeAllConnections(); await new Promise((resolve) => server.close(resolve)); site.search?.close(); site.store.close(); };
  return { site, server, close, port: server.address().port };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const local = settings.local ? { ...settings, data: process.env.KBASE_DATA || '.data', origin: process.env.KBASE_ORIGIN || `http://localhost:${settings.port}` } : settings;
  const running = await start(local);
  console.log(`kbase: listening on ${running.port}; answers ${running.site.asker.ready ? 'on' : 'off (no LLM_API_KEY)'}`);
  for (const signal of ['SIGTERM', 'SIGINT']) process.once(signal, () => running.close().then(() => process.exit(0)));
}
