import { defineEventHandler } from 'h3'
import { fetchResellerDomainPrices } from '../../utils/inet'

export default defineEventHandler(async () => {
  const pricingMap = await fetchResellerDomainPrices()

  const quickTldKeys = ['.vn', '.com.vn', '.com', '.net', '.biz.vn', '.ai.vn', '.io.vn', '.xyz']
  const quickTlds = quickTldKeys.map(tld => {
    const fee = pricingMap[tld]
    const priceFormatted = fee ? fee.formatted : 'Liên hệ'
    // Format compact price e.g. "612k", "364k"
    const compactPrice = fee && fee.register > 0 
      ? (fee.register >= 1000000 
          ? (fee.register / 1000000).toFixed(1).replace('.0', '') + 'tr' 
          : Math.round(fee.register / 1000) + 'k')
      : 'Liên hệ'

    return {
      tld,
      price: compactPrice,
      fullPrice: priceFormatted,
      highlight: tld === '.vn' || tld === '.com.vn'
    }
  })

  // Catalog items sorted: .vn first, then global, then tech
  const catalogOrder = [
    '.vn', '.com.vn', '.net.vn', '.biz.vn', '.org.vn', '.edu.vn', '.ai.vn', '.io.vn',
    '.com', '.net', '.org', '.info', '.biz', '.xyz', '.store', '.site', '.online',
    '.tech', '.io', '.ai', '.me', '.shop'
  ]

  const catalog = catalogOrder.map(tld => {
    const fee = pricingMap[tld]
    if (!fee) return null
    return {
      tld: fee.tld,
      name: fee.name,
      register: fee.formatted,
      renew: fee.renewFormatted,
      transfer: fee.transferFormatted,
      rawRegister: fee.register,
      rawRenew: fee.renew,
      category: fee.category,
      popular: fee.popular,
      badge: fee.badge,
      desc: fee.desc
    }
  }).filter(Boolean)

  return {
    success: true,
    quickTlds,
    catalog,
    pricingMap
  }
})
