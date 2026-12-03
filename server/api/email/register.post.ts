import { defineEventHandler, readBody, createError } from 'h3'
import { fetchResellerEmailPrices } from '../../utils/inet'

export default defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => ({}))

  const packageId = String(body?.packageId || 'package-b').trim().toLowerCase()
  const domain = String(body?.domain || '').trim().toLowerCase()
  const duration = Number(body?.duration) || 1
  const customerName = String(body?.customerName || '').trim()
  const phone = String(body?.phone || '').trim()
  const email = String(body?.email || '').trim()
  const companyName = String(body?.companyName || '').trim()

  if (!customerName || !phone || !email) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Vui lòng điền đầy đủ Họ tên, Số điện thoại và Email.'
    })
  }

  // Fetch live configured prices from iNET Reseller
  const packagesMap = await fetchResellerEmailPrices()
  const pkg = packagesMap[packageId] || packagesMap['package-b']

  // Multi-year discount (5% for 2 years, 10% for 3 years, 15% for 5 years)
  let discountRate = 0
  if (duration === 2) discountRate = 0.05
  if (duration === 3) discountRate = 0.1
  if (duration >= 5) discountRate = 0.15

  const subtotal = pkg.yearlyPrice * duration
  const discountAmount = Math.round(subtotal * discountRate)
  const afterDiscount = subtotal - discountAmount
  const vatAmount = Math.round(afterDiscount * 0.1)
  const grandTotal = afterDiscount + vatAmount

  const orderId = `MAIL-${Date.now().toString(36).toUpperCase()}`

  const formatVnd = (num: number) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })
      .format(num)
      .replace('₫', 'đ')

  const vietQrUrl = `https://img.vietqr.io/image/970436-1021479750-compact2.png?amount=${grandTotal}&addInfo=${encodeURIComponent(`DK EMAIL ${pkg.name.toUpperCase()} ${orderId}`)}&accountName=CONG%20TY%20TNHH%20CONG%20NGHE%20QNSOFT`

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
        service: `Đăng ký Email Doanh Nghiệp: ${pkg.name}`,
        source: 'Website - Đăng ký Email',
        estimated_price: formatVnd(grandTotal),
        selected_features: `Gói: ${pkg.name} (${pkg.storage}, ${pkg.accounts} hộp thư) | Thời hạn: ${duration} năm`,
        note: `Mã đơn: ${orderId} | Tên miền gắn kèm: ${domain || 'Chưa có'} | Công ty: ${companyName || 'Chưa cung cấp'}`
      }
    })
  } catch (err) {
    console.error('Failed to sync email package order to WP lead:', err)
  }

  return {
    success: true,
    orderId,
    pkg,
    domain: domain || 'Chưa có (đăng ký sau)',
    duration,
    customerName,
    phone,
    email,
    companyName,
    pricing: {
      subtotal,
      discountAmount,
      afterDiscount,
      vatAmount,
      grandTotal,
      formattedTotal: formatVnd(grandTotal)
    },
    payment: {
      bankName: 'Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank)',
      accountNumber: '1021479750',
      accountHolder: 'CÔNG TY TNHH CÔNG NGHỆ QNSOFT',
      branch: 'Bình Định',
      transferSyntax: `DK EMAIL ${pkg.name.toUpperCase()} ${orderId}`,
      vietQrUrl
    }
  }
})
