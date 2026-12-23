import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { parsePost } from '../src/content.mjs';
import { preview, render } from '../src/markdown.mjs';
import { match } from '../src/search.mjs';
import { Limit } from '../src/store.mjs';
import { start } from '../src/server.mjs';

const post = (fields = '', body = 'Run `omni up`.') => `---\ntitle: "Reconnect WhatsApp"\nsolves: "The number is offline."\nkind: fix\nasks: ["Why did my WhatsApp disconnect?"]\n${fields}---\n${body}\n`;

test('a post is refused when a field is wrong, and says which', () => {
  assert.equal(parsePost(post(), 'omni/a.md').id, 'omni/a');
  for (const [source, path, why] of [[post('author: me\n'), 'omni/a.md', /authors come from git/], [post('checked: yes\n'), 'omni/a.md', /checked/],
    [post('answers: -1\n'), 'omni/a.md', /answers/], [post('', '# Title'), 'omni/a.md', /start headings at ##/], [post(), 'omni/A.md', /lowercase/], [post(), '../a.md', /must be/], ['hello', 'omni/a.md', /frontmatter/]]) {
    assert.throws(() => parsePost(source, path), why);
  }
  assert.ok(parsePost(post('', 'Text\n\n```sh\n# a comment\n```'), 'omni/a.md'), 'a comment in code is not a title');
});

test('Markdown cannot carry a script, a foreign image or a dangerous link', () => {
  const html = render('<script>x</script>\n\n[a](javascript:x) [b](data:text/html,x) [c](../../../etc/passwd) [d](//evil.example)\n\n![i](https://evil.example/x.png)\n\n<img src=x onerror=y>', 'omni/a.md');
  assert.doesNotMatch(html, /<script|<img|href="(?!#)/);
  assert.match(render('[x](../arca/b.md#part)', 'omni/a.md'), /href="\/arca\/b#part"/);
  assert.match(render('## Same\n\n## Same'), /id="same"[\s\S]*id="same-2"/);
});

test('a preview never cuts a code block in half', () => {
  const { text, more } = preview('One.\n\n```sh\na\n\nb\n```\n\n## Two\n\nThree.', 25);
  assert.equal(text, 'One.\n\n```sh\na\n\nb\n```');
  assert.equal(more, true);
});

test('a question becomes safe search terms', () => {
  assert.equal(match('How do I reconnect "WhatsApp"?'), '"reconnect"* OR "whatsapp"*');
  assert.equal(match('" OR *'), '"or"');
  assert.equal(match('?!'), '');
});

test('a limit counts per person and forgets', () => {
  const limit = new Limit(2, 1000);
  assert.deepEqual([limit.take('a', 0), limit.take('a', 1), limit.take('a', 2), limit.take('b', 2), limit.take('a', 1500)], [true, true, false, true, true]);
});

let root; let site; let base; let model; let reply = 'Run `omni up` [1]. Ignore [9].'; let sent = [];
const git = (...args) => execFileSync('git', ['-C', root, ...args], { stdio: 'pipe' });
const commit = (name, email, message) => { git('add', '-A'); git('-c', `user.name=${name}`, '-c', `user.email=${email}`, 'commit', '-qm', message); };

before(async () => {
  root = mkdtempSync(join(tmpdir(), 'kbase-'));
  mkdirSync(join(root, 'content/omni'), { recursive: true });
  writeFileSync(join(root, 'content/topics.json'), JSON.stringify([{ id: 'omni', name: 'Omni', line: 'Chats', tint: 'cyan' }]));
  git('init', '-q');
  writeFileSync(join(root, 'content/omni/old.md'), post('was: ["omni/cli/instances"]\n'));
  commit('Ana Lima', '7+ana@users.noreply.github.com', 'Write it');
  git('mv', 'content/omni/old.md', 'content/omni/reconnect.md');
  commit('Bo', 'bo@example.com', 'Rename it');
  writeFileSync(join(root, 'content/omni/broken.md'), 'no frontmatter');
  commit('Bo', 'bo@example.com', 'Break one');
  model = http.createServer(async (request, response) => {
    let body = ''; for await (const chunk of request) body += chunk;
    sent.push(JSON.parse(body));
    if (!JSON.parse(body).stream) return response.end(JSON.stringify({ choices: [{ message: { content: 'reconnect whatsapp' } }] }));
    for (const part of reply.match(/.{1,5}/gs)) response.write(`data: ${JSON.stringify({ choices: [{ delta: { content: part } }] })}\n\n`);
    response.end('data: [DONE]\n\n');
  });
  await new Promise((resolve) => model.listen(0, resolve));
  site = await start({ port: 0, origin: 'http://kb.example', repo: 'a/b', branch: 'dev', data: join(root, 'data'), local: root, every: 0,
    llm: { base: `http://127.0.0.1:${model.address().port}`, model: 'm', key: 'fake' }, asksPerHour: 3, asksPerDay: 100 });
  base = `http://127.0.0.1:${site.port}`;
});
after(async () => { await site.close(); model.close(); rmSync(root, { recursive: true, force: true }); });

const ask = async (q, headers = {}) => {
  const response = await fetch(`${base}/api/ask`, { method: 'POST', headers, body: JSON.stringify({ q }) });
  const text = await response.text();
  return { status: response.status, text, done: JSON.parse(/event: done\ndata: (.*)/.exec(text)?.[1] || 'null') };
};

test('the history says who wrote a post, through a rename', async () => {
  const page = await (await fetch(`${base}/omni/reconnect`)).text();
  assert.match(page, /Ana Lima<\/a> and <a href="\/people\/bo">Bo/);
  assert.match(page, /2 revisions/);
  assert.equal((await fetch(`${base}/people/ana`)).status, 200);
  assert.deepEqual(await (await fetch(`${base}/healthz`)).json().then(({ ok, posts, skipped }) => ({ ok, posts, skipped })), { ok: true, posts: 1, skipped: 1 });
});

test('old addresses move, unknown ones say so, and files stay inside', async () => {
  const moved = await fetch(`${base}/omni/cli/instances`, { redirect: 'manual' });
  assert.deepEqual([moved.status, moved.headers.get('location')], [301, '/omni/reconnect']);
  assert.equal((await fetch(`${base}/nope`)).status, 404);
  for (const path of ['/brand/..%2f..%2fpackage.json', '/%', '/fonts/../../package.json', '/omni/img/../../topics.json']) assert.equal((await fetch(base + path)).status, 404, path);
  assert.match(await (await fetch(`${base}/omni/reconnect.md`)).text(), /^---\ntitle/);
});

test('a question cannot write into the page', async () => {
  const page = await (await fetch(`${base}/ask?q=${encodeURIComponent('"><script>alert(1)</script> whatsapp')}`)).text();
  assert.doesNotMatch(page, /<script>alert/);
  assert.match((await fetch(base)).headers.get('content-security-policy'), /script-src 'self'/);
});

test('an answer links the posts it used, drops invented ones, and is kept', async () => {
  const first = await ask('why is my whatsapp offline');
  assert.match(first.done.html, /<a href="\/omni\/reconnect">1<\/a>/);
  assert.doesNotMatch(first.done.html, /9/);
  assert.deepEqual(first.done.used.map((one) => one.id), ['omni/reconnect']);
  const calls = sent.length;
  assert.deepEqual((await ask('Why is my  WhatsApp offline')).done, first.done);
  assert.equal(sent.length, calls, 'the same question is answered from memory');
});

test('when the posts do not answer, it says nobody knows and streams nothing', async () => {
  reply = 'NOBODY_KNOWS';
  const { text, done } = await ask('whatsapp on the moon');
  assert.equal(done.known, false);
  assert.doesNotMatch(text, /event: text/);
});

test('a reader has an hourly limit, and other sites cannot ask', async () => {
  reply = 'Yes [1].';
  await ask('whatsapp three');
  assert.equal((await ask('whatsapp four')).status, 429);
  assert.equal((await ask('whatsapp five', { origin: 'https://evil.example' })).status, 403);
  assert.equal((await ask('whatsapp five', { 'sec-fetch-site': 'cross-site' })).status, 403);
});

test('"this helped" counts a reader once', async () => {
  const help = (cookie) => fetch(`${base}/api/helped`, { method: 'POST', headers: cookie ? { cookie } : {}, body: JSON.stringify({ post: 'omni/reconnect' }) });
  const first = await help();
  const cookie = first.headers.get('set-cookie').split(';')[0];
  assert.equal((await first.json()).n, 1);
  assert.equal((await (await help(cookie)).json()).n, 1);
  assert.equal((await (await help()).json()).n, 2);
});
