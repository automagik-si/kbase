// Search over the posts in memory (SQLite FTS5). One row per section, so an answer reads only the part it needs.
import { DatabaseSync } from 'node:sqlite';

export function sections(post) {
  const parts = [];
  let heading = '';
  let lines = [];
  let fenced = false;
  const push = () => { const text = lines.join('\n').trim(); if (text) parts.push({ heading, text }); lines = []; };
  for (const line of post.body.split('\n')) {
    if (/^\s*```/.test(line)) fenced = !fenced;
    const title = !fenced && /^##+ (.+)$/.exec(line);
    if (title) { push(); heading = title[1]; } else lines.push(line);
  }
  push();
  return parts;
}

const STOP = new Set(('a an the is are was be do does did how what why when where who which can could should would i you we it its my your our to of in on ' +
  'for with and or not from by at as this that there o os as um uma de do da dos das em no na e ou que como por para com meu minha eu voce qual quais se ' +
  'el la los las un una y en con mi es son como que').split(' '));

const wordsOf = (text) => text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().match(/[a-z0-9_]{2,}/g) || [];

/** How alike two questions are, 0 to 1. Small words count here: they tell "what is arca" from "install arca". */
function alike(a, b) {
  const [one, two] = [new Set(a), new Set(b)];
  const both = [...one].filter((word) => two.has(word)).length;
  return both ? both / (one.size + two.size - both) : 0;
}

export function match(query) {
  const words = wordsOf(query);
  const useful = words.filter((word) => !STOP.has(word));
  return [...new Set(useful.length ? useful : words)].slice(0, 24).map((word) => `"${word}"${word.length > 3 ? '*' : ''}`).join(' OR ');
}

export class Search {
  constructor(corpus) {
    this.corpus = corpus;
    this.db = new DatabaseSync(':memory:');
    this.db.exec("CREATE VIRTUAL TABLE part USING fts5(id UNINDEXED, n UNINDEXED, title, asks, heading, text, tokenize='porter unicode61 remove_diacritics 2')");
    const add = this.db.prepare('INSERT INTO part VALUES (?,?,?,?,?,?)');
    this.parts = new Map();
    for (const post of corpus.posts) {
      const list = sections(post);
      this.parts.set(post.id, list);
      list.forEach((part, n) => add.run(post.id, n, `${post.title} ${post.topic}`, `${post.solves} ${post.asks.join(' ')}`, part.heading, part.text));
    }
    this.find = this.db.prepare('SELECT id, n, bm25(part, 0, 0, 6, 5, 3, 1) AS rank FROM part WHERE part MATCH ? ORDER BY rank LIMIT 80');
  }

  /** The best posts for a question, each with its best sections. */
  search(query, { limit = 8, each = 2 } = {}) {
    const terms = match(query);
    if (!terms) return [];
    const found = new Map();
    for (const row of this.find.all(terms)) {
      const hit = found.get(row.id) || { post: this.corpus.byId.get(row.id), rank: row.rank, parts: [] };
      if (hit.parts.length < each) hit.parts.push(this.parts.get(row.id)[row.n]);
      found.set(row.id, hit);
    }
    const words = wordsOf(query);
    for (const hit of found.values()) hit.rank *= 1 + 4 * Math.max(...[hit.post.title, ...hit.post.asks].map((ask) => alike(words, wordsOf(ask)) ** 2));
    return [...found.values()].sort((a, b) => a.rank - b.rank).slice(0, limit); // bm25: lower is better
  }

  close() { this.db.close(); }
}
