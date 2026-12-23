// The corpus: content/<topic>/<slug>.md, read from a git checkout. Who wrote what, and when, comes from git, never
// from a typed field.
import { execFile } from 'node:child_process';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { parseDocument } from 'yaml';
import { slugify } from './markdown.mjs';

const run = promisify(execFile);
const MAX = 128 * 1024;
export const KINDS = { how: 'How to', fix: 'Fix', why: 'Explained', look: 'Look it up' };
const FIELDS = new Set(['title', 'solves', 'kind', 'asks', 'checked', 'from', 'answers', 'was']);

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
    ? data[key].trim() : fail(`"${key}" must be text of 1 to ${max} characters`));
  const list = (key, max) => (data[key] === undefined ? [] : Array.isArray(data[key]) && data[key].length <= max &&
    data[key].every((item) => typeof item === 'string' && item.trim() && item.length <= 200) ? data[key] : fail(`"${key}" must be a list of up to ${max} texts`));
  const title = text('title', 110);
  const solves = text('solves', 220);
  if (!Object.hasOwn(KINDS, data.kind)) fail(`"kind" must be one of ${Object.keys(KINDS).join(', ')}`);
  const asks = list('asks', 12);
  if (!asks.length) fail('"asks" needs at least one question a person would type');
  if (data.checked !== undefined && !/^\d{4}-\d{2}-\d{2}( .{1,80})?$/.test(data.checked)) fail('"checked" is a date, then against what: "2026-12-23 against omni 2.4"');
  if (data.answers !== undefined && !(Number.isSafeInteger(data.answers) && data.answers > 0)) fail('"answers" is a question number');
  if (data.from !== undefined && !/^https:\/\/\S{1,300}$/.test(data.from)) fail('"from" is an https address');
  const body = source.slice(match[0].length).trim();
  if (!body) fail('has no text');
  if (/^# /m.test(body.replace(/```[\s\S]*?```/g, ''))) fail('the title is in the frontmatter: start headings at ##');
  return { id: `${place[1]}/${place[2]}`, topic: place[1], path, title, solves, kind: data.kind, asks, checked: data.checked || null,
    from: data.from || null, answers: data.answers || null, was: list('was', 20), body, source };
}

const LOG = ['log', '--no-merges', '-M', '--name-status', '--format=%x1e%H%x1f%an%x1f%ae%x1f%aI%x1f%s', '--', 'content'];

/** Every post's revisions, newest first, from one walk of the history. A renamed post keeps its past. */
export function parseLog(text) {
  const now = new Map(); // a path in the past -> the path it has today
  const revisions = new Map();
  for (const entry of text.split('\x1e').slice(1)) {
    const [head, ...lines] = entry.split('\n');
    const [sha, name, email, at, subject] = head.split('\x1f');
    const login = /^(?:\d+\+)?([A-Za-z0-9-]+)@users\.noreply\.github\.com$/.exec(email)?.[1] || null;
    for (const line of lines.filter(Boolean)) {
      const [state, first, second] = line.split('\t');
      const today = now.get(second || first) || second || first;
      if (state.startsWith('R')) now.set(first, today);
      if (!revisions.has(today)) revisions.set(today, []);
      revisions.get(today).push({ sha, at, subject, person: { id: (login || slugify(name)).toLowerCase(), name, login } });
    }
  }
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
    post.at = post.revisions[0]?.at || null;
    post.first = post.revisions.at(-1)?.at || null;
    post.people = [];
    for (const { person } of [...post.revisions].reverse()) {
      if (!post.people.some((other) => other.id === person.id)) post.people.push(person);
    }
    for (const person of post.people) {
      if (!people.has(person.id)) people.set(person.id, { ...person, posts: [] });
      people.get(person.id).posts.push(post);
    }
  }
  posts.sort((a, b) => (b.at || '9').localeCompare(a.at || '9') || a.title.localeCompare(b.title));
  const byId = new Map(posts.map((post) => [post.id, post]));
  const moved = new Map(posts.flatMap((post) => post.was.map((old) => [old.replace(/^\/|\/$/g, ''), post.id])));
  return { commit, topics: topics.map((topic) => ({ ...topic, count: posts.filter((post) => post.topic === topic.id).length })),
    posts, byId, moved, people, problems };
}
