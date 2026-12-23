// Small helps on top of pages that already work without them.
const $ = (id) => document.getElementById(id);
const send = (path, body, signal) => fetch(path, { method: 'POST', signal, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
const flash = (button, text) => { const old = button.textContent; button.textContent = text; setTimeout(() => { button.textContent = old; }, 1600); };

const kept = () => { try { return JSON.parse(localStorage.helped || '[]'); } catch { return []; } };
for (const button of document.querySelectorAll('[data-help]')) if (kept().includes(button.dataset.help)) button.setAttribute('aria-pressed', 'true');

document.addEventListener('click', async (event) => {
  const help = event.target.closest('[data-help]');
  const copy = event.target.closest('[data-copy]');
  if (help && help.getAttribute('aria-pressed') !== 'true') {
    try {
      const answer = await send('/api/helped', { post: help.dataset.help });
      if (!answer.ok) return flash(help, await answer.text());
      help.querySelector('b').textContent = (await answer.json()).n;
      help.setAttribute('aria-pressed', 'true');
      try { localStorage.helped = JSON.stringify([...kept(), help.dataset.help]); } catch { /* the server remembers */ }
    } catch { flash(help, 'Could not save. Try again.'); }
  }
  if (copy) {
    try {
      const text = copy.dataset.copy ? await (await fetch(copy.dataset.copy)).text() : copy.closest('.code').querySelector('code').textContent;
      await navigator.clipboard.writeText(text);
      flash(copy, 'Copied');
    } catch { flash(copy, 'Could not copy'); }
  }
});

function codes(root) {
  for (const pre of root.querySelectorAll('pre')) {
    if (pre.parentElement.classList.contains('code')) continue;
    const box = document.createElement('div');
    box.className = 'code';
    const button = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Copy' });
    button.dataset.copy = '';
    pre.replaceWith(box);
    box.append(pre, button);
  }
}
codes(document);

const reply = document.querySelector('[data-ask]');
if (reply) {
  const box = reply.querySelector('.prose');
  const unknown = document.querySelector('.unknown');
  const say = (text) => { box.replaceChildren(Object.assign(document.createElement('p'), { textContent: text })); };
  try {
    const answer = await send('/api/ask', { q: reply.dataset.ask, about: reply.dataset.about });
    if (!answer.ok) say(await answer.text());
    else {
      let rest = '';
      let text = '';
      const live = Object.assign(document.createElement('p'), { className: 'writing' });
      const act = {
        text: (part) => { if (!text) box.replaceChildren(live); text += part; live.textContent = text; },
        failed: ({ why }) => say(why),
        done: ({ known, html, used }) => {
          if (known) { box.innerHTML = html; codes(box); } else { say('Nobody has written about this yet.'); unknown.hidden = false; document.querySelector('.missed')?.remove(); }
          for (const [index, item] of [...document.querySelectorAll('.sources > li')].entries()) if (used.some((one) => item.querySelector('a').pathname === `/${one.id}`)) item.classList.add('kb-used'); else item.dataset.n = index;
        },
      };
      const reader = answer.body.pipeThrough(new TextDecoderStream()).getReader();
      for (let step = await reader.read(); !step.done; step = await reader.read()) {
        rest += step.value;
        const events = rest.split('\n\n');
        rest = events.pop();
        for (const one of events) { const [, name, data] = /^event: (\w+)\ndata: (.*)$/s.exec(one) || []; act[name]?.(JSON.parse(data)); }
      }
    }
  } catch { say('The answer did not arrive. The posts below still work.'); }
}

const form = $('write');
if (form) {
  const get = (id) => $(`w-${id}`).value.trim();
  const slug = () => get('title').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
  const file = () => ['---', `title: ${JSON.stringify(get('title'))}`, `solves: ${JSON.stringify(get('solves'))}`, `kind: ${get('kind')}`, 'asks:',
    ...get('asks').split('\n').map((ask) => ask.trim()).filter(Boolean).slice(0, 12).map((ask) => `  - ${JSON.stringify(ask)}`),
    ...(form.dataset.answers ? [`answers: ${form.dataset.answers}`] : []), '---', '', get('body'), ''].join('\n');
  const draft = ['title', 'solves', 'topic', 'kind', 'asks', 'body'];
  const drawer = `draft${form.dataset.answers}`; // one draft for each question, one for the rest
  try { const old = JSON.parse(localStorage[drawer] || 'null'); if (old) for (const id of draft) if (old[id]) $(`w-${id}`).value = old[id]; } catch { /* start empty */ }
  let timer;
  let turn = 0;
  const show = async () => {
    if (!get('body')) return;
    const mine = ++turn;
    const answer = await send('/api/preview', { body: get('body'), topic: get('topic') }).catch(() => null);
    if (answer?.ok && mine === turn) { $('w-preview').innerHTML = await answer.text(); codes($('w-preview')); }
  };
  form.addEventListener('input', () => {
    try { localStorage[drawer] = JSON.stringify(Object.fromEntries(draft.map((id) => [id, $(`w-${id}`).value]))); } catch { /* not kept */ }
    clearTimeout(timer); timer = setTimeout(show, 300);
  });
  show();
  $('w-copy').addEventListener('click', async (event) => { try { await navigator.clipboard.writeText(file()); flash(event.target, 'Copied'); } catch { flash(event.target, 'Could not copy'); } });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!slug()) { $('w-error').textContent = 'The title needs at least one letter or number.'; return; }
    const base = `https://github.com/${form.dataset.repo}/new/${form.dataset.branch}?filename=${encodeURIComponent(`content/${get('topic')}/${slug()}.md`)}`;
    const whole = `${base}&value=${encodeURIComponent(file())}`;
    if (whole.length < 7500) { location.assign(whole); return; }
    try { await navigator.clipboard.writeText(file()); $('w-error').textContent = 'Long post: it is copied. Paste it into the empty file GitHub opens next.'; setTimeout(() => location.assign(base), 2500); }
    catch { $('w-error').textContent = 'This post is too long to send by link. Use Copy the file, then paste it on GitHub.'; }
  });
}
