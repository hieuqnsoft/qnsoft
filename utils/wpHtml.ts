const NAMED_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&apos;': "'",
  '&nbsp;': ' ',
  '&ndash;': '–',
  '&mdash;': '—',
  '&hellip;': '…',
  '&lsquo;': '‘',
  '&rsquo;': '’',
  '&ldquo;': '“',
  '&rdquo;': '”',
  '&middot;': '·',
}

export function extractRawHtml(raw?: string | { rendered?: string } | null): string {
  if (!raw) return ''
  return typeof raw === 'string' ? raw : raw.rendered || ''
}

/**
 * Decode named & numeric HTML entities (SSR-safe, no DOM required).
 */
export function decodeHtmlEntities(input: string): string {
  if (!input) return ''
  return input
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&[a-zA-Z]+;/g, (entity) => NAMED_ENTITIES[entity] ?? entity)
}

/**
 * Plain decoded text for SEO <title>, meta descriptions, alt attributes, and search.
 */
export function toPlainText(raw?: string | { rendered?: string } | null): string {
  const str = extractRawHtml(raw)
  if (!str) return ''
  const withoutTags = str.replace(/<[^>]*>?/gm, ' ')
  return decodeHtmlEntities(withoutTags).replace(/\s+/g, ' ').trim()
}

/**
 * Clean inline HTML for rendering titles & short excerpts via v-html:
 * - Unwraps single outer <p>...</p> added by WordPress wpautop
 * - Preserves inline tags (<strong>, <em>, <span>, <br>) & HTML entities
 */
export function toInlineHtml(raw?: string | { rendered?: string } | null): string {
  let str = extractRawHtml(raw).trim()
  if (!str) return ''
  // Unwrap single outer <p>...</p> so v-html inside <p> or <h3> stays valid HTML
  const singleP = str.match(/^<p\b[^>]*>([\s\S]*?)<\/p>$/i)
  if (singleP && !/<p\b/i.test(singleP[1])) {
    str = singleP[1].trim()
  }
  return str
}
