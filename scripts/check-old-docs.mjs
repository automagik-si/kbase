// Does every address of the first docs site arrive? Reads scripts/old-docs.tsv, asks a few at a time, and exits 1 on any miss.
//
//   node scripts/check-old-docs.mjs                the old host must send each path, unchanged, to the new one (302 or 301)
//   node scripts/check-old-docs.mjs --permanent    the same, and only 301 passes
//   node scripts/check-old-docs.mjs --new-only     ask the new site alone: may the redirect be switched on?
import { readFileSync } from 'node:fs';

const OLD = 'https://docs.automagik.dev';
const NEW = 'https://docs.automagik.si';
const flags = process.argv.slice(2);
if (flags.some((flag) => !['--permanent', '--new-only'].includes(flag))) throw new Error(`unknown option in: ${flags.join(' ')}`);
const newOnly = flags.includes('--new-only');
const first = flags.includes('--permanent') ? [301] : [301, 302];

const list = readFileSync(new URL('old-docs.tsv', import.meta.url), 'utf8').split('\n')
  .filter((line) => line && !line.startsWith('#')).map((line) => line.split('\t'));

async function miss(old, want) {
  let url = (newOnly ? NEW : OLD) + old;
  for (let hop = 0; hop < 6; hop++) {
    const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20_000) });
    await response.body?.cancel();
    const location = response.headers.get('location');
    const next = location && new URL(location, url).href;
    if (hop === 0 && !newOnly && !(first.includes(response.status) && next === NEW + old)) return `${response.status} ${next || '(no redirect)'}, expected ${first.join(' or ')} to ${NEW + old}`;
    if (response.status >= 300 && response.status < 400 && next) { url = next; continue; }
    if (response.status !== 200) return `ends ${response.status} at ${url}`;
    return url === NEW + want ? null : `ends at ${url}, expected ${NEW + want}`;
  }
  return 'too many redirects';
}

const queue = [...list];
let misses = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let row; (row = queue.shift());) {
    const why = await miss(row[0], row[1]).catch((error) => `${error.cause?.code || error.name}`);
    if (why) { misses++; console.log(`MISS ${row[0]}: ${why}`); }
  }
}));
console.log(`${list.length - misses} of ${list.length} old addresses arrive${newOnly ? ' on the new site' : ''}, ${misses} do not`);
process.exitCode = misses ? 1 : 0;
