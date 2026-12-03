import { toValue, type MaybeRefOrGetter } from 'vue'

export interface BreadcrumbItem {
  name: string
  path: string
}

export interface FaqSchemaItem {
  question: string
  answer: string
}

export interface ServiceSchemaOptions {
  name: string
  description: string
  serviceType?: string
  areaServed?: string | string[]
  lowPrice?: string
  highPrice?: string
}

export interface ArticleSchemaOptions {
  headline: string
  description: string
  image?: string
  datePublished?: string
  dateModified?: string
  authorName?: string
  path: string
}

const getSiteUrl = () => {
  const runtimeConfig = useRuntimeConfig()
  return (runtimeConfig.public.siteUrl || 'https://qnsoft.vn').replace(/\/+$/, '')
}

const toAbs = (pathOrUrl: string, siteUrl: string) => {
  if (!pathOrUrl) return `${siteUrl}/`
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const p = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${siteUrl}${p}`
}

/**
 * Global Organization / LocalBusiness + WebSite JSON-LD injected once in app.vue
 */
export const useSiteSchema = () => {
  const siteUrl = getSiteUrl()

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
        '@id': `${siteUrl}/#organization`,
        name: 'Công ty TNHH Công nghệ QNSOFT',
        alternateName: 'QNSOFT',
        url: `${siteUrl}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/assets/logo-qnsoft.svg`,
        },
        image: `${siteUrl}/assets/projects/goldenlife.png`,
        telephone: '+84-902-599-444',
        email: 'info@qnsoft.vn',
        taxID: '4101597485',
        priceRange: '6.000.000₫ - 9.000.000₫+',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '182 Hai Bà Trưng',
          addressLocality: 'Quy Nhơn',
          addressRegion: 'Bình Định',
          addressCountry: 'VN',
        },
        areaServed: [
          { '@type': 'City', name: 'Quy Nhơn' },
          { '@type': 'AdministrativeArea', name: 'Gia Lai' },
          { '@type': 'Country', name: 'Việt Nam' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '08:00',
            closes: '17:30',
          },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+84-902-599-444',
          contactType: 'customer service',
          areaServed: 'VN',
          availableLanguage: ['Vietnamese'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'QNSOFT — Thiết kế Website chuẩn SEO & Giải pháp số',
        publisher: { '@id': `${siteUrl}/#organization` },
        inLanguage: 'vi-VN',
      },
    ],
  }

  useHead({
    script: [
      {
        key: 'schema-site-org',
        type: 'application/ld+json',
        innerHTML: JSON.stringify(graph),
      },
    ],
  })
}

export const useBreadcrumbSchema = (itemsInput: MaybeRefOrGetter<BreadcrumbItem[]>) => {
  const siteUrl = getSiteUrl()

  useHead(() => {
    const items = toValue(itemsInput) || []
    if (!items.length) return {}

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: toAbs(item.path, siteUrl),
      })),
    }

    return {
      script: [
        {
          key: 'schema-breadcrumb',
          type: 'application/ld+json',
          innerHTML: JSON.stringify(schema),
        },
      ],
    }
  })
}

export const useServiceSchema = (optionsInput: MaybeRefOrGetter<ServiceSchemaOptions>) => {
  const siteUrl = getSiteUrl()

  useHead(() => {
    const opt = toValue(optionsInput)
    const areas = opt.areaServed
      ? Array.isArray(opt.areaServed)
        ? opt.areaServed
        : [opt.areaServed]
      : ['Quy Nhơn', 'Gia Lai', 'Việt Nam']

    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: opt.name,
      description: opt.description,
      serviceType: opt.serviceType || opt.name,
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: areas.map((name) => ({ '@type': 'Place', name })),
    }

    if (opt.lowPrice) {
      schema.offers = {
        '@type': 'AggregateOffer',
        priceCurrency: 'VND',
        lowPrice: opt.lowPrice,
        ...(opt.highPrice ? { highPrice: opt.highPrice } : {}),
      }
    }

    return {
      script: [
        {
          key: 'schema-service',
          type: 'application/ld+json',
          innerHTML: JSON.stringify(schema),
        },
      ],
    }
  })
}

export const useArticleSchema = (optionsInput: MaybeRefOrGetter<ArticleSchemaOptions | null>) => {
  const siteUrl = getSiteUrl()

  useHead(() => {
    const opt = toValue(optionsInput)
    if (!opt) return {}

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: opt.headline,
      description: opt.description,
      image: [toAbs(opt.image || '/assets/projects/goldenlife.png', siteUrl)],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': toAbs(opt.path, siteUrl),
      },
      author: {
        '@type': 'Organization',
        name: opt.authorName || 'Công ty TNHH Công nghệ QNSOFT',
        url: `${siteUrl}/`,
      },
      publisher: { '@id': `${siteUrl}/#organization` },
      ...(opt.datePublished ? { datePublished: opt.datePublished } : {}),
      ...(opt.dateModified || opt.datePublished ? { dateModified: opt.dateModified || opt.datePublished } : {}),
      inLanguage: 'vi-VN',
    }

    return {
      script: [
        {
          key: 'schema-article',
          type: 'application/ld+json',
          innerHTML: JSON.stringify(schema),
        },
      ],
    }
  })
}

export const useFaqSchema = (faqsInput: MaybeRefOrGetter<FaqSchemaItem[]>) => {
  useHead(() => {
    const faqs = (toValue(faqsInput) || []).filter((f) => f.question && f.answer)
    if (!faqs.length) return {}

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question.replace(/<[^>]*>/g, '').trim(),
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim(),
        },
      })),
    }

    return {
      script: [
        {
          key: 'schema-faq',
          type: 'application/ld+json',
          innerHTML: JSON.stringify(schema),
        },
      ],
    }
  })
}
