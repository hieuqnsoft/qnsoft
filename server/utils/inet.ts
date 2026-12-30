/**
 * iNET Reseller RMS API Integration Utility
 * Fetches dynamic selling prices configured in iNET Reseller DMS (dms.inet.vn)
 */

export interface ResellerDomainFee {
  tld: string // e.g. '.vn', '.com'
  suffix: string // e.g. 'vn', 'com'
  name?: string
  register: number
  renew: number
  transfer: number
  priceCost?: number
  vat: number
  formatted: string
  renewFormatted: string
  transferFormatted: string
  category: 'vn' | 'global' | 'tech'
  popular?: boolean
  badge?: string
  desc?: string
}

export interface ResellerEmailPackage {
  id: string
  name: string
  planId?: number
  planType?: string
  accounts: number
  storage: number // GB
  drive: number // GB
  monthlyPrice: number
  yearlyPrice: number
  priceCostMonthly?: number
  vat: number
  formattedMonthly: string
  formattedYearly: string
  popular?: boolean
  badge?: string
  features: string[]
}

export interface ResellerHostingSpec {
  key: string
  value: string
}

export interface ResellerHostingHighlights {
  cpu?: string
  ram?: string
  storage?: string
  websites?: string
  bandwidth?: string
  ssl?: string
  backup?: string
  panel?: string
  chip?: string
  ipCount?: string
  classCCount?: string
  accounts?: string
}

export interface ResellerHostingPlan {
  planId: number
  name: string
  type: string
  codeMapping: string
  monthlyPrice: number
  renewMonthlyPrice: number
  originPrice: number
  priceCostMonthly: number
  vat: number
  minReg: number
  maxReg: number
  formattedMonthly: string
  formattedOrigin: string
  formattedYearly: string
  discountPercent: number
  recommended: boolean
  trialAllowed: boolean
  highlights: ResellerHostingHighlights
  specs: ResellerHostingSpec[]
  gifts: string[]
}

export interface ResellerHostingCategory {
  type: string
  label: string
  shortLabel: string
  tagline: string
  badge?: string
  startingPrice: number
  formattedStartingPrice: string
  plans: ResellerHostingPlan[]
}

export interface ResellerHostingCatalog {
  source: 'inet' | 'fallback'
  syncedAt: string
  totalPlans: number
  categories: ResellerHostingCategory[]
}

function getInetToken(): string {
  try {
    const config = useRuntimeConfig()
    if (config?.inetApiKey) return String(config.inetApiKey).trim()
  } catch {
    // Fallback when called outside request context
  }
  return (process.env.INET_API_KEY || process.env.INET_API_TOKEN || '833B0F52569584E8342C6C2A0826486DFCB0FCBD').trim()
}

const DMS_BASE = 'https://dms.inet.vn/api/rms/v1'

// In-memory cache with TTL (15 minutes)
let domainFeesCache: { data: Record<string, ResellerDomainFee>; timestamp: number } | null = null
let emailPackagesCache: { data: Record<string, ResellerEmailPackage>; timestamp: number } | null = null
let hostingCatalogCache: { data: ResellerHostingCatalog; timestamp: number } | null = null
const CACHE_TTL = 15 * 60 * 1000 // 15 mins

export function formatVND(amount: number): string {
  if (amount === 0) return 'Miễn phí'
  return new Intl.NumberFormat('vi-VN').format(Math.round(amount)) + 'đ'
}

// Fallback metadata for domains
const TLD_METADATA: Record<string, { name: string; category: 'vn' | 'global' | 'tech'; popular?: boolean; badge?: string; desc: string }> = {
  '.vn': { name: 'Tên miền Quốc gia Việt Nam', category: 'vn', popular: true, badge: 'Được bảo hộ pháp lý', desc: 'Bảo vệ thương hiệu tối ưu và khẳng định vị thế pháp nhân tại Việt Nam.' },
  '.com.vn': { name: 'Tên miền Thương mại Việt Nam', category: 'vn', popular: true, desc: 'Được các doanh nghiệp, công ty tin dùng hàng đầu để kinh doanh trong nước.' },
  '.net.vn': { name: 'Tên miền Mạng / Viễn thông VN', category: 'vn', desc: 'Dành cho các đơn vị hoạt động trong lĩnh vực mạng máy tính, công nghệ thông tin.' },
  '.biz.vn': { name: 'Tên miền Khởi nghiệp & Doanh nghiệp', category: 'vn', desc: 'Lựa chọn tiết kiệm cho cá nhân kinh doanh, hộ kinh doanh và doanh nghiệp mới.' },
  '.org.vn': { name: 'Tên miền Tổ chức xã hội VN', category: 'vn', desc: 'Dành cho các tổ chức chính trị, xã hội, hiệp hội nghề nghiệp tại Việt Nam.' },
  '.edu.vn': { name: 'Tên miền Giáo dục & Đào tạo', category: 'vn', desc: 'Dành riêng cho trường học, viện đào tạo và các đơn vị giáo dục chính quy.' },
  '.ai.vn': { name: 'Tên miền Trí Tuệ Nhân Tạo VN', category: 'vn', popular: true, badge: 'Hot Trend AI Việt Nam', desc: 'Đẳng cấp dẫn đầu xu hướng trí tuệ nhân tạo và công nghệ số tại Việt Nam.' },
  '.io.vn': { name: 'Tên miền Lập Trình & Tech VN', category: 'vn', popular: true, badge: 'Ưu đãi dành cho Dev', desc: 'Lựa chọn sáng tạo và siêu tiết kiệm cho kỹ sư công nghệ và lập trình viên.' },
  '.com': { name: 'Tên miền Thương mại Quốc tế', category: 'global', popular: true, badge: 'Phổ biến nhất thế giới', desc: 'Đuôi tên miền phổ biến nhất hành tinh, phù hợp phát triển thương hiệu toàn cầu.' },
  '.net': { name: 'Tên miền Công nghệ & Mạng Quốc tế', category: 'global', popular: true, desc: 'Đuôi uy tín dành cho công ty công nghệ, hạ tầng mạng và truyền thông.' },
  '.org': { name: 'Tên miền Tổ chức Phi lợi nhuận', category: 'global', desc: 'Tạo dựng niềm tin cao cho các quỹ từ thiện, dự án cộng đồng và viện nghiên cứu.' },
  '.info': { name: 'Tên miền Cung cấp Thông tin', category: 'global', desc: 'Lý tưởng cho các website tin tức, tra cứu dữ liệu và blog chia sẻ kiến thức.' },
  '.biz': { name: 'Tên miền Kinh doanh Quốc tế', category: 'global', desc: 'Đuôi chuyên biệt cho các giải pháp B2B, thương mại điện tử và dịch vụ số.' },
  '.xyz': { name: 'Tên miền Thế hệ Mới Tiết Kiệm', category: 'global', popular: true, badge: 'Siêu tiết kiệm', desc: 'Lựa chọn chi phí thấp cho các dự án Web3, thử nghiệm và cá nhân.' },
  '.store': { name: 'Tên miền Cửa hàng Thương mại', category: 'global', desc: 'Thúc đẩy mua sắm trực tuyến và nhận diện shop bán hàng nhanh chóng.' },
  '.site': { name: 'Tên miền Website Đa Năng', category: 'global', desc: 'Phù hợp cho mọi loại hình trang web từ cá nhân đến doanh nghiệp.' },
  '.online': { name: 'Tên miền Hiện diện Trực tuyến', category: 'global', desc: 'Khẳng định sự hiện diện online 24/7 của dịch vụ và sản phẩm.' },
  '.tech': { name: 'Tên miền Công nghệ Sáng tạo', category: 'tech', popular: true, badge: 'Dành cho Startup Tech', desc: 'Chuẩn mực dành riêng cho công ty công nghệ, AI, phần mềm và kỹ thuật số.' },
  '.io': { name: 'Tên miền Công nghệ & Developer', category: 'tech', popular: true, badge: 'Dành cho Tech & SaaS', desc: 'Chuẩn mực vàng cho các startup công nghệ, nền tảng SaaS và Open Source.' },
  '.ai': { name: 'Tên miền Trí Tuệ Nhân Tạo', category: 'tech', popular: true, badge: 'Hot Trend Trí Tuệ Nhân Tạo', desc: 'Đuôi tên miền đẳng cấp nhất hiện nay cho các công ty giải pháp AI và dữ liệu lớn.' },
  '.me': { name: 'Tên miền Thương hiệu Cá nhân', category: 'tech', badge: 'Thương hiệu cá nhân', desc: 'Hoàn hảo để làm Portfolio, CV trực tuyến và xây dựng uy tín cá nhân.' },
  '.shop': { name: 'Tên miền Cửa hàng Trực tuyến', category: 'global', badge: 'Bán hàng online', desc: 'Rõ ràng, trực quan, thúc đẩy hành vi mua sắm ngay từ ấn tượng đầu tiên.' }
}

/**
 * Fetch and parse all domain selling prices configured in reseller iNET
 */
export async function fetchResellerDomainPrices(): Promise<Record<string, ResellerDomainFee>> {
  const now = Date.now()
  if (domainFeesCache && now - domainFeesCache.timestamp < CACHE_TTL) {
    return domainFeesCache.data
  }

  const result: Record<string, ResellerDomainFee> = {}

  // 1. Initialize with fallbacks first
  for (const [tld, meta] of Object.entries(TLD_METADATA)) {
    result[tld] = {
      tld,
      suffix: tld.replace(/^\./, ''),
      name: meta.name,
      register: 350000,
      renew: 390000,
      transfer: 0,
      vat: 0,
      formatted: '350.000đ',
      renewFormatted: '390.000đ/năm',
      transferFormatted: 'Miễn phí',
      category: meta.category,
      popular: meta.popular,
      badge: meta.badge,
      desc: meta.desc
    }
  }

  // 2. Fetch live configured selling prices from iNET DMS
  try {
    const res = await fetch(`${DMS_BASE}/feeselling/getbysuffixid`, {
      method: 'POST',
      headers: {
        token: getInetToken(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({}),
      signal: AbortSignal.timeout(6000)
    })

    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data)) {
        for (const item of data) {
          const suffix = String(item.suffix || '').toLowerCase()
          if (!suffix) continue
          const tld = `.${suffix}`

          if (!result[tld]) {
            const meta = TLD_METADATA[tld]
            result[tld] = {
              tld,
              suffix,
              name: meta?.name || `Tên miền .${suffix}`,
              register: 0,
              renew: 0,
              transfer: 0,
              vat: Number(item.vat || 0),
              formatted: '',
              renewFormatted: '',
              transferFormatted: '',
              category: meta?.category || (suffix.endsWith('vn') ? 'vn' : 'global'),
              popular: meta?.popular || item.popular || false,
              badge: meta?.badge,
              desc: meta?.desc || `Đăng ký tên miền .${suffix} giá tốt nhất tại QNSOFT.`
            }
          }

          // Use configured selling price (price). If not set or 0, fallback to priceCost
          const sellingPrice = Number(item.price || item.priceCost || 0)

          if (item.type === 'register') {
            result[tld].register = sellingPrice
            result[tld].priceCost = Number(item.priceCost || 0)
          } else if (item.type === 'renew') {
            result[tld].renew = sellingPrice
          } else if (item.type === 'transfer') {
            result[tld].transfer = sellingPrice
          }

          if (item.vat !== undefined) {
            result[tld].vat = Number(item.vat || 0)
          }
        }

        // Format values
        for (const [tld, fee] of Object.entries(result)) {
          fee.formatted = formatVND(fee.register)
          fee.renewFormatted = fee.renew > 0 ? `${formatVND(fee.renew)}/năm` : 'Liên hệ'
          fee.transferFormatted = fee.transfer === 0 ? 'Miễn phí' : formatVND(fee.transfer)
        }

        domainFeesCache = { data: result, timestamp: now }
        return result
      }
    }
  } catch (err: any) {
    console.warn('[iNET Reseller] Warning: Could not fetch live domain feeselling, using fallback:', err?.message)
  }

  // If fetch failed, return what we have (with fallback formatted)
  for (const fee of Object.values(result)) {
    if (!fee.formatted) fee.formatted = formatVND(fee.register)
    if (!fee.renewFormatted) fee.renewFormatted = fee.renew > 0 ? `${formatVND(fee.renew)}/năm` : 'Liên hệ'
    if (!fee.transferFormatted) fee.transferFormatted = fee.transfer === 0 ? 'Miễn phí' : formatVND(fee.transfer)
  }

  return result
}

/**
 * Get pricing for a specific domain/TLD
 */
export async function getResellerDomainPrice(tldOrDomain: string): Promise<ResellerDomainFee> {
  const allPrices = await fetchResellerDomainPrices()
  const lower = tldOrDomain.toLowerCase().trim()
  
  // Extract TLD from domain (e.g. 'abc.com.vn' -> '.com.vn')
  const matchedTld = Object.keys(allPrices)
    .sort((a, b) => b.length - a.length)
    .find(t => lower.endsWith(t)) || (lower.startsWith('.') ? lower : `.${lower}`)

  if (allPrices[matchedTld]) {
    return allPrices[matchedTld]
  }

  // Default fallback if TLD is unlisted
  return {
    tld: matchedTld,
    suffix: matchedTld.replace(/^\./, ''),
    name: `Tên miền ${matchedTld}`,
    register: 350000,
    renew: 390000,
    transfer: 0,
    vat: 0,
    formatted: '350.000đ',
    renewFormatted: '390.000đ/năm',
    transferFormatted: 'Miễn phí',
    category: matchedTld.endsWith('vn') ? 'vn' : 'global'
  }
}

/**
 * Fetch and parse all email selling prices configured in reseller iNET
 */
export async function fetchResellerEmailPrices(): Promise<Record<string, ResellerEmailPackage>> {
  const now = Date.now()
  if (emailPackagesCache && now - emailPackagesCache.timestamp < CACHE_TTL) {
    return emailPackagesCache.data
  }

  // Base package structures
  const packages: Record<string, ResellerEmailPackage> = {
    'package-a': {
      id: 'package-a',
      name: 'Email Doanh Nghiệp Gói A',
      accounts: 5,
      storage: 5,
      drive: 3,
      monthlyPrice: 50000,
      yearlyPrice: 50000 * 12,
      vat: 10,
      formattedMonthly: '50.000đ',
      formattedYearly: '600.000đ',
      badge: 'Cá nhân & Nhóm nhỏ',
      features: [
        '5 Hộp thư dung lượng 5GB',
        '3GB Cloud Drive lưu trữ đám mây',
        'Bảo mật AI MagicSpam & Antivirus',
        'Tương thích Outlook, Webmail & Mobile',
        'Máy chủ mail chuẩn hóa VNNIC & IP sạch',
        'Hỗ trợ cấu hình SPF / DKIM / DMARC 100%'
      ]
    },
    'package-b': {
      id: 'package-b',
      name: 'Email Doanh Nghiệp Gói B',
      accounts: 20,
      storage: 20,
      drive: 8,
      monthlyPrice: 76230,
      yearlyPrice: 76230 * 12,
      vat: 10,
      popular: true,
      badge: 'Doanh nghiệp khởi nghiệp',
      formattedMonthly: '76.230đ',
      formattedYearly: '914.760đ',
      features: [
        '20 Hộp thư dung lượng 20GB',
        '8GB Cloud Drive lưu trữ đám mây',
        'Bảo mật AI MagicSpam & Antivirus',
        'Quản trị phân quyền Admin Cpanel',
        'Đồng bộ hoàn hảo máy tính và điện thoại',
        'Cam kết tỉ lệ vào Inbox 99.9%'
      ]
    },
    'package-c': {
      id: 'package-c',
      name: 'Email Doanh Nghiệp Gói C',
      accounts: 50,
      storage: 50,
      drive: 15,
      monthlyPrice: 137830,
      yearlyPrice: 137830 * 12,
      vat: 10,
      popular: true,
      badge: 'Phổ biến nhất',
      formattedMonthly: '137.830đ',
      formattedYearly: '1.653.960đ',
      features: [
        '50 Hộp thư dung lượng 50GB',
        '15GB Cloud Drive lưu trữ đám mây',
        'Bảo mật AI MagicSpam thế hệ mới',
        'Tùy chỉnh phân bổ dung lượng từng user',
        'Gửi/nhận tệp đính kèm lớn qua Drive',
        'Miễn phí chuyển dữ liệu từ hệ thống mail cũ'
      ]
    },
    'package-d': {
      id: 'package-d',
      name: 'Email Doanh Nghiệp Gói D',
      accounts: 150,
      storage: 150,
      drive: 30,
      monthlyPrice: 268730,
      yearlyPrice: 268730 * 12,
      vat: 10,
      badge: 'Doanh nghiệp vừa & phát triển',
      formattedMonthly: '268.730đ',
      formattedYearly: '3.224.760đ',
      features: [
        '150 Hộp thư dung lượng 150GB',
        '30GB Cloud Drive lưu trữ đám mây',
        'Hạ tầng máy chủ High-Availability',
        'Quản trị tổ chức đa phòng ban',
        'Chính sách sao lưu định kỳ hàng ngày',
        'Hỗ trợ kỹ thuật ưu tiên 24/7/365'
      ]
    },
    'package-e': {
      id: 'package-e',
      name: 'Email Doanh Nghiệp Gói E',
      accounts: 300,
      storage: 300,
      drive: 50,
      monthlyPrice: 461230,
      yearlyPrice: 461230 * 12,
      vat: 10,
      badge: 'Quy mô lớn',
      formattedMonthly: '461.230đ',
      formattedYearly: '5.534.760đ',
      features: [
        '300 Hộp thư dung lượng 300GB',
        '50GB Cloud Drive lưu trữ đám mây',
        'Bảo mật tường lửa 2 lớp + 2FA',
        'Theo dõi nhật ký gửi nhận thời gian thực',
        'Băng thông không giới hạn',
        'Cam kết SLA sẵn sàng 99.99%'
      ]
    },
    'package-f': {
      id: 'package-f',
      name: 'Email Doanh Nghiệp Gói F',
      accounts: 500,
      storage: 500,
      drive: 80,
      monthlyPrice: 1077230,
      yearlyPrice: 1077230 * 12,
      vat: 10,
      badge: 'Tập đoàn & Doanh nghiệp lớn',
      formattedMonthly: '1.077.230đ',
      formattedYearly: '12.926.760đ',
      features: [
        '500 Hộp thư dung lượng 500GB',
        '80GB Cloud Drive lưu trữ đám mây',
        'Cụm máy chủ chuyên dụng tối ưu',
        'Quản lý không giới hạn Alias và Nhóm',
        'Chuyên viên giải pháp QNSOFT hỗ trợ riêng',
        'Bảo mật chuẩn mã hóa TLS/SSL cấp ngân hàng'
      ]
    },
    'package-g': {
      id: 'package-g',
      name: 'Email Doanh Nghiệp Gói G',
      accounts: 1000,
      storage: 1000,
      drive: 150,
      monthlyPrice: 2463230,
      yearlyPrice: 2463230 * 12,
      vat: 10,
      badge: 'Tập đoàn đa quốc gia',
      formattedMonthly: '2.463.230đ',
      formattedYearly: '29.558.760đ',
      features: [
        '1000 Hộp thư dung lượng 1000GB',
        '150GB Cloud Drive lưu trữ đám mây',
        'Hạ tầng Dedicated Cloud riêng biệt',
        'Chính sách lưu trữ mở rộng không giới hạn',
        'Hỗ trợ kỹ thuật cấp cao cam kết SLA 99.99%',
        'Tùy biến thương hiệu Webmail (White-label)'
      ]
    }
  }

  // Fetch live configured prices from Reseller DMS getbyplanid
  try {
    const res = await fetch(`${DMS_BASE}/feeselling/getbyplanid`, {
      method: 'POST',
      headers: {
        token: getInetToken(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ serviceType: 'email' }),
      signal: AbortSignal.timeout(6000)
    })

    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data)) {
        // Map planName to package ID
        const nameMap: Record<string, string> = {
          'Gói A': 'package-a',
          'Gói B': 'package-b',
          'Gói C': 'package-c',
          'Gói D': 'package-d',
          'Gói E': 'package-e',
          'Gói F': 'package-f',
          'Gói G': 'package-g'
        }

        // Filter register items and sort so email-062025 has highest priority
        const registerItems = data.filter(item => item.type === 'register' && item.price !== undefined && item.price !== null)
        registerItems.sort((a, b) => {
          const aPriority = a.plan?.type === 'email-062025' ? 3 : (a.plan?.type === 'email-new' ? 2 : 1)
          const bPriority = b.plan?.type === 'email-062025' ? 3 : (b.plan?.type === 'email-new' ? 2 : 1)
          return aPriority - bPriority
        })

        for (const item of registerItems) {
          const planName = item.plan?.name || ''
          const pkgId = nameMap[planName]
          if (!pkgId || !packages[pkgId]) continue

          const sellingPrice = Number(item.price)
          if (sellingPrice > 0) {
            packages[pkgId].monthlyPrice = sellingPrice
            packages[pkgId].yearlyPrice = sellingPrice * 12
            packages[pkgId].priceCostMonthly = Number(item.priceCost || 0)
            packages[pkgId].planId = item.planId
            packages[pkgId].planType = item.plan?.type
            if (item.vat !== undefined && item.vat !== null) {
              packages[pkgId].vat = Number(item.vat)
            }
          }
        }

        // Reformat monthly & yearly prices
        for (const pkg of Object.values(packages)) {
          pkg.formattedMonthly = formatVND(pkg.monthlyPrice)
          pkg.formattedYearly = formatVND(pkg.yearlyPrice)
        }

        emailPackagesCache = { data: packages, timestamp: now }
        return packages
      }
    }
  } catch (err: any) {
    console.warn('[Reseller] Warning: Could not fetch live email feeselling, using configured fallback:', err?.message)
  }

  return packages
}

const HOSTING_CATEGORY_META: Record<string, {
  label: string
  shortLabel: string
  tagline: string
  order: number
  badge?: string
}> = {
  'cloud-hosting': {
    label: 'Cloud Hosting NVMe',
    shortLabel: 'Cloud Hosting',
    tagline: 'Hạ tầng Cloud NVMe tốc độ cao, tài nguyên riêng biệt, tối ưu cho website doanh nghiệp và thương mại điện tử.',
    order: 1,
    badge: 'Bán chạy nhất',
  },
  'cloud-wordpress': {
    label: 'WordPress Hosting',
    shortLabel: 'WordPress',
    tagline: 'Tối ưu chuyên sâu cho WordPress với LiteSpeed Cache, tặng bộ theme bản quyền MyThemeShop & Rank Math SEO Pro.',
    order: 2,
    badge: 'Tối ưu WP',
  },
  'amd-hosting': {
    label: 'AMD NVMe Hosting',
    shortLabel: 'AMD NVMe',
    tagline: 'Sức mạnh xử lý CPU AMD EPYC kết hợp ổ cứng NVMe siêu tốc cho hệ thống tải lớn và đa website.',
    order: 3,
    badge: 'Hiệu năng cao',
  },
  'turbo': {
    label: 'Turbo Hosting',
    shortLabel: 'Turbo Hosting',
    tagline: 'Chip Intel Xeon Gold + NVMe U.2 RAID 10, không giới hạn số lượng website, cân bằng hiệu năng và chi phí.',
    order: 4,
  },
  'turbo-business': {
    label: 'Turbo Business Hosting',
    shortLabel: 'Turbo Business',
    tagline: 'Hiệu năng cấp doanh nghiệp với Intel Xeon Platinum, CPU lên đến 14 Core và RAM 16GB cho tải truy cập cao.',
    order: 5,
    badge: 'Doanh nghiệp lớn',
  },
  'one-panel': {
    label: 'OnePanel Hosting',
    shortLabel: 'OnePanel',
    tagline: 'Gói lưu trữ tiết kiệm với bảng điều khiển OnePanel trực quan, miễn phí ZeroSSL và sao lưu hàng ngày.',
    order: 6,
    badge: 'Tiết kiệm',
  },
  'seo-class-c': {
    label: 'SEO Hosting IP Class C',
    shortLabel: 'SEO Class C',
    tagline: 'Hỗ trợ nhiều địa chỉ IP khác dải Class C chuyên biệt cho hệ thống vệ tinh SEO và quản trị đa site.',
    order: 7,
  },
  'cloud-wordpress-ai': {
    label: 'WordPress AI Hosting',
    shortLabel: 'WordPress AI',
    tagline: 'Tích hợp công cụ khởi tạo website WordPress nhanh bằng AI, sẵn sàng vận hành trong vài phút.',
    order: 8,
  },
  'reseller': {
    label: 'Reseller Hosting',
    shortLabel: 'Reseller',
    tagline: 'Phân bổ tài nguyên linh hoạt qua cPanel/WHM dành cho agency, lập trình viên và đối tác thiết kế web.',
    order: 9,
  },
}

const EXTRA_ACTIVE_HOSTING_TYPES = new Set(['one-panel', 'reseller'])

function parseHostingDataExtend(raw?: string | null): {
  specs: ResellerHostingSpec[]
  highlights: ResellerHostingHighlights
  gifts: string[]
} {
  const specs: ResellerHostingSpec[] = []
  const highlights: ResellerHostingHighlights = {}
  const gifts: string[] = []

  if (!raw) {
    return { specs, highlights, gifts }
  }

  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw
    if (!Array.isArray(parsed)) return { specs, highlights, gifts }

    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue

      // Extract gifts
      if (Array.isArray(entry.gift)) {
        for (const g of entry.gift) {
          if (g?.text) {
            gifts.push(String(g.text).trim())
          }
        }
        continue
      }

      // Skip display config hint
      if (entry.cauhinh) continue

      const key = String(entry.key || entry.name || '').trim()
      const value = String(entry.value ?? '').trim()
      if (!key || !value) continue

      specs.push({ key, value })

      const lowerKey = key.toLowerCase()
      if (lowerKey === 'cpu') {
        highlights.cpu = value
      } else if (lowerKey === 'ram' || lowerKey === 'physical memory') {
        highlights.ram = value
      } else if (lowerKey.includes('storage') || lowerKey.includes('dung lượng')) {
        highlights.storage = value
      } else if (lowerKey.includes('số lượng website')) {
        highlights.websites = value
      } else if (lowerKey.includes('số lượng tài khoản') && !lowerKey.includes('ftp')) {
        highlights.accounts = value
      } else if (lowerKey.includes('băng thông')) {
        highlights.bandwidth = value
      } else if (lowerKey.includes('ssl')) {
        highlights.ssl = value
      } else if (lowerKey.includes('backup')) {
        highlights.backup = value === 'Có' ? key : value
      } else if (lowerKey.includes('phần mềm quản lý') || lowerKey.includes('cpanel')) {
        highlights.panel = value === 'Có' ? 'cPanel / WHM' : value
      } else if (lowerKey.includes('chip xử lý')) {
        highlights.chip = value
      } else if (lowerKey.includes('địa chỉ ip')) {
        highlights.ipCount = value
      } else if (lowerKey.includes('dải(lớp) c') || lowerKey.includes('lớp c')) {
        highlights.classCCount = value
      }
    }
  } catch {
    // Ignore malformed dataExtend
  }

  return { specs, highlights, gifts }
}

function buildFallbackHostingCatalog(nowIso: string): ResellerHostingCatalog {
  const mkPlan = (
    planId: number,
    type: string,
    name: string,
    monthlyPrice: number,
    originPrice: number,
    highlights: ResellerHostingHighlights,
    recommended = false,
    gifts: string[] = []
  ): ResellerHostingPlan => {
    const discountPercent = originPrice > monthlyPrice ? Math.round(((originPrice - monthlyPrice) / originPrice) * 100) : 0
    const specs: ResellerHostingSpec[] = []
    if (highlights.cpu) specs.push({ key: 'CPU', value: highlights.cpu })
    if (highlights.ram) specs.push({ key: 'RAM', value: highlights.ram })
    if (highlights.storage) specs.push({ key: 'Ổ cứng NVMe/SSD', value: highlights.storage })
    if (highlights.websites) specs.push({ key: 'Số lượng website', value: highlights.websites })
    if (highlights.bandwidth) specs.push({ key: 'Băng thông', value: highlights.bandwidth })
    if (highlights.ssl) specs.push({ key: 'Chứng chỉ SSL', value: highlights.ssl })
    if (highlights.backup) specs.push({ key: 'Backup', value: highlights.backup })
    if (highlights.panel) specs.push({ key: 'Quản trị', value: highlights.panel })

    return {
      planId,
      name,
      type,
      codeMapping: name,
      monthlyPrice,
      renewMonthlyPrice: monthlyPrice,
      originPrice,
      priceCostMonthly: Math.round(monthlyPrice * 0.9),
      vat: 0,
      minReg: 3,
      maxReg: 60,
      formattedMonthly: formatVND(monthlyPrice),
      formattedOrigin: originPrice > 0 ? formatVND(originPrice) : '',
      formattedYearly: formatVND(monthlyPrice * 12),
      discountPercent,
      recommended,
      trialAllowed: true,
      highlights,
      specs,
      gifts,
    }
  }

  const cloudPlans = [
    mkPlan(3320, 'cloud-hosting', 'CH-01', 45430, 59000, { cpu: '2 Core', ram: '2 GB', storage: '10 GB', websites: '10', bandwidth: 'Không giới hạn', ssl: 'Miễn phí', backup: 'Hàng ngày', panel: 'OnePanel' }),
    mkPlan(3321, 'cloud-hosting', 'CH-02', 99330, 129000, { cpu: '4 Core', ram: '4 GB', storage: '20 GB', websites: '15', bandwidth: 'Không giới hạn', ssl: 'Miễn phí', backup: 'Hàng ngày', panel: 'OnePanel' }, true),
    mkPlan(3322, 'cloud-hosting', 'CH-03', 184030, 239000, { cpu: '6 Core', ram: '8 GB', storage: '40 GB', websites: '30', bandwidth: 'Không giới hạn', ssl: 'Miễn phí', backup: 'Hàng ngày', panel: 'OnePanel' }),
    mkPlan(3323, 'cloud-hosting', 'CH-04', 376530, 489000, { cpu: '8 Core', ram: '10 GB', storage: '80 GB', websites: '70', bandwidth: 'Không giới hạn', ssl: 'Miễn phí', backup: 'Hàng ngày', panel: 'OnePanel' }),
  ]

  const wpPlans = [
    mkPlan(3300, 'cloud-wordpress', 'WP-H1', 30030, 39000, { cpu: '2 Core', ram: '2 GB', storage: '5 GB', websites: '3', bandwidth: 'Không giới hạn', ssl: 'Miễn phí', backup: 'Hàng ngày', panel: 'OnePanel' }, false, ['Tặng Plugin Rank Math SEO Pro & Bộ theme bản quyền MyThemeShop']),
    mkPlan(3301, 'cloud-wordpress', 'WP-H2', 68530, 89000, { cpu: '4 Core', ram: '4 GB', storage: '20 GB', websites: '10', bandwidth: 'Không giới hạn', ssl: 'Miễn phí', backup: 'Hàng ngày', panel: 'OnePanel' }, false, ['Tặng Plugin Rank Math SEO Pro & Bộ theme bản quyền MyThemeShop']),
    mkPlan(3302, 'cloud-wordpress', 'WP-H3', 176330, 229000, { cpu: '4 Core', ram: '6 GB', storage: '50 GB', websites: '30', bandwidth: 'Không giới hạn', ssl: 'Miễn phí', backup: 'Hàng ngày', panel: 'OnePanel' }, true, ['Tặng Plugin Rank Math SEO Pro & Bộ theme bản quyền MyThemeShop']),
    mkPlan(3303, 'cloud-wordpress', 'WP-H4', 261030, 339000, { cpu: '8 Core', ram: '10 GB', storage: '70 GB', websites: '50', bandwidth: 'Không giới hạn', ssl: 'Miễn phí', backup: 'Hàng ngày', panel: 'OnePanel' }, false, ['Tặng Plugin Rank Math SEO Pro & Bộ theme bản quyền MyThemeShop']),
  ]

  const categories: ResellerHostingCategory[] = [
    {
      type: 'cloud-hosting',
      ...HOSTING_CATEGORY_META['cloud-hosting'],
      startingPrice: cloudPlans[0].monthlyPrice,
      formattedStartingPrice: formatVND(cloudPlans[0].monthlyPrice),
      plans: cloudPlans,
    },
    {
      type: 'cloud-wordpress',
      ...HOSTING_CATEGORY_META['cloud-wordpress'],
      startingPrice: wpPlans[0].monthlyPrice,
      formattedStartingPrice: formatVND(wpPlans[0].monthlyPrice),
      plans: wpPlans,
    },
  ]

  return {
    source: 'fallback',
    syncedAt: nowIso,
    totalPlans: cloudPlans.length + wpPlans.length,
    categories,
  }
}

/**
 * Fetch and parse all active hosting packages sold by the iNET reseller
 */
export async function fetchResellerHostingPackages(): Promise<ResellerHostingCatalog> {
  const now = Date.now()
  if (hostingCatalogCache && now - hostingCatalogCache.timestamp < CACHE_TTL) {
    return hostingCatalogCache.data
  }

  const nowIso = new Date(now).toISOString()

  try {
    const res = await fetch(`${DMS_BASE}/feeselling/getbyplanid`, {
      method: 'POST',
      headers: {
        token: getInetToken(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ serviceType: 'hosting' }),
      signal: AbortSignal.timeout(8000)
    })

    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data) && data.length > 0) {
        // Group register & renew items by planId
        const byPlanId = new Map<number, { plan: any; register?: any; renew?: any }>()

        for (const item of data) {
          const planId = Number(item?.planId || item?.plan?.id || 0)
          if (!planId || !item?.plan) continue

          const existing = byPlanId.get(planId) || { plan: item.plan }
          if (item.type === 'register' && Number(item.price || item.priceCost || 0) > 0) {
            existing.register = item
            existing.plan = item.plan
          } else if (item.type === 'renew' && Number(item.price || item.priceCost || 0) > 0) {
            existing.renew = item
          }
          byPlanId.set(planId, existing)
        }

        // Group active reseller plans by category (plan.type)
        const grouped = new Map<string, ResellerHostingPlan[]>()

        for (const [planId, entry] of byPlanId.entries()) {
          const plan = entry.plan
          const reg = entry.register
          if (!reg || !plan?.type) continue

          const planType = String(plan.type).trim().toLowerCase()
          const status = String(plan.status || '').trim().toLowerCase()

          // Exclude suspended or legacy unconfigured plans
          if (status === 'suspend' || status === 'inactive') continue
          const isExplicitlyActive = status === 'active'
          const isCuratedActive = EXTRA_ACTIVE_HOSTING_TYPES.has(planType)
          if (!isExplicitlyActive && !isCuratedActive) continue

          const monthlyPrice = Number(reg.price || reg.priceCost || 0)
          if (monthlyPrice <= 0) continue

          const renewMonthlyPrice = Number(entry.renew?.price || entry.renew?.priceCost || monthlyPrice)
          const originPrice = Number(plan.priceOrigin || 0)
          const priceCostMonthly = Number(reg.priceCost || 0)
          const vat = Number(reg.vat ?? 0)
          const minReg = Number(plan.minReg || 3)
          const maxReg = Number(plan.maxReg || 60)
          const discountPercent =
            originPrice > monthlyPrice
              ? Math.round(((originPrice - monthlyPrice) / originPrice) * 100)
              : 0

          const { specs, highlights, gifts } = parseHostingDataExtend(plan.dataExtend)

          const parsedPlan: ResellerHostingPlan = {
            planId,
            name: String(plan.name || `Gói #${planId}`).trim(),
            type: planType,
            codeMapping: String(plan.codeMapping || '').trim(),
            monthlyPrice,
            renewMonthlyPrice,
            originPrice,
            priceCostMonthly,
            vat,
            minReg,
            maxReg,
            formattedMonthly: formatVND(monthlyPrice),
            formattedOrigin: originPrice > 0 ? formatVND(originPrice) : '',
            formattedYearly: formatVND(monthlyPrice * 12),
            discountPercent,
            recommended: Number(plan.recommend) === 1,
            trialAllowed: plan.trialStatus === 'allow',
            highlights,
            specs,
            gifts,
          }

          const list = grouped.get(planType) || []
          list.push(parsedPlan)
          grouped.set(planType, list)
        }

        const categories: ResellerHostingCategory[] = []

        for (const [planType, plans] of grouped.entries()) {
          if (plans.length === 0) continue

          // Sort plans by ascending monthly price
          plans.sort((a, b) => a.monthlyPrice - b.monthlyPrice)

          // Ensure each category highlights one recommended plan if iNET didn't explicitly flag one
          if (!plans.some(p => p.recommended) && plans.length >= 2) {
            const recIdx = plans.length >= 4 ? 1 : Math.floor(plans.length / 2)
            plans[recIdx].recommended = true
          }

          const meta = HOSTING_CATEGORY_META[planType] || {
            label: planType.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
            shortLabel: planType.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
            tagline: 'Gói dịch vụ lưu trữ chính hãng đồng bộ từ hệ thống đại lý iNET.',
            order: 99,
          }

          categories.push({
            type: planType,
            label: meta.label,
            shortLabel: meta.shortLabel,
            tagline: meta.tagline,
            badge: meta.badge,
            startingPrice: plans[0].monthlyPrice,
            formattedStartingPrice: formatVND(plans[0].monthlyPrice),
            plans,
          })
        }

        categories.sort((a, b) => {
          const orderA = HOSTING_CATEGORY_META[a.type]?.order ?? 99
          const orderB = HOSTING_CATEGORY_META[b.type]?.order ?? 99
          return orderA - orderB
        })

        if (categories.length > 0) {
          const totalPlans = categories.reduce((sum, cat) => sum + cat.plans.length, 0)
          const catalog: ResellerHostingCatalog = {
            source: 'inet',
            syncedAt: nowIso,
            totalPlans,
            categories,
          }
          hostingCatalogCache = { data: catalog, timestamp: now }
          return catalog
        }
      }
    }
  } catch (err: any) {
    console.warn('[iNET Reseller] Warning: Could not fetch live hosting feeselling, using fallback:', err?.message)
  }

  return buildFallbackHostingCatalog(nowIso)
}

/**
 * Find a specific reseller hosting plan by planId
 */
export async function getResellerHostingPlanById(planId: number): Promise<{
  category: ResellerHostingCategory
  plan: ResellerHostingPlan
} | null> {
  const catalog = await fetchResellerHostingPackages()
  for (const category of catalog.categories) {
    const plan = category.plans.find(p => p.planId === planId)
    if (plan) {
      return { category, plan }
    }
  }
  return null
}

