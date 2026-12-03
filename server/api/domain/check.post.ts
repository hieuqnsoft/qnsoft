import { defineEventHandler, readBody, createError } from 'h3'
import { getResellerDomainPrice, fetchResellerDomainPrices, ResellerDomainFee } from '../../utils/inet'

export interface DomainPricing {
  tld: string
  register: number
  renew: number
  transfer: number
  formatted: string
  renewFormatted: string
  popular?: boolean
  badge?: string
  category?: 'vn' | 'global' | 'tech'
}

export const TLD_PRICING: Record<string, DomainPricing> = {
  '.vn': {
    tld: '.vn',
    register: 550000,
    renew: 450000,
    transfer: 0,
    formatted: '550.000đ',
    renewFormatted: '450.000đ/năm',
    popular: true,
    badge: 'Quốc gia Việt Nam',
    category: 'vn'
  },
  '.com.vn': {
    tld: '.com.vn',
    register: 450000,
    renew: 350000,
    transfer: 0,
    formatted: '450.000đ',
    renewFormatted: '350.000đ/năm',
    popular: true,
    badge: 'Doanh nghiệp VN',
    category: 'vn'
  },
  '.net.vn': {
    tld: '.net.vn',
    register: 450000,
    renew: 350000,
    transfer: 0,
    formatted: '450.000đ',
    renewFormatted: '350.000đ/năm',
    category: 'vn'
  },
  '.biz.vn': {
    tld: '.biz.vn',
    register: 350000,
    renew: 300000,
    transfer: 0,
    formatted: '350.000đ',
    renewFormatted: '300.000đ/năm',
    badge: 'Startup & Kinh doanh',
    category: 'vn'
  },
  '.org.vn': {
    tld: '.org.vn',
    register: 350000,
    renew: 300000,
    transfer: 0,
    formatted: '350.000đ',
    renewFormatted: '300.000đ/năm',
    category: 'vn'
  },
  '.edu.vn': {
    tld: '.edu.vn',
    register: 300000,
    renew: 250000,
    transfer: 0,
    formatted: '300.000đ',
    renewFormatted: '250.000đ/năm',
    category: 'vn'
  },
  '.com': {
    tld: '.com',
    register: 290000,
    renew: 330000,
    transfer: 290000,
    formatted: '290.000đ',
    renewFormatted: '330.000đ/năm',
    popular: true,
    badge: 'Phổ biến nhất',
    category: 'global'
  },
  '.net': {
    tld: '.net',
    register: 310000,
    renew: 350000,
    transfer: 310000,
    formatted: '310.000đ',
    renewFormatted: '350.000đ/năm',
    popular: true,
    badge: 'Công nghệ & Mạng',
    category: 'global'
  },
  '.org': {
    tld: '.org',
    register: 330000,
    renew: 360000,
    transfer: 330000,
    formatted: '330.000đ',
    renewFormatted: '360.000đ/năm',
    category: 'global'
  },
  '.info': {
    tld: '.info',
    register: 199000,
    renew: 340000,
    transfer: 290000,
    formatted: '199.000đ',
    renewFormatted: '340.000đ/năm',
    category: 'global'
  },
  '.biz': {
    tld: '.biz',
    register: 220000,
    renew: 350000,
    transfer: 290000,
    formatted: '220.000đ',
    renewFormatted: '350.000đ/năm',
    category: 'global'
  },
  '.xyz': {
    tld: '.xyz',
    register: 69000,
    renew: 320000,
    transfer: 280000,
    formatted: '69.000đ',
    renewFormatted: '320.000đ/năm',
    badge: 'Siêu tiết kiệm',
    category: 'global'
  },
  '.io': {
    tld: '.io',
    register: 950000,
    renew: 1150000,
    transfer: 950000,
    formatted: '950.000đ',
    renewFormatted: '1.150.000đ/năm',
    popular: true,
    badge: 'Dành cho Tech & SaaS',
    category: 'tech'
  },
  '.ai': {
    tld: '.ai',
    register: 1850000,
    renew: 1950000,
    transfer: 1850000,
    formatted: '1.850.000đ',
    renewFormatted: '1.950.000đ/năm',
    badge: 'Hot Trend Trí Tuệ Nhân Tạo',
    category: 'tech'
  },
  '.me': {
    tld: '.me',
    register: 390000,
    renew: 490000,
    transfer: 390000,
    formatted: '390.000đ',
    renewFormatted: '490.000đ/năm',
    badge: 'Thương hiệu cá nhân',
    category: 'tech'
  },
  '.shop': {
    tld: '.shop',
    register: 120000,
    renew: 750000,
    transfer: 750000,
    formatted: '120.000đ',
    renewFormatted: '750.000đ/năm',
    badge: 'Bán hàng online',
    category: 'global'
  }
}

const DEFAULT_POPULAR_TLDS = ['.vn', '.com.vn', '.com', '.net', '.biz.vn', '.org', '.io', '.ai']

function getPricing(tld: string): DomainPricing {
  const norm = tld.startsWith('.') ? tld.toLowerCase() : `.${tld.toLowerCase()}`
  return TLD_PRICING[norm] || {
    tld: norm,
    register: 350000,
    renew: 390000,
    transfer: 350000,
    formatted: '350.000đ',
    renewFormatted: '390.000đ/năm',
    category: 'global'
  }
}

// 1. Check via iNET RMS API (dms.inet.vn)
async function checkWithInet(domain: string, token: string): Promise<{ available: boolean; raw?: any } | null> {
  if (!token) return null
  try {
    const res = await fetch('https://dms.inet.vn/api/rms/v1/domain/checkavailable', {
      method: 'POST',
      headers: {
        token: token.trim(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name: domain }),
      signal: AbortSignal.timeout(6000)
    })

    if (!res.ok) return null
    const data = await res.json()
    if (data.status === 'available' || data.available === 'available') {
      return { available: true, raw: data }
    }
    if (data.status === 'notavailable' || data.registrar) {
      return { available: false, raw: data }
    }
    return null
  } catch (err) {
    return null
  }
}

// 2. High-speed Fallback via DNS over HTTPS (Google & Cloudflare)
async function checkWithDoh(domain: string): Promise<boolean> {
  try {
    const res = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=SOA`, {
      signal: AbortSignal.timeout(4000)
    })
    if (!res.ok) return false
    const data = await res.json()
    // Status 3 = NXDOMAIN (Domain does not exist -> available)
    if (data.Status === 3) {
      return true
    }
    // Status 0 with Answer / Authority SOA typically means registered
    if (data.Status === 0 && (data.Answer?.length || data.Authority?.length)) {
      return false
    }
    return false
  } catch {
    return false
  }
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => ({}))
  const rawQuery = String(body?.query || '').trim().toLowerCase()

  if (!rawQuery) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Vui lòng nhập tên miền hoặc từ khóa cần tra cứu'
    })
  }

  // Clean domain name / label
  let cleaned = rawQuery.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0].trim()
  cleaned = cleaned.replace(/[^a-z0-9.-]/g, '')

  if (!cleaned) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tên miền chứa ký tự không hợp lệ'
    })
  }

  const config = useRuntimeConfig()
  const inetToken = config.inetApiKey || process.env.INET_API_KEY || '833B0F52569584E8342C6C2A0826486DFCB0FCBD'

  // Determine if user entered a full domain or just a keyword
  let baseLabel = cleaned
  let requestedTld = '.vn'

  // Match known TLDs
  const tldMatches = Object.keys(TLD_PRICING).sort((a, b) => b.length - a.length)
  for (const t of tldMatches) {
    if (cleaned.endsWith(t)) {
      requestedTld = t
      baseLabel = cleaned.slice(0, -t.length)
      break
    }
  }

  // If user passed a single word with no dot (e.g. "mybrand")
  if (!cleaned.includes('.')) {
    baseLabel = cleaned
    requestedTld = body?.tld || '.vn'
  }

  const primaryDomain = `${baseLabel}${requestedTld}`

  const livePrices = await fetchResellerDomainPrices()

  // Check function with iNET & fallback
  async function checkSingleDomain(d: string, ext: string) {
    const pricing = await getResellerDomainPrice(ext)
    let available = false
    let source = 'system'

    const inetRes = await checkWithInet(d, inetToken)
    if (inetRes !== null) {
      available = inetRes.available
      source = 'system'
    } else {
      // Fallback
      available = await checkWithDoh(d)
      source = 'doh'
    }

    return {
      domain: d,
      name: baseLabel,
      extension: ext,
      available,
      source,
      pricing
    }
  }

  // 1. Check primary domain
  const primaryResult = await checkSingleDomain(primaryDomain, requestedTld)

  // 2. Concurrently check alternative popular extensions
  const altTlds = DEFAULT_POPULAR_TLDS.filter(t => t !== requestedTld)
  const altPromises = altTlds.map(ext => checkSingleDomain(`${baseLabel}${ext}`, ext))
  const alternativeResults = await Promise.all(altPromises)

  return {
    success: true,
    query: rawQuery,
    baseLabel,
    primary: primaryResult,
    alternatives: alternativeResults,
    allPricing: Object.values(livePrices),
    checkedAt: new Date().toISOString()
  }
})
