import { defineEventHandler, readBody, getQuery, createError } from 'h3'

export interface WhoisResult {
  domain: string
  available: boolean
  isVnDomain: boolean
  registrar?: string
  registrant?: string
  registrantOrg?: string
  registrantCountry?: string
  adminContact?: string
  createdDate?: string
  createdDateFormatted?: string
  expiredDate?: string
  expiredDateFormatted?: string
  updatedDate?: string
  updatedDateFormatted?: string
  daysRemaining?: number
  timeRemainingText?: string
  nameservers: string[]
  status: string[]
  dnssec?: boolean
  officialLookupUrl?: string
  raw?: string
}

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
  IN: 'Ấn Độ (India)',
  MY: 'Malaysia',
  TH: 'Thái Lan (Thailand)',
  ID: 'Indonesia'
}

function formatDate(dStr?: string): string | undefined {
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

function parseVnDate(str?: string | null): { formatted: string; iso: string; dateObj: Date } | null {
  if (!str) return null
  const clean = str.trim()
  const parts = clean.split('-')
  if (parts.length === 3) {
    const d = parseInt(parts[0], 10)
    const m = parseInt(parts[1], 10) - 1
    const y = parseInt(parts[2], 10)
    if (!isNaN(d) && !isNaN(m) && !isNaN(y)) {
      const dateObj = new Date(y, m, d)
      const dayStr = String(d).padStart(2, '0')
      const monthStr = String(m + 1).padStart(2, '0')
      return {
        dateObj,
        formatted: `${dayStr}/${monthStr}/${y}`,
        iso: `${y}-${monthStr}-${dayStr}`
      }
    }
  }
  return null
}

function getTimeRemaining(expDate: Date | string | undefined): { daysRemaining: number; text: string } | undefined {
  if (!expDate) return undefined
  try {
    const exp = typeof expDate === 'string' ? new Date(expDate) : expDate
    if (isNaN(exp.getTime())) return undefined
    const diff = exp.getTime() - Date.now()
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
    if (days < 0) return { daysRemaining: days, text: 'Đã hết hạn' }
    if (days === 0) return { daysRemaining: 0, text: 'Hết hạn trong hôm nay' }
    if (days > 365) {
      const years = (days / 365.25).toFixed(1)
      return { daysRemaining: days, text: `Còn ~${years} năm (${days.toLocaleString('vi-VN')} ngày)` }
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

function parseVcardAddressCountry(vcards: any[]): string | null {
  if (!Array.isArray(vcards)) return null
  const adr = vcards.find((v: any) => Array.isArray(v) && v[0] === 'adr')
  if (adr && adr[1]?.cc) return adr[1].cc
  return null
}

export default defineEventHandler(async (event) => {
  const queryParams = getQuery(event)
  const body = event.method === 'POST' ? await readBody(event).catch(() => ({})) : {}
  let domain = String(body?.domain ?? queryParams?.domain ?? '').trim().toLowerCase()

  // Clean protocol and trailing slashes if present
  domain = domain.replace(/^https?:\/\//, '').replace(/\/.*$/, '').trim()

  if (!domain) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Vui lòng cung cấp tên miền cần tra cứu WHOIS'
    })
  }

  const isVn = domain.endsWith('.vn')
  const result: WhoisResult = {
    domain,
    available: false,
    isVnDomain: isVn,
    nameservers: [],
    status: [],
    officialLookupUrl: isVn
      ? 'https://tracuutenmien.gov.vn/'
      : `https://lookup.icann.org/en/lookup?name=${encodeURIComponent(domain)}`
  }

  // ========================================================
  // CASE 1: VIETNAM DOMAIN (.VN) - Query tracuutenmien.gov.vn
  // ========================================================
  if (isVn) {
    try {
      const [vnHtml, nsRes, soaRes, dsRes] = await Promise.all([
        fetch('https://tracuutenmien.gov.vn/tra-cuu-thong-tin-ten-mien', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
            'Referer': 'https://tracuutenmien.gov.vn/'
          },
          body: `domainName=${encodeURIComponent(domain)}`,
          signal: AbortSignal.timeout(6000)
        }).then(r => r.text()).catch(() => null),

        fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=NS`, {
          signal: AbortSignal.timeout(4000)
        }).then(r => r.json()).catch(() => null),

        fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=SOA`, {
          signal: AbortSignal.timeout(4000)
        }).then(r => r.json()).catch(() => null),

        fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=DS`, {
          signal: AbortSignal.timeout(4000)
        }).then(r => r.json()).catch(() => null)
      ])

      // 1. Check if unassigned (Chưa cấp phát)
      if (vnHtml && (vnHtml.includes('Chưa cấp phát') || vnHtml.includes('chưa được đăng ký'))) {
        result.available = true
        return { success: true, whois: result }
      }

      // 2. Parse details from official national portal
      if (vnHtml) {
        const getMatch = (regex: RegExp): string | null => {
          const m = vnHtml.match(regex)
          return m ? m[1].replace(/<[^>]*>/g, '').trim() : null
        }

        const owner = getMatch(/Tên chủ thể đăng ký sử dụng:[\s\S]*?<td>([\s\S]*?)<\/td>/i)
        const registrar = getMatch(/Nhà đăng ký quản lý:[\s\S]*?<td>([\s\S]*?)<\/td>/i)
        const rawCreated = getMatch(/Ngày đăng ký:[\s\S]*?<td>([\s\S]*?)<\/td>/i)
        const rawExpired = getMatch(/Ngày hết hạn:[\s\S]*?<td>([\s\S]*?)<\/td>/i)

        if (owner) {
          result.registrant = owner
          result.registrantOrg = owner
          result.registrantCountry = 'Việt Nam (VN)'
        }

        if (registrar) {
          result.registrar = registrar
        }

        if (rawCreated) {
          const parsed = parseVnDate(rawCreated)
          if (parsed) {
            result.createdDate = parsed.iso
            result.createdDateFormatted = parsed.formatted
          } else {
            result.createdDateFormatted = rawCreated
          }
        }

        if (rawExpired) {
          const parsed = parseVnDate(rawExpired)
          if (parsed) {
            result.expiredDate = parsed.iso
            result.expiredDateFormatted = parsed.formatted
            const rem = getTimeRemaining(parsed.dateObj)
            if (rem) {
              result.daysRemaining = rem.daysRemaining
              result.timeRemainingText = rem.text
            }
          } else {
            result.expiredDateFormatted = rawExpired
          }
        }
      }

      // 3. DNS Information (NS, SOA, DS)
      if (nsRes?.Answer) {
        result.nameservers = nsRes.Answer.map((a: any) =>
          a.data?.replace(/\.$/, '').toLowerCase()
        ).filter(Boolean)
      }

      result.dnssec = Array.isArray(dsRes?.Answer) && dsRes.Answer.length > 0

      const soaData = soaRes?.Answer?.[0]?.data || ''
      if (soaData) {
        const parts = soaData.split(' ')
        if (parts[1]) {
          result.adminContact = parts[1].replace(/\.$/, '').replace('.', '@')
        }
      }

      // Default status for registered VN domains
      result.status = ['Đang hoạt động (Active)', 'Đã kích hoạt DNS']

      // Fallbacks if not extracted from HTML
      if (!result.registrant) {
        result.registrant = 'Chủ thể tên miền .VN (Được bảo vệ theo NĐ 13/2023/NĐ-CP & VNNIC)'
        result.registrantCountry = 'Việt Nam (VN)'
      }
      if (!result.registrar) {
        result.registrar = 'Trung tâm Internet Việt Nam (VNNIC - Bộ TT&TT)'
      }

      return { success: true, whois: result }
    } catch {
      // If error occurs, continue to fallback below
    }
  }

  // ========================================================
  // CASE 2: INTERNATIONAL DOMAINS (.COM, .NET, .ORG, etc.) - RDAP
  // ========================================================
  try {
    const rdapRes = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
      headers: {
        Accept: 'application/rdap+json, application/json',
        'User-Agent': 'QNSOFT-Domain-Checker/1.0 (https://qnsoft.vn)'
      },
      signal: AbortSignal.timeout(6000)
    })

    if (rdapRes.status === 404 && !isVn) {
      result.available = true
      return { success: true, whois: result }
    }

    if (rdapRes.ok) {
      const data = await rdapRes.json()
      result.available = false

      // Registrar
      const registrarEntity = data.entities?.find((e: any) =>
        e.roles?.includes('registrar') || e.vcardArray?.[1]?.some((v: any) => v[0] === 'fn')
      )
      if (registrarEntity) {
        const fn = parseVcardField(registrarEntity.vcardArray?.[1], 'fn')
        result.registrar = fn || registrarEntity.handle || 'Nhà đăng ký quốc tế'
      }

      // Registrant (Chủ sở hữu) in Registry RDAP
      const registrantEntity = data.entities?.find((e: any) => e.roles?.includes('registrant'))
      if (registrantEntity?.vcardArray?.[1]) {
        const vcards = registrantEntity.vcardArray[1]
        const org = parseVcardField(vcards, 'org')
        const fn = parseVcardField(vcards, 'fn')
        const cc = parseVcardAddressCountry(vcards)
        if (org && !org.toLowerCase().includes('redacted')) result.registrantOrg = org
        if (fn && !fn.toLowerCase().includes('redacted')) result.registrant = fn
        if (cc) result.registrantCountry = COUNTRY_NAMES[cc.toUpperCase()] || cc
      }

      // Follow registrar RDAP related link if registrant is missing
      const relatedLink = data.links?.find((l: any) => l.rel === 'related')?.href
      if (relatedLink && (!result.registrant || !result.registrantOrg)) {
        try {
          const regRes = await fetch(relatedLink, {
            headers: {
              Accept: 'application/rdap+json, application/json',
              'User-Agent': 'QNSOFT-Domain-Checker/1.0 (https://qnsoft.vn)'
            },
            signal: AbortSignal.timeout(4000)
          })
          if (regRes.ok) {
            const regData = await regRes.json()
            const regRegistrant = regData.entities?.find((e: any) => e.roles?.includes('registrant'))
            if (regRegistrant?.vcardArray?.[1]) {
              const rVcards = regRegistrant.vcardArray[1]
              const rOrg = parseVcardField(rVcards, 'org')
              const rFn = parseVcardField(rVcards, 'fn')
              const rCc = parseVcardAddressCountry(rVcards)
              if (rOrg && !rOrg.toLowerCase().includes('redacted')) result.registrantOrg = rOrg
              if (rFn && !rFn.toLowerCase().includes('redacted')) result.registrant = rFn
              if (rCc && !result.registrantCountry) {
                result.registrantCountry = COUNTRY_NAMES[rCc.toUpperCase()] || rCc
              }
            }

            if (Array.isArray(regData.events)) {
              for (const ev of regData.events) {
                if (ev.eventAction === 'registration' && !result.createdDate) {
                  result.createdDate = ev.eventDate
                }
                if ((ev.eventAction === 'expiration' || ev.eventAction === 'registrar expiration') && !result.expiredDate) {
                  result.expiredDate = ev.eventDate
                }
              }
            }
          }
        } catch {
          // Ignore
        }
      }

      if (!result.registrant && result.registrantOrg) {
        result.registrant = result.registrantOrg
      } else if (!result.registrant) {
        result.registrant = 'Bảo mật quyền riêng tư (Privacy Protected / GDPR)'
      }

      // Events
      if (Array.isArray(data.events)) {
        for (const ev of data.events) {
          if (ev.eventAction === 'registration' && !result.createdDate) result.createdDate = ev.eventDate
          if (ev.eventAction === 'expiration' && !result.expiredDate) result.expiredDate = ev.eventDate
          if (ev.eventAction === 'last changed' && !result.updatedDate) result.updatedDate = ev.eventDate
        }
      }

      result.createdDateFormatted = formatDate(result.createdDate)
      result.expiredDateFormatted = formatDate(result.expiredDate)
      result.updatedDateFormatted = formatDate(result.updatedDate)
      const remaining = getTimeRemaining(result.expiredDate)
      if (remaining) {
        result.daysRemaining = remaining.daysRemaining
        result.timeRemainingText = remaining.text
      }

      // Nameservers
      if (Array.isArray(data.nameservers)) {
        result.nameservers = data.nameservers
          .map((ns: any) => (ns.ldhName || ns.handle)?.toLowerCase())
          .filter(Boolean)
      }

      // Status
      if (Array.isArray(data.status)) {
        result.status = data.status
      }

      // DNSSEC
      if (data.secureDNS) {
        result.dnssec = !!data.secureDNS.delegationSigned
      }

      return { success: true, whois: result }
    }
  } catch {
    // Continue to DNS fallback
  }

  // 3. Fallback via DNS DoH
  try {
    const [nsRes, soaRes, dsRes] = await Promise.all([
      fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=NS`, {
        signal: AbortSignal.timeout(4000)
      }).then(r => r.json()).catch(() => null),
      fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=SOA`, {
        signal: AbortSignal.timeout(4000)
      }).then(r => r.json()).catch(() => null),
      fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=DS`, {
        signal: AbortSignal.timeout(4000)
      }).then(r => r.json()).catch(() => null)
    ])

    if (nsRes?.Status === 3 && soaRes?.Status === 3) {
      result.available = true
      return { success: true, whois: result }
    }

    if (nsRes?.Answer) {
      result.nameservers = nsRes.Answer.map((a: any) =>
        a.data?.replace(/\.$/, '').toLowerCase()
      ).filter(Boolean)
    }

    result.dnssec = Array.isArray(dsRes?.Answer) && dsRes.Answer.length > 0
    result.registrar = result.registrar || (isVn ? 'Trung tâm Internet Việt Nam (VNNIC - Bộ TT&TT)' : 'Hệ thống Quản lý Tên miền Quốc tế')
    result.registrant = result.registrant || (isVn ? 'Chủ thể tên miền .VN (Được bảo vệ theo NĐ 13/2023/NĐ-CP & VNNIC)' : 'Bảo mật thông tin cá nhân (Privacy Protected)')
    result.status = result.status?.length ? result.status : ['active', 'ok']
  } catch {
    // Ignore
  }

  return { success: true, whois: result }
})
