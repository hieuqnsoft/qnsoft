export interface YoastImage {
  url: string
  width?: number
  height?: number
  type?: string
}

export interface YoastRobots {
  index?: 'index' | 'noindex' | string
  follow?: 'follow' | 'nofollow' | string
  'max-snippet'?: string
  'max-image-preview'?: string
  'max-video-preview'?: string
}

export interface YoastHeadJson {
  title?: string
  description?: string
  robots?: YoastRobots | Record<string, string>
  canonical?: string
  og_locale?: string
  og_type?: string
  og_title?: string
  og_description?: string
  og_url?: string
  og_site_name?: string
  article_published_time?: string
  article_modified_time?: string
  article_author?: string
  og_image?: YoastImage[]
  twitter_card?: string
  twitter_title?: string
  twitter_description?: string
  twitter_image?: string
  twitter_misc?: Record<string, string>
  schema?: Record<string, any>
}

export interface BrandingConfig {
  site_name: string
  slogan: string
  logo: string | null
  logo_dark: string | null
  favicon: string | null
}

export interface ContactConfig {
  company_name: string
  hotline: string
  hotline_technical: string
  email: string
  address: string
  working_hours: string
}

export interface HeaderConfig {
  cta_text: string
  cta_link: string
}

export interface FooterSocials {
  facebook: string
  zalo: string
  youtube: string
  twitter: string
  linkedin: string
}

export interface FooterConfig {
  about: string
  copyright: string
  socials: FooterSocials
}

export interface ZaloBannerItem {
  image: string
  title: string
  link: string
}

export interface ZaloAppConfig {
  oa_id: string
  app_id: string
  banners: ZaloBannerItem[]
}

export interface HeroStat {
  icon: string
  title: string
  desc: string
}

export interface HeroConfig {
  badge: string
  title: string
  subtitle: string
  stats: HeroStat[]
}

export interface WhyUsItem {
  icon: string
  title: string
  desc: string
}

export interface SiteConfig {
  branding: BrandingConfig
  contact: ContactConfig
  header: HeaderConfig
  footer: FooterConfig
  zalo_app: ZaloAppConfig
  hero: HeroConfig
  why_us: WhyUsItem[]
}

export interface MenuItem {
  id: number
  title: string
  url: string
  slug: string
  icon?: string
  target?: string
  children?: MenuItem[]
}

export interface ServiceScf {
  icon_name?: string
  badge_text?: string
  starting_price?: string
  tag?: string
  accent_color?: string
  title_prefix?: string
  title_highlight?: string
  pain_point?: string
  solution?: string
  features_list?: Array<{ feature_text: string }>
  commitments_list?: Array<{ title: string; description: string }>
  cta_text?: string
  cta_note?: string
}

export interface ServiceItem {
  id: number
  slug: string
  page_template?: string
  menu_order?: number
  title: { rendered: string } | string
  excerpt?: { rendered: string } | string
  content?: { rendered: string } | string
  featured_image?: {
    id: number
    full: string
    medium: string
    thumbnail: string
    alt: string
  } | null
  scf?: ServiceScf
  yoast_head_json?: YoastHeadJson
}

export interface ProjectScf {
  category_type?: 'webapp' | 'zalo' | 'ecom' | 'website' | string
  client_name?: string
  project_url?: string
  tech_stack?: string
  price_range?: string
}

export interface ProjectItem {
  id: number
  slug: string
  title: { rendered: string } | string
  excerpt?: { rendered: string } | string
  content?: { rendered: string } | string
  featured_image?: {
    id: number
    full: string
    medium: string
    thumbnail: string
    alt: string
  } | null
  scf?: ProjectScf
  yoast_head_json?: YoastHeadJson
  categories?: number[]
  categories_detail?: Array<{ id: number; name: string; slug: string }>
}

export interface PostItem {
  id: number
  slug: string
  date: string
  title: { rendered: string } | string
  excerpt?: { rendered: string } | string
  content?: { rendered: string } | string
  featured_image?: {
    id: number
    full: string
    medium: string
    thumbnail: string
    alt: string
  } | null
  categories_detail?: Array<{ id: number; name: string; slug: string }>
  author_info?: { id: number; name: string; avatar: string }
  yoast_head_json?: YoastHeadJson
}

export interface SingleResponse {
  id: number
  title: string
  slug: string
  content: string
  excerpt: string
  date: string
  featured_image?: {
    id: number
    full: string
    medium: string
    thumbnail: string
    alt: string
  } | null
  scf?: Record<string, any>
  yoast_head?: string
  yoast_head_json?: YoastHeadJson
}

export interface LeadPayload {
  name: string
  phone: string
  service?: string
  source?: string
  note?: string
  estimated_price?: string
  selected_features?: string
}

export interface LeadResponse {
  success: boolean
  message: string
  lead_id?: number
}
