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

const INET_TOKEN = process.env.INET_API_TOKEN || '833B0F52569584E8342C6C2A0826486DFCB0FCBD'
const DMS_BASE = 'https://dms.inet.vn/api/rms/v1'

// In-memory cache with TTL (15 minutes)
let domainFeesCache: { data: Record<string, ResellerDomainFee>; timestamp: number } | null = null
let emailPackagesCache: { data: Record<string, ResellerEmailPackage>; timestamp: number } | null = null
const CACHE_TTL = 15 * 60 * 1000 // 15 mins

export function formatVND(amount: number): string {
  if (amount === 0) return 'Miễn phí'
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ'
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
        token: INET_TOKEN,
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
        token: INET_TOKEN,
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
