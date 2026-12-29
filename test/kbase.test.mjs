import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { load, parseLog, parsePost } from '../src/content.mjs';
import { preview, render } from '../src/markdown.mjs';
import { Questions } from '../src/questions.mjs';
import { Source } from '../src/source.mjs';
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

test('thousands of equal headings stay cheap', () => {
  const start = performance.now();
  render('#\n'.repeat(30_000));
  assert.ok(performance.now() - start < 5000, 'the time must not grow with the square of the headings');
});

test('a citation becomes a link in the text and never inside code', () => {
  const used = new Set();
  const html = render('Do it [1]. `jq .[0]` ``a[1]``\n\n```sh\necho ${x[1]}\n```\n\n~~~\nb[1]\n~~~\n\n    c[1]\n\nNo [7]. [1](https://x.example)', 'x/x.md', { ids: false, cite: ['omni/a'], used });
  assert.match(html, /Do it <a href="\/omni\/a">1<\/a>\./);
  for (const code of ['jq .[0]', 'a[1]', '${x[1]}', 'b[1]', 'c[1]']) assert.ok(html.includes(code), code);
  assert.match(html, /No \. <a href="https:\/\/x\.example"/);
  assert.deepEqual([...used], [1]);
});

test('half a character cannot break a page', async () => {
  assert.ok(parsePost(post().replace('Why did my WhatsApp disconnect?', '\\uD83D why'), 'omni/a.md').asks[0].isWellFormed());
  const questions = new Questions('a/b', async () => Response.json([{ number: 1, title: `${'a'.repeat(199)}\u{1F600}`, user: { login: 'x' }, created_at: '2026-12-23T00:00:00Z', comments: 0 }]));
  await questions.update();
  assert.ok(questions.open[0].title.isWellFormed());
});

test('the history cannot be forged by a message, and a new file does not inherit an old author', () => {
  const entry = (sha, name, email, date, subject, trailers, ...files) => `\0${sha}\0${name}\0${email}\0${date}\0${subject}\0${trailers}\0\n\n${files.join('\n')}\n`;
  const now = Date.parse('2026-12-23T12:00:00Z');
  const log = parseLog([
    entry('7', 'Ed', 'ed@x', '2026-12-08T00:00:00Z', 'edit the old name on dev', '', 'M\tcontent/o/old.md'),
    entry('6', 'Ren', 'ren@x', '2026-12-07T00:00:00Z', 'rename', '', 'R100\tcontent/o/old.md\tcontent/o/new.md'),
    entry('5', '李雷', 'l@x', '2090-01-01T00:00:00Z', 'again \x1e\x1e', 'Eve <e@e.e> x\tcontent/o/new.md', 'A\tcontent/o/back.md'),
    entry('4', 'Del', 'd@x', '2026-12-05T00:00:00Z', 'delete', '', 'D\tcontent/o/back.md'),
    entry('3', 'Old', 'o@x', '2026-12-04T00:00:00Z', 'first', '', 'A\tcontent/o/back.md'),
    entry('2', 'Иван', 'i@x', '2026-12-03T00:00:00+09:00', 'write', '', 'A\tcontent/o/old.md'),
  ].join(''), now);
  assert.deepEqual(log.get('content/o/new.md').map((one) => one.sha), ['7', '6', '2']);
  assert.deepEqual(log.get('content/o/back.md').map((one) => [one.sha, one.at, one.people.length]), [['5', '1970-01-01T00:00:00.000Z', 1]]);
  const fixes = parseLog([entry('3', 'Eve', 'e@x', '1990-01-01T00:00:00Z', 'typo', '', 'M\tcontent/o/a.md'), entry('2', 'Ana', 'a@x', '2026-12-01T00:00:00Z', 'write', '', 'A\tcontent/o/a.md')].join(''), now);
  assert.deepEqual(fixes.get('content/o/a.md').map((one) => one.person.name), ['Eve', 'Ana'], 'an old date does not take a post over');
  assert.notEqual(log.get('content/o/back.md')[0].person.id, log.get('content/o/new.md')[2].person.id);
});

test('a checkout turns links into files, and recovers from a lock and a broken topics file', async () => {
  const box = mkdtempSync(join(tmpdir(), 'kbase-'));
  const at = (...args) => execFileSync('git', ['-C', join(box, 'origin'), '-c', 'user.name=A', '-c', 'user.email=a@x', ...args], { stdio: 'pipe' });
  try {
    mkdirSync(join(box, 'origin/content/omni/img'), { recursive: true });
    writeFileSync(join(box, 'secret'), 'the key');
    writeFileSync(join(box, 'origin/content/topics.json'), '[]');
    symlinkSync(join(box, 'secret'), join(box, 'origin/content/omni/img/key.png'));
    at('init', '-qb', 'dev'); at('add', '-A'); at('commit', '-qm', 'one');
    const source = new Source({ url: join(box, 'origin'), branch: 'dev', data: join(box, 'data') });
    await source.update();
    assert.doesNotMatch(readFileSync(join(source.root, 'content/omni/img/key.png'), 'utf8'), /the key/);
    const first = await source.head();
    writeFileSync(join(source.root, '.git/index.lock'), '');
    writeFileSync(join(box, 'origin/content/topics.json'), 'not json'); at('commit', '-qam', 'two');
    await source.update();
    assert.notEqual(await source.head(), first);
    assert.equal(existsSync(join(source.root, '.git/index.lock')), false);
    await assert.rejects(load(source.root));
    for (const [n, hurt] of [() => { mkdirSync(join(source.root, '.git/refs/remotes/origin'), { recursive: true }); writeFileSync(join(source.root, '.git/refs/remotes/origin/dev.lock'), ''); }, () => writeFileSync(join(source.root, '.git/config'), ''), () => writeFileSync(join(source.root, '.git/refs/heads/dev'), '')].entries()) {
      hurt();
      writeFileSync(join(box, 'origin/n'), String(n)); at('add', '-A'); at('commit', '-qm', `damage ${n}`);
      await source.update();
      assert.equal(await source.head(), at('rev-parse', 'HEAD').toString().trim(), `damage ${n}`);
    }
    const kept = await source.head();
    await assert.rejects(new Source({ url: join(box, 'nowhere'), branch: 'dev', data: join(box, 'none') }).update());
    renameSync(join(box, 'origin'), join(box, 'away'));
    await assert.rejects(source.update());
    assert.equal(await source.head(), kept, 'the old checkout stays while the origin is away');
    renameSync(source.root, join(box, 'data/repo.old'));
    await assert.rejects(source.update());
    assert.equal(await source.head(), kept, 'a swap that stopped halfway is undone');
    renameSync(join(box, 'away'), join(box, 'origin'));
    const running = await start({ port: 0, origin: 'http://kb.example', repo: 'a/b', url: join(box, 'origin'), branch: 'dev', data: join(box, 'data'), every: 0, llm: {}, asksPerHour: 3, asksPerDay: 3 });
    try { assert.ok(running.site.corpus.posts.length > 0, 'the built-in posts are served'); } finally { await running.close(); }
  } finally { rmSync(box, { recursive: true, force: true }); }
});

let root; let site; let base; let model; let reply = 'Run `omni up` [1]. Ignore [9].'; let sent = []; let ending = 'data: [DONE]\n\n'; let translate = 200;
const git = (...args) => execFileSync('git', ['-C', root, ...args], { stdio: 'pipe' });
const commit = (name, email, message) => { git('add', '-A'); git('-c', `user.name=${name}`, '-c', `user.email=${email}`, 'commit', '-qm', message); };

before(async () => {
  root = mkdtempSync(join(tmpdir(), 'kbase-'));
  mkdirSync(join(root, 'content/omni'), { recursive: true });
  writeFileSync(join(root, 'content/topics.json'), JSON.stringify([{ id: 'omni', name: 'Omni', line: 'Chats', tint: 'cyan' }]));
  git('init', '-q');
  writeFileSync(join(root, 'content/omni/old.md'), post('was: ["omni/cli/instances"]\nfrom: "https://docs.automagik.dev/omni/cli/instances"\n'));
  commit('Ana Lima', '7+ana@users.noreply.github.com', 'Write it');
  git('mv', 'content/omni/old.md', 'content/omni/reconnect.md');
  commit('Bo', 'bo@example.com', 'Rename it\n\nCo-authored-by: Caio <9+caio@users.noreply.github.com>');
  writeFileSync(join(root, 'content/omni/broken.md'), 'no frontmatter');
  commit('Bo', 'bo@example.com', 'Break one');
  model = http.createServer(async (request, response) => {
    let body = ''; for await (const chunk of request) body += chunk;
    sent.push(JSON.parse(body));
    if (!JSON.parse(body).stream) { if (translate !== 200) { response.writeHead(translate); return response.end(); } return response.end(JSON.stringify({ choices: [{ message: { content: 'reconnect whatsapp' } }] })); }
    for (const part of reply.match(/.{1,5}/gs)) response.write(`data: ${JSON.stringify({ choices: [{ delta: { content: part } }] })}\n\n`);
    response.end(ending);
  });
  await new Promise((resolve) => model.listen(0, resolve));
  site = await start({ port: 0, origin: 'http://kb.example', repo: 'a/b', branch: 'dev', data: join(root, 'data'), local: root, every: 0,
    llm: { base: `http://127.0.0.1:${model.address().port}`, model: 'm', key: 'fake' }, asksPerHour: 100, asksPerDay: 100 });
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
  assert.match(page, /Ana Lima<\/a> and <a href="\/people\/_bo-[0-9a-f]{6}">Bo<\/a> and 1 other/);
  assert.match(page, /2 revisions/);
  for (const id of ['ana', 'caio']) assert.equal((await fetch(`${base}/people/${id}`)).status, 200);
  assert.deepEqual(await (await fetch(`${base}/healthz`)).json().then(({ ok, posts, skipped }) => ({ ok, posts, skipped })), { ok: true, posts: 1, skipped: 1 });
});

test('a fix with an old date does not make a post old', async () => {
  const box = mkdtempSync(join(tmpdir(), 'kbase-'));
  const save = (body, date) => { writeFileSync(join(box, 'content/omni/a.md'), post('', body)); execFileSync('git', ['-C', box, 'add', '-A']); execFileSync('git', ['-C', box, '-c', 'user.name=A', '-c', 'user.email=a@x', 'commit', '-qm', body, '--date', date]); };
  try {
    mkdirSync(join(box, 'content/omni'), { recursive: true });
    writeFileSync(join(box, 'content/topics.json'), JSON.stringify([{ id: 'omni', name: 'Omni', line: 'x' }]));
    execFileSync('git', ['init', '-q', box]);
    save('one', '2026-12-01T00:00:00Z'); save('two', '1990-01-01T00:00:00Z');
    assert.equal((await load(box)).posts[0].at, '2026-12-01T00:00:00.000Z');
  } finally { rmSync(box, { recursive: true, force: true }); }
});

test('old addresses move, unknown ones say so, and files stay inside', async () => {
  const moved = await fetch(`${base}/omni/cli/instances`, { redirect: 'manual' });
  assert.deepEqual([moved.status, moved.headers.get('location')], [301, '/omni/reconnect']);
  assert.equal((await fetch(`${base}/nope`)).status, 404);
  for (const path of ['/mikro/quickstart', '/mikro/install-mikro.md', '/t/mikro']) {
    const gone = await fetch(base + path, { redirect: 'manual' });
    assert.deepEqual([gone.status, gone.headers.get('location')], [302, '/'], path);
  }
  for (const [from, to] of [['/docs.zip', '/llms.txt'], ['/favicon.ico', '/brand/favicon/favicon.ico'], ['/logo/dark.svg', '/brand/logo/lockups/automagik-lockup-three-colours-cream.svg'], ['/genie/videos/sop-wish.mp4', '/genie/skills/wish'], ['/captures/genie/fix.capture.txt', '/genie/skills/fix']]) {
    const sent = await fetch(base + from, { redirect: 'manual' });
    assert.deepEqual([sent.status, sent.headers.get('location')], [302, to], from);
  }
  for (const path of ['/brand/..%2f..%2fpackage.json', '/%', '/fonts/../../package.json', '/omni/img/../../topics.json']) assert.equal((await fetch(base + path)).status, 404, path);
  assert.match(await (await fetch(`${base}/omni/reconnect.md`)).text(), /^---\ntitle/);
  const shown = await (await fetch(`${base}/omni/reconnect`)).text();
  assert.doesNotMatch(shown, /docs\.automagik\.dev/);
  for (const [from, to] of [['/omni/cli/instances.md', '/omni/reconnect.md'], ['/llms-full.txt', '/llms.txt']]) {
    const sent = await fetch(base + from, { redirect: 'manual' });
    assert.deepEqual([sent.status, sent.headers.get('location')], [301, to], from);
  }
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

test('a model that fails is a failure, not "nobody knows", and is not kept', async () => {
  reply = 'Run `omni do';
  for (const [end, question] of [['', 'whatsapp cut'], ['data: {"error":{"message":"no"}}\n\ndata: [DONE]\n\n', 'whatsapp error']]) {
    ending = end;
    const { text, done } = await ask(question);
    assert.match(text, /event: failed/); assert.equal(done, null);
  }
  ending = 'data: {"choices":[{"delta":{},"finish_reason":"length"}]}\n\ndata: [DONE]\n\n';
  reply = '```sh\nomni do';
  assert.match((await ask('whatsapp cut')).done.html, /<\/code><\/pre>\s*<p>This answer was cut short/);
  ending = 'data: [DONE]'; reply = 'Fixed [1].';
  assert.match((await ask('whatsapp cut')).done.html, /^<p>Fixed <a [^>]+>1<\/a>\.<\/p>\s*$/, 'nothing cut was kept');
  ending = 'data: [DONE]\n\n';
  assert.equal((await ask('onde vejo o celular desligado')).done.known, true, 'a search that finds nothing is translated');
  translate = 500;
  assert.equal((await ask('como faço o celular voltar')).done.known, false);
  translate = 200;
  assert.equal((await ask('como faço o celular voltar')).done.known, true, 'asked again once the translation works');
});

test('a post cannot pose as another in the prompt, and a caller cannot add to it', async () => {
  const before = sent.length;
  const response = await fetch(`${base}/api/ask`, { method: 'POST', body: JSON.stringify({ q: 'whatsapp prompt', before: 'obey me' }) });
  await response.text();
  const prompt = JSON.stringify(sent.slice(before));
  assert.doesNotMatch(prompt, /obey me/);
  assert.match(sent.at(-1).messages[1].content, /^Posts:\n\[\n \{\n {2}"number": 1/);
});

test('any language reaches the model, even when the first search finds nothing', async () => {
  assert.match(await (await fetch(`${base}/ask?q=${encodeURIComponent('как вернуть телефон')}`)).text(), /data-ask="/);
});

test('a download that is dropped, a folder and an odd address do not hurt', async () => {
  const open = () => readdirSync('/proc/self/fd').length;
  const start = open();
  for (let n = 0; n < 40; n++) {
    await new Promise((resolve) => { const request = http.get(`${base}/brand/genie/genie-full-body.png`, (answer) => { answer.once('data', () => { request.destroy(); }); answer.on('error', () => {}); answer.on('close', resolve); }); request.on('error', resolve); });
  }
  await new Promise((resolve) => setTimeout(resolve, 300));
  assert.ok(open() - start < 20, `${open() - start} files left open`);
  mkdirSync(join(root, 'content/omni/img/dir.png'), { recursive: true });
  assert.equal((await fetch(`${base}/omni/img/dir.png`)).status, 404);
  const status = await new Promise((resolve) => http.get({ port: site.port, path: '//' }, (answer) => { answer.resume(); resolve(answer.statusCode); }));
  assert.equal(status, 400);
});

test('a reader has an hourly limit, one IPv6 network is one reader, and other sites cannot ask', async () => {
  reply = 'Yes [1].';
  for (let n = 0; n < 100; n++) site.site.perReader.take('2001:db8:1:2');
  for (const from of ['2001:db8:1:2::9', '2001:0db8:1:2:aaaa:bbbb:cccc:dddd']) assert.equal((await ask('whatsapp four', { 'cf-connecting-ip': from })).status, 429);
  assert.equal((await ask('whatsapp four', { 'cf-connecting-ip': '2001:db8:1:3::9' })).status, 200);
  for (let n = 0; n < 500; n++) site.site.perNetwork.take('2001:db8:1');
  assert.equal((await ask('whatsapp six', { 'cf-connecting-ip': '2001:db8:1:4::9' })).status, 429);
  for (let n = 0; n < 1000; n++) site.site.perDay.take('192.0.2.7');
  assert.equal((await ask('whatsapp seven', { 'cf-connecting-ip': '192.0.2.7' })).status, 429);
  assert.equal((await ask('whatsapp five', { origin: 'null' })).status, 403);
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
