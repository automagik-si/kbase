// CI's look at the posts: every file parses, every link inside kbase leads somewhere, nothing private slipped in.
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { load } from '../src/content.mjs';
import { render } from '../src/markdown.mjs';

const root = process.argv[2] || '.';
const corpus = await load(root);
const problems = [...corpus.problems];
for (const entry of readdirSync(join(root, 'content'), { recursive: true, withFileTypes: true })) if (entry.isSymbolicLink()) problems.push(`${join(entry.parentPath, entry.name)}: links to other files are not allowed`);
// A security notice has to say who publishes it and whom to write to: only these files may name the company.
const NAMES_ITS_PUBLISHER = new Set(['genie/canisterworm-security-advisory.md']);
const COMPANY = 'a company name';
const PRIVATE = [[/\b(?:10|192\.168|172\.(?:1[6-9]|2\d|3[01])|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7]))(?:\.\d{1,3}){2,3}\b/, 'a private address'],
  [/\/home\/(?!you\b|user\b|me\b)[a-z][\w-]+/, 'a home folder'], [/\b(?:sk-(?!fake|example|your)[\w-]{16,}|gh[pousr]_\w{20,}|xox[abp]-[\w-]{10,}|AKIA[0-9A-Z]{16})/, 'something like a key'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY/, 'a private key'], [/\b(?:khal|namastex)\b/i, COMPANY]];
for (const post of corpus.posts) {
  for (const [, href] of render(post.body, post.path).matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (href === '#') problems.push(`${post.path}: a link was refused`);
    if (!href.startsWith('/')) continue;
    const at = href.split('#')[0].slice(1);
    if (!corpus.byId.has(at) && !corpus.moved.has(at) && !/^(|ask|write|questions|people|t\/[a-z-]+|llms\.txt)$/.test(at) && !existsSync(join(root, 'content', at))) problems.push(`${post.path}: ${href} leads nowhere`);
  }
  for (const [pattern, what] of PRIVATE) { if (what === COMPANY && NAMES_ITS_PUBLISHER.has(post.path)) continue; const found = pattern.exec(post.source); if (found) problems.push(`${post.path}: ${what} ("${found[0].slice(0, 24)}")`); }
}
for (const problem of problems) console.error(problem);
console.log(`${corpus.posts.length} posts, ${problems.length} problems`);
process.exitCode = problems.length ? 1 : 0;
