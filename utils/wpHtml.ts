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

/**
 * Format WordPress date (ISO `YYYY-MM-DD...` or `D/M/YYYY`) reliably to `DD/MM/YYYY`
 * without ever mis-parsing Vietnamese `D/M/YYYY` as US `MM/DD/YYYY`.
 */
export function formatWpDate(raw?: string | null, fallback = ''): string {
  if (!raw) return fallback
  const trimmed = String(raw).trim()

  // 1. ISO 8601 / MySQL datetime: YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss or YYYY-MM-DD HH:mm:ss
  const iso = trimmed.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)
  if (iso) {
    const [, y, m, d] = iso
    return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`
  }

  // 2. Vietnamese D/M/YYYY or DD/MM/YYYY
  const vn = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (vn) {
    const [, d, m, y] = vn
    return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`
  }

  const parsed = new Date(trimmed)
  if (Number.isNaN(parsed.getTime())) return trimmed
  const dd = String(parsed.getDate()).padStart(2, '0')
  const mm = String(parsed.getMonth() + 1).padStart(2, '0')
  const yyyy = parsed.getFullYear()
  return `${dd}/${mm}/${yyyy}`
}

/**
 * Convert WordPress date to valid ISO `YYYY-MM-DD` for `<time datetime>` attributes.
 */
export function toIsoDateString(raw?: string | null, fallback = ''): string {
  if (!raw) return fallback
  const trimmed = String(raw).trim()
  const iso = trimmed.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)
  if (iso) {
    const [, y, m, d] = iso
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
  }
  const vn = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (vn) {
    const [, d, m, y] = vn
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
  }
  return fallback
}
