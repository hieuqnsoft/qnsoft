/**
 * Optimizes <img> tags embedded inside WordPress HTML content rendered via v-html:
 * - Preserves existing alt, width, height, class, srcset, sizes attributes from WordPress
 * - Adds loading="lazy" and decoding="async" to below-the-fold images (optionally skipping the first image if eagerFirst=true)
 * - Ensures alt="" fallback exists if missing for accessibility
 * - SSR-safe (pure regex, no DOMParser required)
 */
export function optimizeWpHtml(
  raw?: string | { rendered?: string } | null,
  options?: { eagerFirst?: boolean }
): string {
  if (!raw) return ''
  const html = typeof raw === 'string' ? raw : raw.rendered || ''
  if (!html) return ''

  let imgIndex = 0
  return html.replace(/<img\b([^>]*?)(\s*\/?)>/gi, (_match, rawAttrs: string, closing: string) => {
    const isFirst = imgIndex === 0
    imgIndex += 1

    let attrs = rawAttrs

    // 1. loading attribute
    if (!/\bloading\s*=/i.test(attrs)) {
      if (options?.eagerFirst && isFirst) {
        attrs += ' loading="eager" fetchpriority="high"'
      } else {
        attrs += ' loading="lazy"'
      }
    }

    // 2. decoding attribute
    if (!/\bdecoding\s*=/i.test(attrs)) {
      attrs += ' decoding="async"'
    }

    // 3. Ensure alt attribute exists without overwriting WordPress alt
    if (!/\balt\s*=/i.test(attrs)) {
      attrs += ' alt=""'
    }

    return `<img${attrs}${closing}>`
  })
}
