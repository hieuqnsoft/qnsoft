import type {
  DomainCheckItem,
  DomainCheckResponse,
  DomainPricingFee,
  DomainWhoisData,
  HostingCategoryItem,
  HostingPlanItem,
} from '~/types/inet'

const DEFAULT_POPULAR_TLDS = ['.vn', '.com.vn', '.com', '.net', '.ai.vn', '.io.vn', '.org', '.xyz']

const COUNTRY_NAMES: Record<string, string> = {
  VN: 'Việt Nam (VN)',
  US: 'Hoa Kỳ (United States)',
  SG: 'Singapore (SG)',
  JP: 'Nhật Bản (Japan)',
  KR: 'Hàn Quốc (South Korea)',
  CN: 'Trung Quốc (China)',
  GB: 'Vương quốc Anh (United Kingdom)',
  UK: 'Vương quốc Anh (United Kingdom)',
  DE: 'Đức (Germany)',
  FR: 'Pháp (France)',
  AU: 'Úc (Australia)',
  CA: 'Canada',
  NL: 'Hà Lan (Netherlands)',
  HK: 'Hồng Kông (Hong Kong)',
  TW: 'Đài Loan (Taiwan)',
}

function formatVnd(amount: number): string {
  if (amount === 0) return 'Miễn phí'
  return new Intl.NumberFormat('vi-VN').format(Math.round(amount)) + 'đ'
}

export function normalizeDomainInput(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split('/')[0]
    .replace(/\s+/g, '')
    .replace(/[^a-z0-9.-]/g, '')
    .replace(/^\.+|\.+$/g, '')
    .replace(/\.{2,}/g, '.')
}

function resolveFee(ext: string, pricingMap: Record<string, DomainPricingFee>): DomainPricingFee {
  const norm = ext.startsWith('.') ? ext.toLowerCase() : `.${ext.toLowerCase()}`
  if (pricingMap[norm]) {
    return pricingMap[norm]
  }
  return {
    tld: norm,
    suffix: norm.replace(/^\./, ''),
    name: `Tên miền ${norm}`,
    register: 350000,
    renew: 390000,
    transfer: 0,
    vat: norm.endsWith('.vn') ? 0 : 10,
    formatted: '350.000đ',
    renewFormatted: '390.000đ/năm',
    transferFormatted: 'Miễn phí',
    category: norm.endsWith('.vn') ? 'vn' : 'global',
  }
}

async function queryDohJson(domain: string, recordType: 'NS' | 'SOA' | 'DS'): Promise<any | null> {
  // 1. Google Public DNS-over-HTTPS (CORS: *)
  try {
    const res = await fetch(
      `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=${recordType}`,
      { signal: AbortSignal.timeout(4500) }
    )
    if (res.ok) {
      return await res.json()
    }
  } catch {
    // Fall through to Cloudflare DoH
  }

  // 2. Cloudflare DNS-over-HTTPS fallback (CORS: *)
  try {
    const res = await fetch(
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=${recordType}`,
      {
        headers: { Accept: 'application/dns-json' },
        signal: AbortSignal.timeout(4500),
      }
    )
    if (res.ok) {
      return await res.json()
    }
  } catch {
    // Ignore
  }

  return null
}

async function checkAvailabilityClient(domain: string, verifyWithRdap = false): Promise<boolean> {
  const nsData = await queryDohJson(domain, 'NS')
  if (nsData) {
    if (nsData.Status === 3) {
      // NXDOMAIN -> double-check primary international domain via RDAP if requested
      if (verifyWithRdap && !domain.endsWith('.vn')) {
        try {
          const rdapRes = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
            headers: { Accept: 'application/rdap+json, application/json' },
            signal: AbortSignal.timeout(3000),
          })
          if (rdapRes.status === 200) return false
          if (rdapRes.status === 404) return true
        } catch {
          // Trust DoH NXDOMAIN when RDAP times out or rate-limits
        }
      }
      return true
    }

    if (nsData.Status === 0 && Array.isArray(nsData.Answer) && nsData.Answer.length > 0) {
      return false
    }

    // Status 0 with no NS answer: verify SOA record
    const soaData = await queryDohJson(domain, 'SOA')
    if (soaData) {
      if (soaData.Status === 3) return true
      if (soaData.Status === 0 && (soaData.Answer?.length || soaData.Authority?.length)) {
        // Check whether Authority SOA is the domain itself or parent zone
        const authName = String(soaData.Authority?.[0]?.name || '').replace(/\.$/, '').toLowerCase()
        if (authName === domain) return false
        return soaData.Answer?.length ? false : true
      }
    }
  }

  // Fallback to RDAP for non-.vn domains if both DoH providers failed
  if (!domain.endsWith('.vn')) {
    try {
      const rdapRes = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
        headers: { Accept: 'application/rdap+json, application/json' },
        signal: AbortSignal.timeout(4000),
      })
      if (rdapRes.status === 404) return true
      if (rdapRes.status === 200) return false
    } catch {
      // Ignore
    }
  }

  return false
}

function formatDateVi(dStr?: string): string | undefined {
  if (!dStr) return undefined
  try {
    const d = new Date(dStr)
    if (isNaN(d.getTime())) return dStr
    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear()
    return `${day}/${month}/${year}`
  } catch {
    return dStr
  }
}

function getTimeRemaining(expDate?: string): { daysRemaining: number; text: string } | undefined {
  if (!expDate) return undefined
  try {
    const exp = new Date(expDate)
    if (isNaN(exp.getTime())) return undefined
    const days = Math.ceil((exp.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    if (days < 0) return { daysRemaining: days, text: 'Đã hết hạn' }
    if (days === 0) return { daysRemaining: 0, text: 'Hết hạn trong hôm nay' }
    if (days > 365) {
      return { daysRemaining: days, text: `Còn ~${(days / 365.25).toFixed(1)} năm (${days.toLocaleString('vi-VN')} ngày)` }
    }
    const months = Math.floor(days / 30)
    if (months >= 1) {
      return { daysRemaining: days, text: `Còn ~${months} tháng (${days} ngày)` }
    }
    return { daysRemaining: days, text: `Còn ${days} ngày` }
  } catch {
    return undefined
  }
}

function parseVcardField(vcards: any[], fieldName: string): any {
  if (!Array.isArray(vcards)) return null
  const item = vcards.find((v: any) => Array.isArray(v) && v[0] === fieldName)
  return item ? item[3] : null
}

function parseVcardCountry(vcards: any[]): string | null {
  if (!Array.isArray(vcards)) return null
  const adr = vcards.find((v: any) => Array.isArray(v) && v[0] === 'adr')
  return adr?.[1]?.cc || null
}

export const useDomainHostingClient = () => {
  const wpApi = useWpApi()

  /**
   * Check domain availability: tries Nitro /api/domain/check first,
   * automatically falls back to browser DoH/RDAP on static hosting (nuxt generate).
   */
  const checkDomain = async (
    rawQuery: string,
    selectedTld: string,
    pricingMap: Record<string, DomainPricingFee> = {}
  ): Promise<DomainCheckResponse> => {
    const trimmed = rawQuery.trim()
    if (!trimmed) {
      throw new Error('Vui lòng nhập tên miền hoặc từ khóa cần tra cứu')
    }

    // 1. Try server API (works on Node/SSR server & local dev)
    try {
      const serverRes = await $fetch<DomainCheckResponse>('/api/domain/check', {
        method: 'GET',
        query: { query: trimmed, tld: selectedTld },
        timeout: 8000,
      })
      if (serverRes && typeof serverRes === 'object' && serverRes.success && serverRes.primary?.domain) {
        return serverRes
      }
    } catch (err: any) {
      // Only rethrow explicit 400 validation errors from our own API
      if (err?.statusCode === 400 && err?.data?.statusMessage) {
        throw new Error(err.data.statusMessage)
      }
      // Otherwise (404 / static hosting / network), fall through seamlessly to client-side lookup
    }

    // 2. Static-hosting client-side lookup using real-time DoH + RDAP + pre-baked pricingMap
    const cleaned = normalizeDomainInput(trimmed)
    if (!cleaned) {
      throw new Error('Tên miền chứa ký tự không hợp lệ')
    }

    const knownTlds = Array.from(new Set([...Object.keys(pricingMap), ...DEFAULT_POPULAR_TLDS]))
      .sort((a, b) => b.length - a.length)

    let baseLabel = cleaned
    let requestedTld = (selectedTld || '.vn').trim().toLowerCase()
    if (!requestedTld.startsWith('.')) {
      requestedTld = `.${requestedTld}`
    }

    let matchedExistingTld = false
    for (const t of knownTlds) {
      if (cleaned.endsWith(t) && cleaned.length > t.length) {
        requestedTld = t
        baseLabel = cleaned.slice(0, -t.length).replace(/\.+$/, '')
        matchedExistingTld = true
        break
      }
    }

    if (!matchedExistingTld && cleaned.includes('.')) {
      const firstDot = cleaned.indexOf('.')
      baseLabel = cleaned.slice(0, firstDot)
      requestedTld = cleaned.slice(firstDot)
    }

    baseLabel = baseLabel.replace(/[^a-z0-9-]/g, '').replace(/^-+|-+$/g, '')
    if (!baseLabel) {
      throw new Error('Vui lòng nhập phần tên miền hợp lệ (ví dụ: tencongty hoặc tencongty.vn)')
    }

    const primaryDomain = `${baseLabel}${requestedTld}`
    const altTlds = DEFAULT_POPULAR_TLDS.filter(t => t !== requestedTld)

    const checkOne = async (domain: string, ext: string, isPrimary: boolean): Promise<DomainCheckItem> => {
      const available = await checkAvailabilityClient(domain, isPrimary)
      return {
        domain,
        name: baseLabel,
        extension: ext,
        available,
        source: 'doh',
        pricing: resolveFee(ext, pricingMap),
      }
    }

    const [primary, ...alternatives] = await Promise.all([
      checkOne(primaryDomain, requestedTld, true),
      ...altTlds.map(ext => checkOne(`${baseLabel}${ext}`, ext, false)),
    ])

    return {
      success: true,
      query: trimmed,
      baseLabel,
      primary,
      alternatives,
      checkedAt: new Date().toISOString(),
    }
  }

  /**
   * Lookup WHOIS info: tries Nitro /api/domain/whois first,
   * falls back to browser RDAP + Google/Cloudflare DoH on static hosting.
   */
  const lookupWhois = async (targetDomain: string): Promise<DomainWhoisData> => {
    const domain = targetDomain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '')

    try {
      const serverRes = await $fetch<{ success: boolean; whois: DomainWhoisData }>('/api/domain/whois', {
        method: 'GET',
        query: { domain },
        timeout: 8000,
      })
      if (serverRes && typeof serverRes === 'object' && serverRes.success && serverRes.whois?.domain) {
        return serverRes.whois
      }
    } catch {
      // Fall through to client-side RDAP + DoH lookup
    }

    const isVn = domain.endsWith('.vn')
    const result: DomainWhoisData = {
      domain,
      available: false,
      isVnDomain: isVn,
      nameservers: [],
      status: [],
      officialLookupUrl: isVn
        ? 'https://tracuutenmien.gov.vn/'
        : `https://lookup.icann.org/en/lookup?name=${encodeURIComponent(domain)}`,
    }

    // Try RDAP for international domains
    if (!isVn) {
      try {
        const rdapRes = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
          headers: { Accept: 'application/rdap+json, application/json' },
          signal: AbortSignal.timeout(5000),
        })

        if (rdapRes.status === 404) {
          result.available = true
          return result
        }

        if (rdapRes.ok) {
          const data = await rdapRes.json()
          const registrarEntity = data.entities?.find((e: any) =>
            e.roles?.includes('registrar') || e.vcardArray?.[1]?.some((v: any) => v[0] === 'fn')
          )
          if (registrarEntity) {
            result.registrar = parseVcardField(registrarEntity.vcardArray?.[1], 'fn') || registrarEntity.handle || 'Nhà đăng ký quốc tế'
          }

          const registrantEntity = data.entities?.find((e: any) => e.roles?.includes('registrant'))
          if (registrantEntity?.vcardArray?.[1]) {
            const vcards = registrantEntity.vcardArray[1]
            const org = parseVcardField(vcards, 'org')
            const fn = parseVcardField(vcards, 'fn')
            const cc = parseVcardCountry(vcards)
            if (org && !String(org).toLowerCase().includes('redacted')) result.registrantOrg = org
            if (fn && !String(fn).toLowerCase().includes('redacted')) result.registrant = fn
            if (cc) result.registrantCountry = COUNTRY_NAMES[cc.toUpperCase()] || cc
          }

          if (!result.registrant && result.registrantOrg) {
            result.registrant = result.registrantOrg
          } else if (!result.registrant) {
            result.registrant = 'Bảo mật quyền riêng tư (Privacy Protected / GDPR)'
          }

          if (Array.isArray(data.events)) {
            for (const ev of data.events) {
              if (ev.eventAction === 'registration' && !result.createdDate) result.createdDate = ev.eventDate
              if (ev.eventAction === 'expiration' && !result.expiredDate) result.expiredDate = ev.eventDate
              if (ev.eventAction === 'last changed' && !result.updatedDate) result.updatedDate = ev.eventDate
            }
          }

          result.createdDateFormatted = formatDateVi(result.createdDate)
          result.expiredDateFormatted = formatDateVi(result.expiredDate)
          result.updatedDateFormatted = formatDateVi(result.updatedDate)
          const remaining = getTimeRemaining(result.expiredDate)
          if (remaining) {
            result.daysRemaining = remaining.daysRemaining
            result.timeRemainingText = remaining.text
          }

          if (Array.isArray(data.nameservers)) {
            result.nameservers = data.nameservers
              .map((ns: any) => (ns.ldhName || ns.handle)?.toLowerCase())
              .filter(Boolean)
          }
          if (Array.isArray(data.status)) {
            result.status = data.status
          }
          if (data.secureDNS) {
            result.dnssec = !!data.secureDNS.delegationSigned
          }
          return result
        }
      } catch {
        // Fall through to DoH
      }
    }

    // DoH DNS info (works for both .vn and international fallback)
    const [nsRes, soaRes, dsRes] = await Promise.all([
      queryDohJson(domain, 'NS'),
      queryDohJson(domain, 'SOA'),
      queryDohJson(domain, 'DS'),
    ])

    if (nsRes?.Status === 3 && soaRes?.Status === 3) {
      result.available = true
      return result
    }

    if (Array.isArray(nsRes?.Answer)) {
      result.nameservers = nsRes.Answer.map((a: any) =>
        String(a.data || '').replace(/\.$/, '').toLowerCase()
      ).filter(Boolean)
    }

    result.dnssec = Array.isArray(dsRes?.Answer) && dsRes.Answer.length > 0
    result.registrar = result.registrar || (isVn ? 'Trung tâm Internet Việt Nam (VNNIC - Bộ TT&TT)' : 'Hệ thống Quản lý Tên miền Quốc tế')
    result.registrant = result.registrant || (isVn ? 'Chủ thể tên miền .VN (Được bảo vệ theo NĐ 13/2023/NĐ-CP & VNNIC)' : 'Bảo mật thông tin cá nhân (Privacy Protected)')
    result.status = ['Đang hoạt động (Active)']
    return result
  }

  /**
   * Register domain order: tries Nitro /api/domain/register first,
   * falls back to direct WordPress Lead API + client-side VietQR generation on static hosting.
   */
  const registerDomainOrder = async (params: {
    domainItem: DomainCheckItem
    duration: number
    registrantType: 'personal' | 'business'
    customerName: string
    phone: string
    email: string
    idNumber: string
    address: string
  }) => {
    try {
      const serverRes = await $fetch<any>('/api/domain/register', {
        method: 'POST',
        body: {
          domain: params.domainItem.domain,
          duration: params.duration,
          registrantType: params.registrantType,
          customerName: params.customerName,
          phone: params.phone,
          email: params.email,
          idNumber: params.idNumber,
          address: params.address,
          dnsOption: 'default',
        },
        timeout: 8000,
      })
      if (serverRes && typeof serverRes === 'object' && serverRes.success && serverRes.orderId) {
        return serverRes
      }
    } catch (err: any) {
      if (err?.statusCode === 400 && err?.data?.statusMessage) {
        throw new Error(err.data.statusMessage)
      }
      // Fall through to static WordPress lead submission
    }

    const fee = params.domainItem.pricing
    const basePrice = fee.register
    const renewPrice = fee.renew > 0 ? fee.renew : fee.register
    const totalPrice = basePrice + Math.max(0, params.duration - 1) * renewPrice
    const vatRate = fee.vat || (params.domainItem.domain.endsWith('.vn') ? 0 : 10)
    const vatAmount = Math.round(totalPrice * (vatRate / 100))
    const grandTotal = totalPrice + vatAmount
    const orderId = `DOM-${Date.now().toString(36).toUpperCase()}`
    const transferSyntax = `DK TEN MIEN ${params.domainItem.domain.toUpperCase()} ${orderId}`
    const vietQrUrl = `https://img.vietqr.io/image/970436-1021479750-compact2.png?amount=${grandTotal}&addInfo=${encodeURIComponent(transferSyntax)}&accountName=CONG%20TY%20TNHH%20CONG%20NGHE%20QNSOFT`

    await wpApi.submitLead({
      name: params.customerName,
      phone: params.phone,
      email: params.email,
      service: `Đăng ký Tên Miền: ${params.domainItem.domain.toUpperCase()}`,
      source: 'Website - Đăng ký Tên Miền',
      note: `Mã đơn: ${orderId} | Thời hạn: ${params.duration} năm | Phân loại: ${params.registrantType === 'business' ? 'Doanh nghiệp' : 'Cá nhân'} | CCCD/MST: ${params.idNumber || 'Chưa cung cấp'} | Địa chỉ: ${params.address || 'Chưa cung cấp'} | Tổng tiền: ${formatVnd(grandTotal)}`,
    })

    return {
      success: true,
      orderId,
      domain: params.domainItem.domain,
      duration: params.duration,
      pricing: {
        basePrice,
        renewPrice,
        totalPrice,
        vatAmount,
        grandTotal,
        formattedTotal: formatVnd(grandTotal),
      },
      payment: {
        bankName: 'Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank)',
        accountNumber: '1021479750',
        accountHolder: 'CÔNG TY TNHH CÔNG NGHỆ QNSOFT',
        branch: 'Bình Định',
        transferSyntax,
        vietQrUrl,
      },
      message: `Yêu cầu đăng ký tên miền ${params.domainItem.domain} đã được ghi nhận. Kỹ sư QNSOFT sẽ liên hệ xác thực hồ sơ trong 15 phút.`,
    }
  }

  /**
   * Register hosting order: tries Nitro /api/hosting/register first,
   * falls back to direct WordPress Lead API + client-side VietQR generation on static hosting.
   */
  const registerHostingOrder = async (params: {
    category: HostingCategoryItem
    plan: HostingPlanItem
    durationMonths: number
    domain: string
    customerName: string
    phone: string
    email: string
    companyName: string
    note: string
  }) => {
    try {
      const serverRes = await $fetch<any>('/api/hosting/register', {
        method: 'POST',
        body: {
          planId: params.plan.planId,
          planType: params.plan.type,
          durationMonths: params.durationMonths,
          domain: params.domain,
          customerName: params.customerName,
          phone: params.phone,
          email: params.email,
          companyName: params.companyName,
          note: params.note,
        },
        timeout: 8000,
      })
      if (serverRes && typeof serverRes === 'object' && serverRes.success && serverRes.orderId) {
        return serverRes
      }
    } catch (err: any) {
      if (err?.statusCode === 400 && err?.data?.statusMessage) {
        throw new Error(err.data.statusMessage)
      }
      // Fall through to static WordPress lead submission
    }

    const effectiveMonths = Math.max(params.plan.minReg || 3, params.durationMonths)
    const subtotal = params.plan.monthlyPrice * effectiveMonths
    const vatRate = params.plan.vat || 10
    const vatAmount = Math.round(subtotal * (vatRate / 100))
    const grandTotal = subtotal + vatAmount
    const orderId = `HST-${Date.now().toString(36).toUpperCase()}`
    const transferSyntax = `DK HOSTING ${params.plan.name.toUpperCase()} ${orderId}`
    const vietQrUrl = `https://img.vietqr.io/image/970436-1021479750-compact2.png?amount=${grandTotal}&addInfo=${encodeURIComponent(transferSyntax)}&accountName=CONG%20TY%20TNHH%20CONG%20NGHE%20QNSOFT`

    await wpApi.submitLead({
      name: params.customerName,
      phone: params.phone,
      email: params.email,
      service: `Đăng ký ${params.category.label}: ${params.plan.name}`,
      source: 'Website - Đăng ký Hosting',
      note: `Mã đơn: ${orderId} | Gói: ${params.category.label} - ${params.plan.name} (ID: ${params.plan.planId}) | Thời hạn: ${effectiveMonths} tháng | Tên miền gắn kèm: ${params.domain || 'Chưa có'} | Công ty: ${params.companyName || 'Chưa cung cấp'} | Tổng tiền: ${formatVnd(grandTotal)}${params.note ? ` | Ghi chú: ${params.note}` : ''}`,
    })

    return {
      success: true,
      orderId,
      pricing: {
        monthlyPrice: params.plan.monthlyPrice,
        subtotal,
        vatRate,
        vatAmount,
        grandTotal,
        formattedTotal: formatVnd(grandTotal),
      },
      payment: {
        bankName: 'Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank)',
        accountNumber: '1021479750',
        accountHolder: 'CÔNG TY TNHH CÔNG NGHỆ QNSOFT',
        branch: 'Bình Định',
        transferSyntax,
        vietQrUrl,
      },
      message: `Yêu cầu đăng ký ${params.category.label} (${params.plan.name}) đã được ghi nhận. Kỹ sư QNSOFT sẽ kích hoạt dịch vụ trong 15 phút.`,
    }
  }

  return {
    checkDomain,
    lookupWhois,
    registerDomainOrder,
    registerHostingOrder,
  }
}
