/**
 * Security utilities for safely rendering student HTML inside a sandboxed preview
 * and preventing XSS, script injection, or unsafe URL schemes.
 */

const DANGEROUS_TAGS_REGEX = /<\s*(script|iframe|object|embed|applet|base|meta\s+http-equiv\s*=\s*["']?refresh)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>|<\s*(script|iframe|object|embed|applet|base)[^>]*\/?>/gi;
const INLINE_EVENT_REGEX = /\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;
const JAVASCRIPT_URI_REGEX = /(href|src|action)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html):[^"']*\2/gi;

export function sanitizePreviewHtml(rawHtml: string): string {
  const cleaned = rawHtml
    .replace(DANGEROUS_TAGS_REGEX, '<!-- [WebCraft Security] บล็อกแท็กที่ไม่อนุญาตในโหมดฝึกหัด -->')
    .replace(INLINE_EVENT_REGEX, '')
    .replace(JAVASCRIPT_URI_REGEX, '$1="#"');

  const baseStyle = `
    <style>
      body {
        font-family: "IBM Plex Sans Thai", system-ui, -apple-system, sans-serif;
        color: #18181B;
        line-height: 1.65;
        padding: 20px;
        margin: 0;
        background: #ffffff;
      }
      img { max-width: 100%; height: auto; border-radius: 8px; }
      table { border-collapse: collapse; width: 100%; margin: 12px 0; }
      th, td { border: 1.5px solid #18181B; padding: 8px 12px; text-align: left; }
      th { background-color: #F3EFE6; font-weight: 600; }
      a { color: #2554C7; text-decoration: underline; }
      hr { border: none; border-top: 2px solid #E4E4E7; margin: 16px 0; }
    </style>
  `;

  if (/<head[^>]*>/i.test(cleaned)) {
    return cleaned.replace(/<head[^>]*>/i, (match) => `${match}\n${baseStyle}`);
  }
  return `<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8" />${baseStyle}</head><body>${cleaned}</body></html>`;
}

export function parseStudentHtml(rawHtml: string): Document {
  const parser = new DOMParser();
  return parser.parseFromString(rawHtml, 'text/html');
}

export interface DomTreeNode {
  tag: string;
  attrs: string[];
  textPreview?: string;
  children: DomTreeNode[];
}

export function extractDomTree(rawHtml: string, maxDepth = 4): DomTreeNode | null {
  try {
    const doc = parseStudentHtml(rawHtml);
    const walk = (el: Element, depth: number): DomTreeNode => {
      const attrs = Array.from(el.attributes)
        .slice(0, 3)
        .map((a) => `${a.name}="${a.value.slice(0, 22)}${a.value.length > 22 ? '…' : ''}"`);

      const directText = Array.from(el.childNodes)
        .filter((n) => n.nodeType === Node.TEXT_NODE)
        .map((n) => n.textContent?.trim() ?? '')
        .join(' ')
        .trim();

      const children =
        depth < maxDepth
          ? Array.from(el.children)
              .slice(0, 12)
              .map((child) => walk(child, depth + 1))
          : [];

      return {
        tag: el.tagName.toLowerCase(),
        attrs,
        textPreview: directText ? directText.slice(0, 28) + (directText.length > 28 ? '…' : '') : undefined,
        children,
      };
    };

    return doc.documentElement ? walk(doc.documentElement, 0) : null;
  } catch {
    return null;
  }
}
