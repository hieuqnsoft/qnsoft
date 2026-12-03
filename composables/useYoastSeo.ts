import { toValue, type MaybeRefOrGetter } from 'vue'
import type { YoastHeadJson } from '~/types/api'

export interface FallbackSeo {
  title?: string
  description?: string
  image?: string
  imageAlt?: string
  url?: string
  type?: 'website' | 'article'
  noindex?: boolean
  publishedTime?: string
  modifiedTime?: string
  author?: string
}

const DEFAULT_TITLE = 'QNSOFT | Thiết Kế Website Chuẩn SEO, Lập Trình Web App & Giải Pháp Số'
const DEFAULT_DESCRIPTION =
  'Công ty TNHH Công nghệ QNSOFT tại Quy Nhơn — Thiết kế website chuẩn SEO, lập trình Web App, quảng cáo trực tuyến và Content Marketing. 300+ dự án đã bàn giao.'
const DEFAULT_OG_IMAGE_PATH = '/assets/projects/goldenlife.png'

function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '')
}

function toAbsoluteUrl(value: string, siteUrl: string): string {
  if (!value) return `${siteUrl}${DEFAULT_OG_IMAGE_PATH}`
  if (/^https?:\/\//i.test(value)) return value
  const path = value.startsWith('/') ? value : `/${value}`
  return `${siteUrl}${path}`
}

function rewriteBackendUrl(url: string, apiBase: string, siteUrl: string): string {
  if (!url) return url
  // Keep WordPress media assets pointing to the backend host
  if (url.includes('/wp-content/uploads/')) return url
  if (apiBase && url.startsWith(apiBase)) {
    return `${siteUrl}${url.slice(apiBase.length)}`
  }
  return url
}

function rewriteSchemaDomain(node: unknown, apiBase: string, siteUrl: string): unknown {
  if (typeof node === 'string') {
    return rewriteBackendUrl(node, apiBase, siteUrl)
  }
  if (Array.isArray(node)) {
    return node.map((item) => rewriteSchemaDomain(item, apiBase, siteUrl))
  }
  if (node && typeof node === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(node)) {
      out[k] = rewriteSchemaDomain(v, apiBase, siteUrl)
    }
    return out
  }
  return node
}

/**
 * Reactive composable to inject Yoast SEO metadata, canonical URL, Open Graph,
 * Twitter Card, and sanitized Schema.org JSON-LD into Nuxt SSR & Client.
 */
export const useYoastSeo = (
  yoastInput?: MaybeRefOrGetter<YoastHeadJson | null | undefined>,
  fallbackInput?: MaybeRefOrGetter<FallbackSeo | undefined>
) => {
  const route = useRoute()
  const runtimeConfig = useRuntimeConfig()

  const siteUrl = stripTrailingSlash(runtimeConfig.public.siteUrl || 'https://qnsoft.vn')
  const apiBase = stripTrailingSlash(runtimeConfig.public.apiBase || 'https://cms.qnsoft.vn')

  const resolved = computed(() => {
    const yoast = toValue(yoastInput)
    const fallback = toValue(fallbackInput)

    const cleanPath = route.path === '/' ? '/' : route.path.replace(/\/+$/, '')
    const currentUrl = fallback?.url
      ? toAbsoluteUrl(fallback.url, siteUrl)
      : `${siteUrl}${cleanPath}`

    const title = yoast?.title || fallback?.title || DEFAULT_TITLE
    const description = yoast?.description || fallback?.description || DEFAULT_DESCRIPTION

    const rawCanonical = yoast?.canonical
      ? rewriteBackendUrl(yoast.canonical, apiBase, siteUrl)
      : currentUrl
    const canonical = rawCanonical === `${siteUrl}/` ? `${siteUrl}/` : stripTrailingSlash(rawCanonical)

    const ogType = (yoast?.og_type || fallback?.type || 'website') as 'website' | 'article'
    const ogTitle = yoast?.og_title || title
    const ogDescription = yoast?.og_description || description
    const ogUrl = yoast?.og_url
      ? stripTrailingSlash(rewriteBackendUrl(yoast.og_url, apiBase, siteUrl))
      : canonical

    let rawImage = fallback?.image || DEFAULT_OG_IMAGE_PATH
    if (yoast?.og_image && yoast.og_image.length > 0 && yoast.og_image[0]?.url) {
      rawImage = yoast.og_image[0].url
    }
    const ogImage = toAbsoluteUrl(rawImage, siteUrl)
    const ogImageAlt = fallback?.imageAlt || ogTitle

    const twitterCard = (yoast?.twitter_card || 'summary_large_image') as 'summary_large_image' | 'summary'
    const twitterTitle = yoast?.twitter_title || ogTitle
    const twitterDescription = yoast?.twitter_description || ogDescription
    const twitterImage = toAbsoluteUrl(yoast?.twitter_image || ogImage, siteUrl)

    let robotsContent = fallback?.noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

    if (!fallback?.noindex && yoast?.robots) {
      const idx = typeof yoast.robots === 'object' && 'index' in yoast.robots ? yoast.robots.index : 'index'
      const flw = typeof yoast.robots === 'object' && 'follow' in yoast.robots ? yoast.robots.follow : 'follow'
      robotsContent = `${idx}, ${flw}`
    }

    const schema = yoast?.schema ? rewriteSchemaDomain(yoast.schema, apiBase, siteUrl) : null

    return {
      title,
      description,
      canonical,
      robotsContent,
      ogLocale: yoast?.og_locale || 'vi_VN',
      ogType,
      ogTitle,
      ogDescription,
      ogUrl,
      ogSiteName: yoast?.og_site_name || 'QNSOFT',
      ogImage,
      ogImageAlt,
      twitterCard,
      twitterTitle,
      twitterDescription,
      twitterImage,
      articlePublishedTime: yoast?.article_published_time || fallback?.publishedTime,
      articleModifiedTime: yoast?.article_modified_time || fallback?.modifiedTime,
      articleAuthor: yoast?.article_author
        ? [yoast.article_author]
        : fallback?.author
          ? [fallback.author]
          : undefined,
      schema,
    }
  })

  useSeoMeta({
    title: () => resolved.value.title,
    description: () => resolved.value.description,
    robots: () => resolved.value.robotsContent,
    ogLocale: () => resolved.value.ogLocale,
    ogType: () => resolved.value.ogType,
    ogTitle: () => resolved.value.ogTitle,
    ogDescription: () => resolved.value.ogDescription,
    ogUrl: () => resolved.value.ogUrl,
    ogSiteName: () => resolved.value.ogSiteName,
    ogImage: () => resolved.value.ogImage,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => resolved.value.ogImageAlt,
    twitterCard: () => resolved.value.twitterCard,
    twitterTitle: () => resolved.value.twitterTitle,
    twitterDescription: () => resolved.value.twitterDescription,
    twitterImage: () => resolved.value.twitterImage,
    articlePublishedTime: () => resolved.value.articlePublishedTime,
    articleModifiedTime: () => resolved.value.articleModifiedTime,
    articleAuthor: () => resolved.value.articleAuthor,
  })

  useHead(() => {
    const links: Array<Record<string, string>> = [
      { key: 'canonical', rel: 'canonical', href: resolved.value.canonical },
    ]
    const scripts: Array<Record<string, string>> = []
    if (resolved.value.schema) {
      scripts.push({
        key: 'yoast-schema',
        type: 'application/ld+json',
        innerHTML: JSON.stringify(resolved.value.schema),
      })
    }
    return {
      link: links,
      ...(scripts.length ? { script: scripts } : {}),
    }
  })
}

/**
 * Shorthand composable for static/service pages without Yoast payloads.
 * Automatically provides canonical, Open Graph, Twitter Card, and robots meta.
 */
export const usePageSeo = (options: MaybeRefOrGetter<FallbackSeo>) => {
  useYoastSeo(null, options)
}
