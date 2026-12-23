// Markdown to safe HTML. Posts, answers and questions are data: no raw HTML, no MDX, no scripts, no remote images.
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';
import { posix } from 'node:path';

export const slugify = (text) => text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'part';

/** A link as written in `file` (a path under content/), as a link on the site; '' when it is refused. */
export function siteLink(href, file) {
  if (/^(https?:\/\/|mailto:|#)/i.test(href)) return href;
  if (href.startsWith('//') || href.includes('\\') || /^[a-z][a-z0-9+.-]*:/i.test(href)) return '';
  const [path, hash] = href.split('#', 2);
  if (path.startsWith('/')) return href;
  const full = posix.normalize(posix.join(posix.dirname(file), path));
  if (full.startsWith('..') || full.split('/').some((part) => part.startsWith('.'))) return '';
  return `/${full.replace(/\.md$/, '')}${hash ? `#${hash}` : ''}`;
}

const tags = ['p', 'h2', 'h3', 'h4', 'a', 'strong', 'em', 's', 'ul', 'ol', 'li', 'blockquote', 'pre', 'code', 'hr', 'br',
  'table', 'thead', 'tbody', 'tr', 'th', 'td', 'img', 'div'];

/** `cite` lists the posts an answer may name as [1], [2]…: those become links and are added to `used`, others go away. */
export function render(source, file = 'x/x.md', { ids = true, cite = null, used: named = new Set() } = {}) {
  const md = new MarkdownIt({ html: false, linkify: false, typographer: false });
  if (cite) {
    md.inline.ruler.before('link', 'cite', (state, silent) => { // never reached inside code
      const match = /^\[(\d{1,2})\](?!\()/.exec(state.src.slice(state.pos, state.pos + 5));
      if (!match) return false;
      const post = cite[match[1] - 1];
      if (post && !silent) {
        named.add(Number(match[1]));
        state.push('link_open', 'a', 1).attrs = [['href', `/${post}`]];
        state.push('text', '', 0).content = match[1];
        state.push('link_close', 'a', -1);
      }
      state.pos += match[0].length;
      return true;
    });
  }
  const used = new Set();
  const next = new Map(); // the next number to try for a repeated heading, so many of them stay cheap
  md.renderer.rules.heading_open = (tokens, index, options, _env, self) => {
    const token = tokens[index];
    const depth = Math.min(4, Math.max(2, Number(token.tag.slice(1))));
    token.tag = tokens[index + 2].tag = `h${depth}`;
    if (ids) {
      const base = slugify(tokens[index + 1].content);
      let id = base;
      for (let n = next.get(base) || 2; used.has(id); next.set(base, n)) id = `${base}-${n++}`;
      used.add(id);
      token.attrSet('id', id);
    }
    return self.renderToken(tokens, index, options);
  };
  md.renderer.rules.link_open = (tokens, index, options, _env, self) => {
    const href = siteLink(tokens[index].attrGet('href') || '', file);
    tokens[index].attrSet('href', href || '#');
    if (/^https?:/i.test(href)) tokens[index].attrSet('rel', 'noopener noreferrer');
    return self.renderToken(tokens, index, options);
  };
  md.renderer.rules.image = (tokens, index) => {
    const src = siteLink(tokens[index].attrGet('src') || '', file);
    const alt = md.utils.escapeHtml(tokens[index].content || '');
    return /^\/[a-z0-9/_-]+\.(png|webp|jpg|gif)$/i.test(src) ? `<img src="${src}" alt="${alt}" loading="lazy">` : alt;
  };
  md.renderer.rules.table_open = () => '<div class="scroll"><table>';
  md.renderer.rules.table_close = () => '</table></div>';
  return sanitizeHtml(md.render(source), {
    allowedTags: tags,
    allowedAttributes: { a: ['href', 'rel'], img: ['src', 'alt', 'loading'], h2: ['id'], h3: ['id'], h4: ['id'],
      code: ['class'], ol: ['start'], div: ['class'] },
    allowedClasses: { code: ['language-*'], div: ['scroll'] },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowProtocolRelative: false,
  });
}

/** The part of a post shown in the feed: the opening line and the first thing that teaches (steps, code, a table). */
export function preview(body, limit = 900) {
  const blocks = body.trim().split(/\n(?=\n)/).map((block) => block.trim()).filter(Boolean);
  const whole = [];
  let fence = null;
  for (const block of blocks) { // a fenced block can hold blank lines
    if (fence !== null) fence += `\n\n${block}`; else fence = block;
    if ((fence.match(/^\s*```/gm) || []).length % 2 === 0) { whole.push(fence); fence = null; }
  }
  if (fence !== null) whole.push(fence);
  const out = [];
  let size = 0;
  for (const block of whole) {
    if (/^#{1,6} /.test(block) && !out.length) continue;
    if (out.length && size + block.length > limit) break;
    out.push(block);
    size += block.length;
    if (out.length >= 5) break;
  }
  while (out.length > 1 && /^#{1,6} |:$/.test(out.at(-1))) out.pop(); // nothing that only announces what follows
  return { text: out.join('\n\n'), more: out.length < whole.length };
}
