// The corpus: content/<topic>/<slug>.md, read from a git checkout. Who wrote what, and when, comes from git, never
// from a typed field.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { parseDocument } from 'yaml';
import { slugify } from './markdown.mjs';

const run = promisify(execFile);
const MAX = 128 * 1024;
export const KINDS = { how: 'How to', fix: 'Fix', why: 'Explained', look: 'Look it up' };
const FIELDS = new Set(['title', 'solves', 'kind', 'asks', 'checked', 'from', 'answers', 'was']);

// The first docs site is switched off: a post keeps where it came from in its file, and no page links there.
const SWITCHED_OFF = /^https:\/\/docs\.automagik\.dev(\/|$)/;

export function parsePost(source, path) {
  const fail = (why) => { throw new Error(`${path}: ${why}`); };
  if (Buffer.byteLength(source) > MAX) fail('longer than 128 KiB');
  const place = /^([a-z0-9-]+)\/([a-z0-9][a-z0-9-]*)\.md$/.exec(path) || fail('must be <topic>/<lowercase-name>.md');
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source) || fail('needs frontmatter between --- lines');
  const doc = parseDocument(match[1], { uniqueKeys: true });
  if (doc.errors.length || doc.warnings.length) fail(`frontmatter is not valid YAML: ${(doc.errors[0] || doc.warnings[0]).message}`);
  const data = doc.toJS({ maxAliasCount: 0 });
  if (!data || typeof data !== 'object' || Array.isArray(data)) fail('frontmatter must be fields');
  for (const key of Object.keys(data)) if (!FIELDS.has(key)) fail(`unknown field "${key}" (authors come from git)`);
  const text = (key, max) => (typeof data[key] === 'string' && data[key].trim() && data[key].length <= max
    ? data[key].trim().toWellFormed() : fail(`"${key}" must be text of 1 to ${max} characters`));
  const list = (key, max) => (data[key] === undefined ? [] : Array.isArray(data[key]) && data[key].length <= max &&
    data[key].every((item) => typeof item === 'string' && item.trim() && item.length <= 200) ? data[key].map((item) => item.toWellFormed()) : fail(`"${key}" must be a list of up to ${max} texts`));
  const title = text('title', 110);
  const solves = text('solves', 220);
  if (!Object.hasOwn(KINDS, data.kind)) fail(`"kind" must be one of ${Object.keys(KINDS).join(', ')}`);
  const asks = list('asks', 12);
  if (!asks.length) fail('"asks" needs at least one question a person would type');
  if (data.checked !== undefined && !/^\d{4}-\d{2}-\d{2}( .{1,80})?$/.test(data.checked)) fail('"checked" is a date, then against what: "2026-12-23 against omni 2.4"');
  if (data.answers !== undefined && !(Number.isSafeInteger(data.answers) && data.answers > 0)) fail('"answers" is a question number');
  if (data.from !== undefined && !/^https:\/\/\S{1,300}$/.test(data.from)) fail('"from" is an https address');
  if (SWITCHED_OFF.test(data.from)) data.from = undefined;
  const body = source.slice(match[0].length).trim();
  if (!body) fail('has no text');
  if (/^# /m.test(body.replace(/```[\s\S]*?```/g, ''))) fail('the title is in the frontmatter: start headings at ##');
  return { id: `${place[1]}/${place[2]}`, topic: place[1], path, title, solves, kind: data.kind, asks, checked: data.checked || null,
    from: data.from || null, answers: data.answers || null, was: list('was', 20), body, source };
}

// Fields end in NUL, which no commit can contain.
const LOG = ['log', '--no-merges', '--topo-order', '-M', '--name-status', '--format=%x00%H%x00%an%x00%ae%x00%aI%x00%s%x00%(trailers:key=Co-authored-by,valueonly,unfold,separator=%x1d)%x00', '--', 'content'];

// A GitHub no-reply address names the account. Any other address is never shown, and its owner goes by the name they
// gave; "_" keeps that name apart from every GitHub login.
const person = (name, email) => {
  const login = /^(?:\d+\+)?([A-Za-z0-9-]+)@users\.noreply\.github\.com$/.exec(email)?.[1] || null;
  return { id: login?.toLowerCase() || `_${slugify(name)}-${createHash('sha256').update(name).digest('hex').slice(0, 6)}`, name, login };
};

/** Every post's revisions, newest first, from one walk of the history. A renamed post keeps its past; a post written
 *  where a deleted one was does not inherit it. */
export function parseLog(text, now = Date.now()) {
  const today = new Map(); // a path in the past -> the path it has today, or null when that was another file
  const revisions = new Map();
  const add = (path, ...list) => { if (!revisions.has(path)) revisions.set(path, []); revisions.get(path).push(...list); };
  const fields = text.split('\0');
  for (let at = 1; at + 6 < fields.length; at += 7) {
    const [sha, name, email, date, subject, trailers, files] = fields.slice(at, at + 7);
    const others = trailers.split('\x1d').map((one) => /^([^<>]+) <([^<>\s]+)>$/.exec(one.trim())).filter(Boolean).slice(0, 10);
    const people = [person(name, email), ...others.map((one) => person(one[1], one[2]))];
    const when = Date.parse(date) || 0; // the committer's own clock: a date in the future counts as none
    const revision = { n: at, sha, at: new Date(when > now + 864e5 ? 0 : Math.min(when, now)).toISOString(), subject, person: people[0], people };
    for (const line of files.split('\n').filter(Boolean)) {
      const [state, first, second] = line.split('\t');
      const path = second || first;
      const current = today.has(path) ? today.get(path) : path;
      if (state !== 'D' && current) add(current, revision);
      if (state.startsWith('R')) {
        if (!today.has(first) && revisions.has(first) && current) { add(current, ...revisions.get(first)); revisions.delete(first); } // edited elsewhere under its old name
        today.set(first, current);
      }
      if (/^[ADR]/.test(state)) today.set(path, null);
    }
  }
  for (const list of revisions.values()) list.sort((a, b) => a.n - b.n); // the order of the history, not of the dates
  return revisions;
}

const git = async (root, args) => (await run('git', ['-C', root, ...args], { maxBuffer: 64 * 1024 * 1024 })).stdout;

export async function load(root) {
  const base = join(root, 'content');
  const topics = JSON.parse(await readFile(join(base, 'topics.json'), 'utf8'));
  const posts = [];
  const problems = [];
  for (const topic of topics) {
    for (const name of (await readdir(join(base, topic.id)).catch(() => [])).filter((file) => file.endsWith('.md')).sort()) {
      const path = `${topic.id}/${name}`;
      try { posts.push(parsePost(await readFile(join(base, path), 'utf8'), path)); } catch (error) { problems.push(error.message); }
    }
  }
  let revisions = new Map();
  let commit = 'draft';
  try {
    commit = (await git(root, ['rev-parse', 'HEAD'])).trim();
    revisions = parseLog(await git(root, LOG));
  } catch { /* a folder with no history still reads */ }
  const people = new Map();
  for (const post of posts) {
    post.revisions = revisions.get(`content/${post.path}`) || [];
    post.at = post.revisions.map((revision) => revision.at).sort().at(-1) || null;
    post.first = post.revisions.at(-1)?.at || null;
    post.people = [];
    for (const one of [...post.revisions].reverse().flatMap((revision) => revision.people)) {
      if (!post.people.some((other) => other.id === one.id)) post.people.push(one);
    }
    for (const one of post.people) {
      if (!people.has(one.id)) people.set(one.id, { ...one, posts: [] });
      people.get(one.id).posts.push(post);
    }
  }
  posts.sort((a, b) => (b.at || '9').localeCompare(a.at || '9') || a.title.localeCompare(b.title));
  const byId = new Map(posts.map((post) => [post.id, post]));
  const moved = new Map(posts.flatMap((post) => post.was.flatMap((old) => { const at = old.replace(/^\/|\/$/g, ''); return [[at, post.id], ...(at.endsWith('/index') ? [[at.slice(0, -6), post.id]] : [])]; })));
  return { commit, topics: topics.map((topic) => ({ ...topic, count: posts.filter((post) => post.topic === topic.id).length })),
    posts, byId, moved, people, problems };
}
