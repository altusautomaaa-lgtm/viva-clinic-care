import type { Database } from '@/integrations/supabase/types';

export type Post = Database['public']['Tables']['posts']['Row'];

const TZ = 'America/Sao_Paulo';

export function formatDate(iso: string | null, long = false): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: long ? 'numeric' : '2-digit',
    month: long ? 'long' : 'short',
    year: 'numeric',
    timeZone: TZ,
  });
}

export function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function readingTime(body: string): number {
  const words = plainText(body).split(' ').filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function slugify(value: string): string {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

const BLOCK_TAGS = /<\/?(p|h[1-6]|ul|ol|li|blockquote|div|table|figure)\b/i;

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function inline(value: string): string {
  return escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
    );
}

/** Plain text written in the admin ("paragraphs separated by blank lines") becomes HTML. */
function textToHtml(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .trim()
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split('\n');
      const first = lines[0] ?? '';
      if (/^#{1,3}\s+/.test(first)) {
        const rest = lines.slice(1).join(' ').trim();
        return `<h2>${inline(first.replace(/^#{1,3}\s+/, ''))}</h2>${rest ? `<p>${inline(rest)}</p>` : ''}`;
      }
      if (lines.every((l) => /^[-*•]\s+/.test(l))) {
        return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^[-*•]\s+/, ''))}</li>`).join('')}</ul>`;
      }
      if (/^>\s?/.test(first)) {
        return `<blockquote><p>${inline(lines.map((l) => l.replace(/^>\s?/, '')).join(' '))}</p></blockquote>`;
      }
      return `<p>${inline(lines.join(' '))}</p>`;
    })
    .join('');
}

/** Removes active content. Posts are written by admins only; this is defense in depth. */
function sanitize(html: string): string {
  return html
    .replace(/<(script|style|iframe|object|embed|form)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<\/?(script|style|iframe|object|embed|form|link|meta)\b[^>]*>/gi, '')
    .replace(/\s+on\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"');
}

export type TocItem = { id: string; text: string };

/** Returns safe HTML (h2 with ids for anchors) and the table of contents. */
export function prepareBody(body: string): { html: string; toc: TocItem[] } {
  const source = BLOCK_TAGS.test(body) ? body : textToHtml(body);
  // The page already shows the standard "informational content" notice; drop a duplicate closing line.
  const safe = sanitize(source).replace(/<p>\s*<em>[^<]*(informativ|não substitui)[^<]*<\/em>\s*<\/p>\s*$/i, '');
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const html = safe.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (_match, attrs: string, inner: string) => {
    const text = plainText(inner);
    let id = slugify(text) || `secao-${toc.length + 1}`;
    while (used.has(id)) id = `${id}-${toc.length + 1}`;
    used.add(id);
    toc.push({ id, text });
    const cleanAttrs = attrs.replace(/\sid\s*=\s*("[^"]*"|'[^']*')/i, '');
    return `<h2${cleanAttrs} id="${id}">${inner}</h2>`;
  });
  return { html, toc };
}
