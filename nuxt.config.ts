// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  ssr: true, // Server-Side Rendering enabled
  features: {
    inlineStyles: true
  },
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxt/image',
    '@nuxt/fonts'
  ],
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700, 800],
      styles: ['normal'],
      subsets: ['vietnamese', 'latin']
    },
    families: [
      {
        name: 'Be Vietnam Pro',
        provider: 'google',
        weights: [400, 500, 600, 700, 800],
        styles: ['normal'],
        subsets: ['vietnamese', 'latin']
      }
    ]
  },
  image: {
    format: ['avif', 'webp'],
    quality: 75,
    domains: [
      'cms.qnsoft.vn',
      'qnsoft.vn',
      'thietkewebquynhon.com',
      'backend.test',
      'images.unsplash.com',
      'secure.gravatar.com'
    ],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536
    }
  },
  css: [
    '~/assets/css/main.css',
    '~/assets/css/qnsoft.css'
  ],
  app: {
    head: {
      htmlAttrs: {
        lang: 'vi'
      },
      title: 'QNSOFT | Thiết Kế Website Chuẩn SEO, Lập Trình Web App & Giải Pháp Số',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Công ty TNHH Công nghệ QNSOFT — Thiết kế website chuẩn SEO, lập trình Web App quản lý, quảng cáo trực tuyến và Content Marketing. 300+ dự án đã bàn giao.' },
        { name: 'theme-color', content: '#5AB987' },
        { property: 'og:site_name', content: 'QNSOFT' },
        { property: 'og:locale', content: 'vi_VN' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/favicon.svg' }
      ]
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml'],
      failOnError: false
    }
  },
  runtimeConfig: {
    inetApiKey: process.env.INET_API_KEY || '833B0F52569584E8342C6C2A0826486DFCB0FCBD',
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://cms.qnsoft.vn',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://qnsoft.vn'
    }
  }
})
