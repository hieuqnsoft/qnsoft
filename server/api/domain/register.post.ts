import { defineEventHandler, readBody, createError } from 'h3'
import { getResellerDomainPrice } from '../../utils/inet'

export default defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => ({}))

  const domain = String(body?.domain || '').trim().toLowerCase()
  const duration = Number(body?.duration) || 1
  const registrantType = body?.registrantType === 'business' ? 'business' : 'personal'
  const customerName = String(body?.customerName || '').trim()
  const phone = String(body?.phone || '').trim()
  const email = String(body?.email || '').trim()
  const idNumber = String(body?.idNumber || '').trim() // CCCD hoặc Mã số thuế
  const address = String(body?.address || '').trim()
  const dnsOption = body?.dnsOption || 'default'

  if (!domain || !customerName || !phone || !email) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Vui lòng điền đầy đủ các thông tin bắt buộc (Tên miền, Họ tên, SĐT, Email)'
    })
  }

  // Generate unique order ID
  const orderId = `DOM-${Date.now().toString(36).toUpperCase()}`

  // Fetch live configured selling prices from iNET Reseller
  const fee = await getResellerDomainPrice(domain)
  const basePrice = fee.register
  const renewPrice = fee.renew > 0 ? fee.renew : fee.register

  // Total calculation (1st year + subsequent years)
  const totalPrice = basePrice + (duration - 1) * renewPrice
  const vatRate = fee.vat || (domain.endsWith('.vn') ? 0 : 10)
  const vatAmount = Math.round(totalPrice * (vatRate / 100))
  const grandTotal = totalPrice + vatAmount

  // Format currency
  const formatVnd = (num: number) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })
      .format(num)
      .replace('₫', 'đ')

  // VietQR URL for instant bank transfer
  const vietQrUrl = `https://img.vietqr.io/image/970436-1021479750-compact2.png?amount=${grandTotal}&addInfo=${encodeURIComponent(`DK TEN MIEN ${domain.toUpperCase()} ${orderId}`)}&accountName=CONG%20TY%20TNHH%20CONG%20NGHE%20QNSOFT`

  // Forward to WordPress lead API to save in admin & dispatch SMTP email to admin
  try {
    const config = useRuntimeConfig()
    const apiBase = config.public?.apiBase || 'https://cms.qnsoft.vn'
    await $fetch(`${apiBase}/wp-json/qnsoft/v1/lead`, {
      method: 'POST',
      body: {
        name: customerName,
        phone,
        email,
        service: `Đăng ký Tên Miền: ${domain.toUpperCase()}`,
        source: 'Website - Đăng ký Tên Miền',
        estimated_price: formatVnd(grandTotal),
        selected_features: `Thời hạn: ${duration} năm | Phân loại: ${registrantType === 'business' ? 'Doanh nghiệp' : 'Cá nhân'} | CCCD/MST: ${idNumber || 'Chưa cung cấp'}`,
        note: `Mã đơn: ${orderId} | Địa chỉ: ${address || 'Chưa cung cấp'} | Cấu hình DNS: ${dnsOption}`
      }
    })
  } catch (err) {
    console.error('Failed to sync domain order to WP lead:', err)
  }

  return {
    success: true,
    orderId,
    domain,
    duration,
    registrantType,
    customerName,
    phone,
    email,
    idNumber,
    address,
    dnsOption,
    pricing: {
      basePrice,
      renewPrice,
      totalPrice,
      vatAmount,
      grandTotal,
      formattedTotal: formatVnd(grandTotal)
    },
    payment: {
      bankName: 'Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank)',
      accountNumber: '1021479750',
      accountHolder: 'CÔNG TY TNHH CÔNG NGHỆ QNSOFT',
      branch: 'Bình Định',
      transferSyntax: `DK TEN MIEN ${domain.toUpperCase()} ${orderId}`,
      vietQrUrl
    },
    message: `Yêu cầu đăng ký tên miền ${domain} đã được ghi nhận. Kỹ sư QNSOFT sẽ liên hệ xác thực hồ sơ trong 15 phút.`
  }
})

