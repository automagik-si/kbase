// The pages, as strings. Everything that comes from a file, a person or a model goes through esc() or render().
import { KINDS } from './content.mjs';
import { preview, render } from './markdown.mjs';

export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const B = '/brand/logo/lockups/automagik-lockup-three-colours';
const lockup = `<img class="on-light" src="${B}-ink-header.svg" width="1632" height="264" alt="Automagik"><img class="on-dark" src="${B}-cream-header.svg" width="1632" height="264" alt="">`;

export function ago(at, now = Date.now()) {
  if (!at) return 'not committed yet';
  const days = Math.floor((now - Date.parse(at)) / 864e5);
  if (days < 1) return 'today';
  if (days < 30) return `${plural(days, 'day')} ago`;
  return days < 365 ? `${plural(Math.floor(days / 30), 'month')} ago` : `${plural(Math.floor(days / 365), 'year')} ago`;
}
const time = (at) => `<time${at ? ` datetime="${esc(at)}" title="${esc(at.slice(0, 10))}"` : ''}>${ago(at)}</time>`;

const face = (person) => (person.login
  ? `<img class="face" src="/avatar/${esc(person.login)}" width="40" height="40" alt="" loading="lazy">`
  : `<span class="face" aria-hidden="true">${esc(person.name.split(/\s+/).map((word) => word[0]).slice(0, 2).join('').toUpperCase())}</span>`);
const faces = (people) => people.length === 0 ? '' : `<span class="kb-faces">${people.slice(0, 3).map(face).join('')}</span>`;
const names = (people) => people.slice(0, 2).map((person) => `<a href="/people/${esc(person.id)}">${esc(person.name)}</a>`).join(' and ') +
  (people.length > 2 ? ` and ${plural(people.length - 2, 'other')}` : '');

export class Views {
  constructor(site) { this.site = site; } // { config, corpus, helped, questions, stamp }

  github(kind, path) { return `https://github.com/${this.site.config.repo}/${kind}/${this.site.config.branch}/content/${path}`; }
  topic(id) { return this.site.corpus.topics.find((topic) => topic.id === id); }

  layout({ title, description, body, here = '', path = '/', main = 'page', robots = '' }) {
    const { config, stamp } = this.site;
    const nav = [['/', 'Feed'], ['/questions', 'Open questions'], ['/people', 'People']];
    return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">${robots ? `<meta name="robots" content="${robots}">` : `<link rel="canonical" href="${esc(config.origin + path)}">`}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<link rel="icon" href="/brand/favicon/favicon.svg" type="image/svg+xml"><link rel="icon" href="/brand/favicon/favicon.ico" sizes="any">
<link rel="stylesheet" href="/brand/tokens/tokens.css"><link rel="stylesheet" href="/brand/components/bundle.css"><link rel="stylesheet" href="/kbase.css?${stamp}">
<script src="/kbase.js?${stamp}" type="module"></script></head>
<body><a class="skip" href="#main">Skip to the page</a>
<header class="top"><div class="wrap top-inner"><a class="brand" href="/" aria-label="Automagik kbase, home">${lockup}</a>
<nav class="main-nav" aria-label="kbase"><ul class="menus">${nav.map(([href, label]) => `<li><a class="menu-button" href="${href}"${here === href ? ' data-here aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul></nav>
<a class="button primary small top-cta" href="/write">Write a post</a></div></header>
<main id="main" class="${main}">${body}</main>
<footer class="site-footer"><div class="wrap kb-foot"><p><a href="/write">Write a post</a>. Every post is a file in <a href="https://github.com/${esc(config.repo)}">${esc(config.repo)}</a>. Authors and dates come from git.</p>
<p>Helpers and agents can read <a href="/llms.txt">llms.txt</a>, or add <code>.md</code> to any post.</p></div></footer></body></html>`;
  }

  ask({ value = '', about = '', big = false, label = 'Ask anything about Automagik' } = {}) {
    return `<form class="ask${big ? ' ask-big' : ''}" action="/ask" method="get" role="search">${about ? `<input type="hidden" name="about" value="${esc(about)}">` : ''}
<label class="sr" for="${big ? 'q' : 'q2'}">${esc(label)}</label><input id="${big ? 'q' : 'q2'}" name="q" value="${esc(value)}" placeholder="${esc(label)}" maxlength="400" autocomplete="off" required${big ? ' autofocus' : ''}>
<button class="button primary" type="submit">Ask</button></form>`;
  }

  card(post) {
    const { text, more } = preview(post.body);
    const topic = this.topic(post.topic);
    return `<article class="post" data-topic="${esc(post.topic)}"><header class="by">${faces(post.people)}<p>${post.people.length ? names(post.people) : 'Someone'}<span>${time(post.at)} · <a href="/t/${esc(topic.id)}">${esc(topic.name)}</a>${post.from ? ' · distilled from the earlier docs' : ''}</span></p>
<span class="kind">${KINDS[post.kind]}</span></header>
<h2><a href="/${esc(post.id)}">${esc(post.title)}</a></h2><p class="solves">${esc(post.solves)}</p>
<div class="prose">${render(text, post.path, { ids: false })}</div>${more ? `<p class="rest"><a href="/${esc(post.id)}">Read the whole post</a></p>` : ''}${this.actions(post)}</article>`;
  }

  actions(post) {
    const n = this.site.helped.get(post.id) || 0;
    return `<footer class="acts"><button type="button" data-help="${esc(post.id)}" aria-pressed="false">This helped me<b>${n || ''}</b></button>
<button type="button" data-copy="/${esc(post.id)}.md">Copy as Markdown</button><a href="${esc(this.github('edit', post.path))}">Improve it</a></footer>`;
  }

  chips(current = '') {
    return `<nav class="kb-chips" aria-label="Topics"><a href="/"${current ? '' : ' aria-current="page"'}>Everything</a>${this.site.corpus.topics.filter((topic) => topic.count)
      .map((topic) => `<a href="/t/${esc(topic.id)}"${current === topic.id ? ' aria-current="page"' : ''}>${esc(topic.name)}</a>`).join('')}</nav>`;
  }

  aside() {
    const { corpus, questions } = this.site;
    const open = questions.open.slice(0, 5);
    const people = [...corpus.people.values()].sort((a, b) => b.posts.length - a.posts.length).slice(0, 6);
    return `<aside><section><h2>Nobody has answered these yet</h2>${open.length ? `<ul class="kb-open">${open.map((q) => this.question(q)).join('')}</ul>`
      : '<p>No open questions. Ask something nobody has written about, and it lands here.</p>'}</section>
<section><h2>Who writes here</h2><ul class="folk">${people.map((person) => `<li><a href="/people/${esc(person.id)}">${face(person)}<span>${esc(person.name)}<small>${plural(person.posts.length, 'post')}</small></span></a></li>`).join('')}</ul></section></aside>`;
  }

  question(q) { return `<li><a href="${esc(q.url)}">${esc(q.title)}</a><small>${esc(q.person.name)}, ${time(q.at)}${q.too ? ` · ${q.too} also need this` : ''}</small></li>`; }

  feed({ topic = null, page = 1 } = {}) {
    const { corpus } = this.site;
    const all = topic ? corpus.posts.filter((post) => post.topic === topic.id) : corpus.posts;
    const size = 12;
    const posts = all.slice((page - 1) * size, page * size);
    const base = topic ? `/t/${topic.id}` : '/';
    const tries = corpus.posts.filter((post) => post.kind !== 'look').slice(0, 40).filter((_, index) => index % 9 === 0).slice(0, 4).map((post) => post.asks[0]);
    const hero = topic || page > 1 ? `<section class="hero-small"><div class="wrap"><h1>${esc(topic?.name || 'Feed')}</h1><p class="intro">${esc(topic?.line || 'What people solved, newest first.')}</p>${this.ask({ big: true, label: `Ask about ${topic?.name || 'Automagik'}` })}</div></section>`
      : `<section class="hero-ask"><div class="wrap"><div class="hero-words"><h1>Just ask.</h1><p class="intro">There is no manual here. People write down what they solved, and you ask. If nobody knows yet, your question is the next post.</p>
${this.ask({ big: true })}${tries.length ? `<ul class="tries">${tries.map((ask) => `<li><a href="/ask?q=${encodeURIComponent(ask)}">${esc(ask)}</a></li>`).join('')}</ul>` : ''}</div>
<img class="genie" src="/genie.webp" width="520" height="520" alt=""></div></section>`;
    const pages = Math.ceil(all.length / size);
    return this.layout({ title: topic ? `${topic.name} · Automagik kbase` : 'Automagik kbase: just ask', here: topic ? '' : '/', path: base, main: 'home',
      description: topic?.line || 'Ask anything about Automagik, Genie, Omni and Arca. Answers come from posts by the people who solved it.',
      body: `${hero}<div class="wrap cols"><div class="stream">${this.chips(topic?.id)}${posts.map((post) => this.card(post)).join('') || '<p class="empty">Nothing here yet. Be the first to <a href="/write">write a post</a>.</p>'}
${pages > 1 ? `<nav class="older" aria-label="Pages">${page > 1 ? `<a class="button secondary small" href="${base}?page=${page - 1}">Newer</a>` : ''}${page < pages ? `<a class="button secondary small" href="${base}?page=${page + 1}">Older posts</a>` : ''}</nav>` : ''}</div>${this.aside()}</div>` });
  }

  post(post) {
    const { config } = this.site;
    const near = this.site.near(post);
    return this.layout({ title: `${post.title} · Automagik kbase`, description: post.solves, path: `/${post.id}`, body: `<div class="wrap read"><article>
<nav class="crumbs" aria-label="Where you are"><ol><li><a href="/">Feed</a></li><li><a href="/t/${esc(post.topic)}">${esc(this.topic(post.topic).name)}</a></li></ol></nav>
<h1>${esc(post.title)}</h1><p class="intro">${esc(post.solves)}</p>
<header class="by">${faces(post.people)}<p>${post.people.length ? names(post.people) : 'Someone'}<span>${time(post.at)}${post.revisions.length > 1 ? ` · ${plural(post.revisions.length, 'revision')}` : ''}</span></p><span class="kind">${KINDS[post.kind]}</span></header>
<p class="trust">${post.checked ? `Last checked ${esc(post.checked)}.` : 'Nobody has checked this against the current version yet.'}${post.from ? ` Distilled from <a href="${esc(post.from)}">the earlier docs</a>.` : ''}</p>
<div class="prose">${render(post.body, post.path)}</div>${this.actions(post)}
<section class="kb-more"><h2>Still stuck?</h2>${this.ask({ about: post.id, label: 'Ask about this post' })}</section>
${near.length ? `<section class="near"><h2>Close to this</h2><ul>${near.map((other) => `<li><a href="/${esc(other.id)}">${esc(other.title)}</a><small>${esc(other.solves)}</small></li>`).join('')}</ul></section>` : ''}
${post.revisions.length ? `<details class="past"><summary>How this post changed</summary><ol>${post.revisions.slice(0, 20).map((revision) => `<li><a href="https://github.com/${esc(config.repo)}/commit/${esc(revision.sha)}">${esc(revision.subject)}</a><small>${esc(revision.person.name)}, ${time(revision.at)}</small></li>`).join('')}</ol></details>` : ''}</article></div>` });
  }

  /** The question page. The script asks for the answer; without it, the posts below already help. */
  answer({ q, about, hits, ready }) {
    const issue = `https://github.com/${this.site.config.repo}/issues/new?${new URLSearchParams({ template: 'question.yml', title: q })}`;
    return this.layout({ title: `${q || 'Ask'} · Automagik kbase`, description: 'An answer from kbase posts.', robots: 'noindex', main: 'asking', body: `<div class="wrap read">
<h1 class="asked">${esc(q || 'Ask anything')}</h1>${q ? `<section class="reply" ${ready ? `data-ask="${esc(q)}" data-about="${esc(about)}"` : ''} aria-live="polite"><img src="/brand/genie/genie-avatar-256.webp" width="56" height="56" alt=""><div class="prose"><p>${
      ready ? 'Reading the posts…' : hits.length ? 'These posts are the closest to your question.' : 'Nobody has written about this yet.'}</p></div></section>
<section class="unknown"${ready || hits.length ? ' hidden' : ''}><h2>Be the reason it gets written</h2><p>Post your question in public. When someone answers, the answer becomes a post here.</p><a class="button primary" href="${esc(issue)}">Ask the people</a></section>
${hits.length ? `<section class="near"><h2>Posts about this</h2><ol class="sources">${hits.map(({ post }) => `<li><a href="/${esc(post.id)}">${esc(post.title)}</a><small>${esc(post.solves)}</small><span class="by">${faces(post.people)}${post.people.length ? names(post.people) : ''}</span></li>`).join('')}</ol>
<p class="missed">Not what you meant? <a href="${esc(issue)}">Ask the people</a></p></section>` : ''}` : ''}
<section class="kb-more"><h2>${q ? 'Ask something else' : 'What do you want to know?'}</h2>${this.ask({ about, label: 'Ask anything about Automagik' })}</section></div>` });
  }

  questions() {
    const { questions, config } = this.site;
    return this.layout({ title: 'Open questions · Automagik kbase', description: 'What people asked and nobody has answered yet.', here: '/questions', path: '/questions',
      body: `<div class="wrap read"><h1>Open questions</h1><p class="intro">People asked these and no post answers them yet. Know one? Write it down once, and everyone after gets it.</p>
${questions.open.length ? `<ul class="kb-open kb-open-long">${questions.open.map((q) => `${this.question(q).replace('</li>', '')}<a class="button secondary small" href="/write?answers=${q.number}&title=${encodeURIComponent(q.title)}">Answer with a post</a></li>`).join('')}</ul>`
      : `<p class="empty">${questions.at ? 'Everything asked so far has an answer.' : 'The questions could not be loaded from GitHub just now.'}</p>`}
<p><a class="button primary" href="https://github.com/${esc(config.repo)}/issues/new?template=question.yml">Ask the people</a></p></div>` });
  }

  people() {
    const people = [...this.site.corpus.people.values()].sort((a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name));
    return this.layout({ title: 'People · Automagik kbase', description: 'The people who write kbase.', here: '/people', path: '/people', body: `<div class="wrap read"><h1>People</h1>
<p class="intro">Everyone who wrote or improved a post, read from the git history.</p><ul class="folk folk-long">${people.map((person) => `<li><a href="/people/${esc(person.id)}">${face(person)}<span>${esc(person.name)}<small>${plural(person.posts.length, 'post')}</small></span></a></li>`).join('')}</ul></div>` });
  }

  person(person) {
    return this.layout({ title: `${person.name} · Automagik kbase`, description: `Posts by ${person.name}.`, path: `/people/${person.id}`, main: 'home', body: `<div class="wrap read who">
<header>${face(person)}<div><h1>${esc(person.name)}</h1><p>${plural(person.posts.length, 'post')}${person.login ? ` · <a href="https://github.com/${esc(person.login)}">GitHub</a>` : ''}</p></div></header>
<div class="stream">${person.posts.slice().sort((a, b) => (b.at || '').localeCompare(a.at || '')).slice(0, 30).map((post) => this.card(post)).join('')}</div></div>` });
  }

  write({ title = '', answers = '' }) {
    const { corpus, config } = this.site;
    return this.layout({ title: 'Write a post · Automagik kbase', description: 'Write down what you solved.', robots: 'noindex', path: '/write', body: `<div class="wrap write"><h1>What did you solve?</h1>
<p class="intro">One problem, one post. GitHub saves it: maintainers publish at once, everyone else opens a pull request.</p>
<form id="write" data-repo="${esc(config.repo)}" data-branch="${esc(config.branch)}" data-answers="${esc(answers)}">
<div class="fields"><label>Title<input id="w-title" maxlength="110" required value="${esc(title)}" placeholder="Reconnect WhatsApp when the QR code expires"></label>
<label>The problem, in one sentence<input id="w-solves" maxlength="220" required placeholder="The number shows as offline and messages stop arriving."></label>
<div class="kb-pair"><label>Topic<select id="w-topic">${corpus.topics.map((topic) => `<option value="${esc(topic.id)}">${esc(topic.name)}</option>`).join('')}</select></label>
<label>What kind<select id="w-kind">${Object.entries(KINDS).map(([id, label]) => `<option value="${id}">${label}</option>`).join('')}</select></label></div>
<label>Questions this answers, one per line<textarea id="w-asks" rows="3" required placeholder="Why did my WhatsApp disconnect?"></textarea></label>
<label>The post, in Markdown<textarea id="w-body" rows="14" required placeholder="Say what to do first. Then the steps, with the exact commands."></textarea></label>
<p class="error" id="w-error" role="alert"></p><div class="go"><button class="button primary" type="submit">Continue on GitHub</button><button class="button secondary" type="button" id="w-copy">Copy the file</button></div></div>
<section class="seen" aria-label="Preview"><div class="prose" id="w-preview"><p>Your post appears here as you write.</p></div></section></form></div>` });
  }

  lost(path) {
    return this.layout({ title: 'Not here · Automagik kbase', description: 'This address has no post.', robots: 'noindex', body: `<div class="wrap read"><h1>There is no post here</h1><p class="intro">The address may be old. Ask for what you were looking for.</p>${this.ask({ big: true, value: path.split('/').filter(Boolean).join(' ').replace(/[^\p{L}\p{N} ]+/gu, ' ').slice(0, 80) })}</div>` });
  }
}
