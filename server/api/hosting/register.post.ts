import { defineEventHandler, readBody, createError } from 'h3'
import { getResellerHostingPlanById, formatVND } from '../../utils/inet'

export default defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => ({}))

  const planId = Number(body?.planId || 0)
  const durationMonths = Math.max(3, Math.min(60, Number(body?.durationMonths) || 12))
  const domain = String(body?.domain || '').trim().toLowerCase()
  const customerName = String(body?.customerName || '').trim()
  const phone = String(body?.phone || '').trim()
  const email = String(body?.email || '').trim()
  const companyName = String(body?.companyName || '').trim()
  const note = String(body?.note || '').trim()

  if (!planId || !customerName || !phone || !email) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Vui lòng chọn gói Hosting và điền đầy đủ Họ tên, Số điện thoại, Email.'
    })
  }

  const found = await getResellerHostingPlanById(planId)
  if (!found) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Không tìm thấy gói Hosting tương ứng trên hệ thống.'
    })
  }

  const { category, plan } = found
  const effectiveMonths = Math.max(plan.minReg || 3, durationMonths)
  const subtotal = plan.monthlyPrice * effectiveMonths
  const vatRate = plan.vat || 10
  const vatAmount = Math.round(subtotal * (vatRate / 100))
  const grandTotal = subtotal + vatAmount

  const orderId = `HST-${Date.now().toString(36).toUpperCase()}`
  const transferSyntax = `DK HOSTING ${plan.name.toUpperCase()} ${orderId}`
  const vietQrUrl = `https://img.vietqr.io/image/970436-1021479750-compact2.png?amount=${grandTotal}&addInfo=${encodeURIComponent(transferSyntax)}&accountName=CONG%20TY%20TNHH%20CONG%20NGHE%20QNSOFT`

  // Sync order to WordPress lead API
  try {
    const config = useRuntimeConfig()
    const apiBase = config.public?.apiBase || 'https://cms.qnsoft.vn'
    await $fetch(`${apiBase}/wp-json/qnsoft/v1/lead`, {
      method: 'POST',
      body: {
        name: customerName,
        phone,
        email,
        service: `Đăng ký ${category.label}: ${plan.name}`,
        source: 'Website - Đăng ký Hosting iNET',
        estimated_price: formatVND(grandTotal),
        selected_features: `Gói: ${category.label} - ${plan.name} (Plan ID: ${plan.planId}) | Thời hạn: ${effectiveMonths} tháng | Đơn giá: ${plan.formattedMonthly}/tháng`,
        note: `Mã đơn: ${orderId} | Tên miền gắn kèm: ${domain || 'Chưa có'} | Công ty: ${companyName || 'Chưa cung cấp'}${note ? ` | Ghi chú: ${note}` : ''}`
      }
    })
  } catch (err) {
    console.error('Failed to sync hosting order to WP lead:', err)
  }

  return {
    success: true,
    orderId,
    category: {
      type: category.type,
      label: category.label,
    },
    plan: {
      planId: plan.planId,
      name: plan.name,
      monthlyPrice: plan.monthlyPrice,
      formattedMonthly: plan.formattedMonthly,
    },
    durationMonths: effectiveMonths,
    domain: domain || 'Chưa có (tư vấn sau)',
    customerName,
    phone,
    email,
    companyName,
    pricing: {
      monthlyPrice: plan.monthlyPrice,
      subtotal,
      vatRate,
      vatAmount,
      grandTotal,
      formattedSubtotal: formatVND(subtotal),
      formattedVat: formatVND(vatAmount),
      formattedTotal: formatVND(grandTotal),
    },
    payment: {
      bankName: 'Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank)',
      accountNumber: '1021479750',
      accountHolder: 'CÔNG TY TNHH CÔNG NGHỆ QNSOFT',
      branch: 'Bình Định',
      transferSyntax,
      vietQrUrl,
    },
    message: `Yêu cầu đăng ký ${category.label} (${plan.name}) đã được ghi nhận. Kỹ sư QNSOFT sẽ kích hoạt dịch vụ trong 15 phút.`
  }
})
