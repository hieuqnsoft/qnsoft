interface SitemapEntry {
  loc: string
  lastmod?: string
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly'
  priority?: string
}

const STATIC_ROUTES: Array<{ path: string; changefreq: SitemapEntry['changefreq']; priority: string }> = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/dich-vu', changefreq: 'weekly', priority: '0.9' },
  { path: '/thiet-ke-website', changefreq: 'weekly', priority: '0.9' },
  { path: '/thiet-ke-website-quy-nhon', changefreq: 'weekly', priority: '0.9' },
  { path: '/thiet-ke-website-gia-lai', changefreq: 'weekly', priority: '0.9' },
  { path: '/lap-trinh-web-app', changefreq: 'weekly', priority: '0.9' },
  { path: '/quang-cao-online', changefreq: 'weekly', priority: '0.8' },
  { path: '/content-marketing', changefreq: 'weekly', priority: '0.8' },
  { path: '/cham-soc-website', changefreq: 'weekly', priority: '0.8' },
  { path: '/hosting-ten-mien', changefreq: 'weekly', priority: '0.8' },
  { path: '/bang-gia', changefreq: 'weekly', priority: '0.9' },
  { path: '/du-an', changefreq: 'weekly', priority: '0.8' },
  { path: '/tin-tuc', changefreq: 'daily', priority: '0.8' },
  { path: '/gioi-thieu', changefreq: 'monthly', priority: '0.7' },
  { path: '/ho-so-nang-luc', changefreq: 'monthly', priority: '0.7' },
  { path: '/lien-he', changefreq: 'monthly', priority: '0.7' },
  { path: '/thanh-toan', changefreq: 'monthly', priority: '0.6' },
  { path: '/chinh-sach/bao-hanh-bao-tri', changefreq: 'yearly', priority: '0.5' },
  { path: '/chinh-sach/bao-mat-thong-tin', changefreq: 'yearly', priority: '0.5' },
  { path: '/chinh-sach/phuong-thuc-thanh-toan', changefreq: 'yearly', priority: '0.5' },
  { path: '/chinh-sach/quy-trinh-trien-khai', changefreq: 'yearly', priority: '0.5' },
]

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function toIsoDate(raw?: string): string | undefined {
  if (!raw) return undefined
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return undefined
  return d.toISOString().split('T')[0]
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = (config.public.siteUrl || 'https://qnsoft.vn').replace(/\/+$/, '')
  const apiBase = (config.public.apiBase || 'https://cms.qnsoft.vn').replace(/\/+$/, '')
  const today = new Date().toISOString().split('T')[0]

  const entriesMap = new Map<string, SitemapEntry>()

  for (const r of STATIC_ROUTES) {
    const loc = `${siteUrl}${r.path === '/' ? '/' : r.path}`
    entriesMap.set(loc, {
      loc,
      lastmod: today,
      changefreq: r.changefreq,
      priority: r.priority,
    })
  }

  // Fetch dynamic posts & projects from WordPress REST API (graceful fallback if unavailable)
  const [postsRes, projectsRes] = await Promise.allSettled([
    $fetch<any>(`${apiBase}/wp-json/qnsoft/v1/posts?per_page=100`, { timeout: 4000 }),
    $fetch<any>(`${apiBase}/wp-json/qnsoft/v1/projects?per_page=100`, { timeout: 4000 }),
  ])

  if (postsRes.status === 'fulfilled') {
    const posts = Array.isArray(postsRes.value) ? postsRes.value : (postsRes.value?.data || [])
    for (const post of posts) {
      if (!post?.slug) continue
      const loc = `${siteUrl}/tin-tuc/${post.slug}`
      entriesMap.set(loc, {
        loc,
        lastmod: toIsoDate(post.modified || post.date) || today,
        changefreq: 'monthly',
        priority: '0.7',
      })
    }
  }

  if (projectsRes.status === 'fulfilled') {
    const projects = Array.isArray(projectsRes.value) ? projectsRes.value : (projectsRes.value?.data || [])
    for (const project of projects) {
      if (!project?.slug) continue
      const loc = `${siteUrl}/du-an/${project.slug}`
      entriesMap.set(loc, {
        loc,
        lastmod: toIsoDate(project.modified || project.date) || today,
        changefreq: 'monthly',
        priority: '0.7',
      })
    }
  }

  const urlsXml = Array.from(entriesMap.values())
    .map((entry) => {
      const parts = [`    <loc>${escapeXml(entry.loc)}</loc>`]
      if (entry.lastmod) parts.push(`    <lastmod>${entry.lastmod}</lastmod>`)
      if (entry.changefreq) parts.push(`    <changefreq>${entry.changefreq}</changefreq>`)
      if (entry.priority) parts.push(`    <priority>${entry.priority}</priority>`)
      return `  <url>\n${parts.join('\n')}\n  </url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=3600, s-maxage=3600')
  return xml
})
