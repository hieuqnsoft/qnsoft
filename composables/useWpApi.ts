import type { SiteConfig, MenuItem, ServiceItem, ProjectItem, PostItem, SingleResponse, LeadPayload, LeadResponse } from '~/types/api'
import { DEFAULT_CONFIG, DEFAULT_MENU, DEFAULT_SERVICES, DEFAULT_PROJECTS, DEFAULT_POSTS } from '~/constants/defaults'

export const useWpApi = () => {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase || 'https://cms.qnsoft.vn'

  /**
   * Fetch Site Configuration dynamically from WordPress Options
   */
  const getConfig = async (): Promise<SiteConfig> => {
    try {
      const res = await $fetch<{ success: boolean; data: SiteConfig }>(`${apiBase}/wp-json/qnsoft/v1/config`, {
        timeout: 5000
      })
      if (res && res.data) {
        return {
          ...DEFAULT_CONFIG,
          ...res.data,
          branding: { ...DEFAULT_CONFIG.branding, ...(res.data.branding || {}) },
          contact: { ...DEFAULT_CONFIG.contact, ...(res.data.contact || {}) },
          header: { ...DEFAULT_CONFIG.header, ...(res.data.header || {}) },
          footer: { ...DEFAULT_CONFIG.footer, ...(res.data.footer || {}) },
          zalo_app: { ...DEFAULT_CONFIG.zalo_app, ...(res.data.zalo_app || {}) },
          hero: { ...DEFAULT_CONFIG.hero, ...(res.data.hero || {}) },
          why_us: res.data.why_us && res.data.why_us.length ? res.data.why_us : DEFAULT_CONFIG.why_us
        }
      }
      return DEFAULT_CONFIG
    } catch (e) {
      console.warn('Failed to fetch config from WordPress, using defaults:', e)
      return DEFAULT_CONFIG
    }
  }

  /**
   * Normalize URLs: if a URL points to the backend API origin (e.g. http://backend.test/gioi-thieu/),
   * strip the domain and keep only the relative path (e.g. /gioi-thieu).
   */
  const cleanMenuUrl = (url?: string): string => {
    if (!url) return '/'
    let clean = url.trim()

    // 1. Remove configured API Base if prefix matches
    if (apiBase && clean.startsWith(apiBase)) {
      clean = clean.slice(apiBase.length)
    }

    // 2. Remove common local backend domains if matching
    const knownBackends = ['https://cms.qnsoft.vn', 'http://cms.qnsoft.vn', 'http://backend.test', 'https://backend.test', 'http://localhost:8000', 'https://localhost:8000']
    for (const b of knownBackends) {
      if (clean.startsWith(b)) {
        clean = clean.slice(b.length)
        break
      }
    }

    // 3. If it starts with http/https, check if host matches apiBase host
    try {
      if (clean.startsWith('http://') || clean.startsWith('https://')) {
        const u = new URL(clean)
        const apiU = new URL(apiBase)
        if (u.host === apiU.host || u.host === 'cms.qnsoft.vn' || u.host === 'backend.test') {
          clean = u.pathname + u.search + u.hash
        }
      }
    } catch {}

    // 4. Ensure proper relative path format for internal links
    if (!clean.startsWith('http://') && !clean.startsWith('https://') && !clean.startsWith('mailto:') && !clean.startsWith('tel:') && !clean.startsWith('#')) {
      if (!clean.startsWith('/')) {
        clean = '/' + clean
      }
      if (clean.length > 1 && clean.endsWith('/')) {
        clean = clean.slice(0, -1)
      }
    }

    return clean || '/'
  }

  const cleanMenuItems = (items: MenuItem[]): MenuItem[] => {
    return items.map(item => ({
      ...item,
      url: cleanMenuUrl(item.url),
      children: item.children && item.children.length > 0 ? cleanMenuItems(item.children) : []
    }))
  }

  /**
   * Fetch Navigation Menu dynamically
   */
  const getMenu = async (location = 'primary_menu'): Promise<MenuItem[]> => {
    try {
      const res = await $fetch<{ location: string; items: MenuItem[] }>(`${apiBase}/wp-json/qnsoft/v1/menus/${location}`, {
        timeout: 5000
      })
      if (res && res.items && res.items.length > 0) {
        return cleanMenuItems(res.items)
      }
      return cleanMenuItems(DEFAULT_MENU)
    } catch {
      return cleanMenuItems(DEFAULT_MENU)
    }
  }

  /**
   * Fetch Services dynamically from WordPress Service Pages
   */
  const getServices = async (): Promise<ServiceItem[]> => {
    try {
      // 1. Try custom QNSOFT service pages endpoint
      const res = await $fetch<any[]>(`${apiBase}/wp-json/qnsoft/v1/services`, {
        timeout: 5000
      })
      if (Array.isArray(res) && res.length > 0) {
        return res.map(item => {
          const scf = item.scf || item.acf || {}
          return {
            id: item.id,
            slug: item.slug,
            page_template: item.page_template || '',
            menu_order: item.menu_order ?? 0,
            title: item.title?.rendered || item.title || '',
            excerpt: item.excerpt?.rendered || item.excerpt || '',
            content: item.content?.rendered || item.content || '',
            featured_image: item.featured_image || null,
            scf: {
              icon_name: scf.icon_name || 'monitor',
              badge_text: scf.badge_text || '',
              starting_price: scf.starting_price || '',
              tag: scf.tag || '',
              accent_color: scf.accent_color || '',
              title_prefix: scf.title_prefix || '',
              title_highlight: scf.title_highlight || '',
              pain_point: scf.pain_point || '',
              solution: scf.solution || '',
              features_list: Array.isArray(scf.features_list) ? scf.features_list : [],
              commitments_list: Array.isArray(scf.commitments_list) ? scf.commitments_list : [],
              cta_text: scf.cta_text || '',
              cta_note: scf.cta_note || ''
            },
            yoast_head_json: item.yoast_head_json || null
          }
        })
      }

      // 2. Fallback to standard pages REST API
      const pagesRes = await $fetch<any[]>(`${apiBase}/wp-json/wp/v2/pages?per_page=50`, {
        timeout: 5000
      })
      if (Array.isArray(pagesRes) && pagesRes.length > 0) {
        const servicePages = pagesRes.filter(p => p.template && p.template.includes('service'))
        if (servicePages.length > 0) {
          return servicePages.map(item => {
            const scf = item.scf || item.acf || {}
            return {
              id: item.id,
              slug: item.slug,
              page_template: item.template || '',
              menu_order: item.menu_order ?? 0,
              title: item.title?.rendered || item.title || '',
              excerpt: item.excerpt?.rendered || item.excerpt || '',
              content: item.content?.rendered || item.content || '',
              featured_image: item.featured_image || null,
              scf: {
                icon_name: scf.icon_name || 'monitor',
                badge_text: scf.badge_text || '',
                starting_price: scf.starting_price || '',
                tag: scf.tag || '',
                accent_color: scf.accent_color || '',
                title_prefix: scf.title_prefix || '',
                title_highlight: scf.title_highlight || '',
                pain_point: scf.pain_point || '',
                solution: scf.solution || '',
                features_list: Array.isArray(scf.features_list) ? scf.features_list : [],
                commitments_list: Array.isArray(scf.commitments_list) ? scf.commitments_list : [],
                cta_text: scf.cta_text || '',
                cta_note: scf.cta_note || ''
              },
              yoast_head_json: item.yoast_head_json || null
            }
          })
        }
      }

      return DEFAULT_SERVICES
    } catch {
      return DEFAULT_SERVICES
    }
  }

  /**
   * Fetch Projects dynamically from CPT 'projects'
   */
  const getProjects = async (): Promise<ProjectItem[]> => {
    try {
      const res = await $fetch<any[]>(`${apiBase}/wp-json/wp/v2/projects?per_page=20`, {
        timeout: 5000
      })
      if (Array.isArray(res) && res.length > 0) {
        return res.map(item => {
          const scf = item.scf || item.acf || {}
          const rawTitle = typeof item.title === 'string' ? item.title : (item.title?.rendered || '')
          const rawExcerpt = typeof item.excerpt === 'string' ? item.excerpt : (item.excerpt?.rendered || '')
          const rawContent = typeof item.content === 'string' ? item.content : (item.content?.rendered || '')
          const cleanExcerpt = rawExcerpt.replace(/<[^>]*>?/gm, '').replace(/&[a-z0-9]+;/gi, ' ').trim()
          const cleanContent = rawContent.replace(/<[^>]*>?/gm, '').replace(/&[a-z0-9]+;/gi, ' ').trim()
          const title = rawTitle || 'Dự án QNSOFT'
          const client = scf.client_name || 'Khách hàng QNSOFT'
          const tech = scf.tech_stack || (scf.category_type === 'zalo' ? 'Zalo Mini App, Vue 3' : scf.category_type === 'webapp' ? 'Web App, Laravel API' : 'Website Chuẩn SEO, Vue.js')
          const fallbackDesc = `Dự án ${title} triển khai cho ${client}, ứng dụng công nghệ ${tech}, tối ưu tốc độ tải trang và trải nghiệm người dùng.`
          const excerpt = cleanExcerpt ? rawExcerpt : (cleanContent ? rawContent : fallbackDesc)
          const content = cleanContent ? rawContent : excerpt

          return {
            id: item.id,
            slug: item.slug,
            title,
            excerpt,
            content,
            featured_image: item.featured_image || null,
            scf: {
              category_type: scf.category_type || 'corp',
              industry_label: scf.industry_label || '',
              client_name: client,
              domain_display: scf.domain_display || '',
              project_url: scf.project_url || '#',
              delivery_time: scf.delivery_time || '',
              tech_stack: tech,
              price_range: scf.price_range || '',
              featured_on_hero: Boolean(scf.featured_on_hero),
              challenge: scf.challenge || '',
              solution: scf.solution || '',
              results: Array.isArray(scf.results) ? scf.results : []
            },
            categories: item.categories || [],
            categories_detail: item.categories_detail || [],
            yoast_head_json: item.yoast_head_json || null
          }
        })
      }
      return DEFAULT_PROJECTS
    } catch {
      return DEFAULT_PROJECTS
    }
  }

  /**
   * Fetch Posts dynamically from WP standard posts
   */
  const getPosts = async (options?: { perPage?: number; search?: string; category?: number }): Promise<PostItem[]> => {
    try {
      const params = new URLSearchParams()
      params.set('per_page', String(options?.perPage || 20))
      if (options?.search) params.set('search', options.search)
      if (options?.category) params.set('categories', String(options.category))

      const res = await $fetch<any[]>(`${apiBase}/wp-json/wp/v2/posts?${params.toString()}`, {
        timeout: 5000
      })
      if (Array.isArray(res) && res.length > 0) {
        return res.map(item => ({
          id: item.id,
          slug: item.slug,
          date: item.date ? new Date(item.date).toLocaleDateString('vi-VN') : '',
          title: item.title?.rendered || item.title || '',
          excerpt: item.excerpt?.rendered || item.excerpt || '',
          content: item.content?.rendered || item.content || '',
          featured_image: item.featured_image || null,
          categories_detail: item.categories_detail || [],
          author_info: item.author_info || { id: 1, name: 'QNSOFT Team', avatar: '' },
          yoast_head_json: item.yoast_head_json || null
        }))
      }
      return DEFAULT_POSTS
    } catch {
      return DEFAULT_POSTS
    }
  }

  /**
   * Fetch Post Categories dynamically
   */
  const getCategories = async (): Promise<Array<{ id: number; name: string; slug: string; count?: number }>> => {
    try {
      const res = await $fetch<any[]>(`${apiBase}/wp-json/wp/v2/categories?per_page=50`, {
        timeout: 5000
      })
      if (Array.isArray(res)) {
        return res.map(c => ({ id: c.id, name: c.name, slug: c.slug, count: c.count }))
      }
      return []
    } catch {
      return []
    }
  }

  /**
   * Fetch Single Item dynamically by Slug and Type
   */
  const getSingle = async (slug: string, type = 'post'): Promise<SingleResponse | null> => {
    try {
      const res = await $fetch<SingleResponse>(`${apiBase}/wp-json/qnsoft/v1/single?slug=${slug}&type=${type}`, {
        timeout: 5000
      })
      return res || null
    } catch {
      return null
    }
  }

  /**
   * Submit Lead Form directly to WordPress REST API
   */
  const submitLead = async (payload: LeadPayload): Promise<LeadResponse> => {
    try {
      return await $fetch<LeadResponse>(`${apiBase}/wp-json/qnsoft/v1/lead`, {
        method: 'POST',
        body: payload
      })
    } catch (err: any) {
      return {
        success: false,
        message: err?.data?.message || 'Có lỗi xảy ra trong quá trình gửi yêu cầu. Vui lòng kiểm tra lại kết nối.'
      }
    }
  }

  return {
    getConfig,
    getMenu,
    getServices,
    getProjects,
    getPosts,
    getCategories,
    getSingle,
    submitLead,
    cleanMenuUrl
  }
}
