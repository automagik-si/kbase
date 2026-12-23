// What readers leave behind: "this helped" marks and the day's count of answers. No names, no addresses, no questions.
import { createHash, randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const day = () => new Date().toISOString().slice(0, 10);

export class Store {
  constructor(data) {
    if (data !== ':memory:') mkdirSync(data, { recursive: true });
    this.db = new DatabaseSync(data === ':memory:' ? data : join(data, 'kbase.db'));
    this.db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000;
      CREATE TABLE IF NOT EXISTS helped (post TEXT NOT NULL, reader TEXT NOT NULL, at TEXT NOT NULL, PRIMARY KEY (post, reader)) STRICT;
      CREATE TABLE IF NOT EXISTS asked (day TEXT PRIMARY KEY, n INTEGER NOT NULL) STRICT;
      CREATE TABLE IF NOT EXISTS secret (one INTEGER PRIMARY KEY CHECK (one = 1), salt BLOB NOT NULL) STRICT;`);
    this.db.prepare('INSERT OR IGNORE INTO secret VALUES (1, ?)').run(randomBytes(32));
    this.salt = this.db.prepare('SELECT salt FROM secret').get().salt;
  }

  reader(token) { return createHash('sha256').update(this.salt).update(token).digest('base64url').slice(0, 24); }

  help(post, token) {
    this.db.prepare('INSERT OR IGNORE INTO helped VALUES (?,?,?)').run(post, this.reader(token), day());
    return this.db.prepare('SELECT count(*) AS n FROM helped WHERE post = ?').get(post).n;
  }

  helped() { return new Map(this.db.prepare('SELECT post, count(*) AS n FROM helped GROUP BY post').all().map((row) => [row.post, row.n])); }

  /** Count one answer against the day's limit; false when the day is spent. */
  spend(limit) {
    const n = this.db.prepare('INSERT INTO asked VALUES (?, 1) ON CONFLICT(day) DO UPDATE SET n = n + 1 RETURNING n').get(day()).n;
    return n <= limit;
  }

  close() { this.db.close(); }
}

/** At most `limit` takes per key in each `span`. Kept in memory: a restart forgets it. */
export class Limit {
  constructor(limit, span) { Object.assign(this, { limit, span, seen: new Map() }); }
  take(key, now = Date.now()) {
    if (this.seen.size > 20_000) for (const [other, entry] of this.seen) if (entry.until <= now) this.seen.delete(other);
    let entry = this.seen.get(key);
    if (!entry || entry.until <= now) this.seen.set(key, entry = { n: 0, until: now + this.span });
    return ++entry.n <= this.limit;
  }
}
