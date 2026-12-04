<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWpApi } from '~/composables/useWpApi'
import { useYoastSeo } from '~/composables/useYoastSeo'
import { useConfigStore } from '~/stores/config'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const api = useWpApi()
const store = useConfigStore()
const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

const { data: page } = await useAsyncData('page-thanh-toan', () =>
  api.getSingle('thanh-toan', 'page')
)

const heroExcerpt = computed(
  () =>
    toInlineHtml(page.value?.excerpt) ||
    'Quét mã VietQR chuẩn Napas 247 hoặc sao chép nhanh số tài khoản Vietcombank chính thức của QNSOFT. Giao dịch an toàn, đối soát tự động và xuất hóa đơn VAT đầy đủ.'
)
const hotline = computed(() => store.config?.contact?.hotline || '0902 599 444')
const hotlineDigits = computed(() => hotline.value.replace(/\s+/g, ''))
const wpExtraContent = computed(() => {
  const html = extractRawHtml(page.value?.content)
  return toPlainText(html).length > 0 ? html : ''
})

useYoastSeo(
  () => page.value?.yoast_head_json,
  () => ({
    title: 'Thông tin thanh toán Vietcombank | QNSOFT',
    description:
      'Thông tin chuyển khoản ngân hàng Vietcombank chính thức của Công ty TNHH Công nghệ QNSOFT — STK 1021479750, hỗ trợ VietQR và xuất hóa đơn VAT.',
  })
)
useBreadcrumbSchema([
  { name: 'Trang chủ', path: '/' },
  { name: 'Thanh toán', path: '/thanh-toan' },
])
</script>

<template>
  <div ref="pageRoot">
<!-- ====================================================================
         VIETCOMBANK-INSPIRED CORPORATE PAYMENT HERO & LIVE VIETQR HUB
         ==================================================================== -->
    <section class="vcb-stage pt-8 pb-16 text-white sm:pt-12 sm:pb-20">
      <div class="vcb-beam-a" aria-hidden="true"></div>
      <div class="vcb-beam-b" aria-hidden="true"></div>

      <div class="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" class="no-print mb-6">
          <ol class="flex flex-wrap items-center gap-2 text-xs text-white/75">
            <li><NuxtLink to="/" class="hover:text-[#83bf3f] transition-colors">Trang chủ</NuxtLink></li>
            <li aria-hidden="true" class="text-white/40">/</li>
            <li><NuxtLink to="/bang-gia" class="hover:text-[#83bf3f] transition-colors">Bảng giá</NuxtLink></li>
            <li aria-hidden="true" class="text-white/40">/</li>
            <li aria-current="page" class="font-semibold text-white">Thông tin thanh toán</li>
          </ol>
        </nav>

        <!-- Top Banking Header Row -->
        <div class="mb-9 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div class="max-w-2xl">
            <div class="inline-flex items-center gap-2.5 rounded-full border border-[#83bf3f]/40 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <span class="h-2 w-2 rounded-full bg-[#83bf3f]" aria-hidden="true"></span>
              <span class="tracking-wide uppercase">VIETCOMBANK · TÀI KHOẢN DOANH NGHIỆP CHÍNH THỨC</span>
            </div>
            <h1 class="mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white">
              Thông tin thanh toán <span class="text-[#83bf3f]">Công ty TNHH Công Nghệ QNSOFT.</span>
            </h1>
            <p class="mt-3 text-base leading-relaxed text-white/80" v-html="heroExcerpt" />
          </div>

          <div class="no-print flex flex-wrap items-center gap-3">
            <button type="button" data-print-profile class="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#005030] cursor-pointer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
              <span>In phiếu chuyển khoản</span>
            </button>
            <a :href="`tel:${hotlineDigits}`" class="inline-flex min-h-11 items-center justify-center rounded-full bg-[#83bf3f] px-5 text-sm font-bold text-[#00351f] transition-colors hover:bg-white">
              Xác nhận Zalo: {{ hotline }}
            </a>
          </div>
        </div>

        <!-- 2-Column Centerpiece: Left Digital Bank Card + Details | Right Live Scannable VietQR -->
        <div class="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">

          <!-- LEFT: VCB Corporate Card + Structured Copy Table + Quick Amount Builder -->
          <div class="space-y-6 lg:col-span-7">

            <!-- Metallic Forest-Green Vietcombank Corporate Account Card -->
            <div class="vcb-bank-card rounded-[1.75rem] border border-white/20 p-6 sm:p-8">
              <div class="relative z-10">
                <div class="flex flex-wrap items-center justify-between gap-4">
                  <div class="flex items-center gap-3">
                    <!-- Clean geometric V-leaf banking badge (original vector mark) -->
                    <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#83bf3f] text-[#00351f] shadow-sm" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4.5 6.5 11.2 18.5c.35.62 1.25.62 1.6 0L19.5 6.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.5 6.5 12 11.2 14.5 6.5" stroke="#005030" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </span>
                    <div>
                      <p class="text-base font-extrabold tracking-tight text-white">Vietcombank</p>
                      <p class="text-[11px] font-medium text-white/75">Ngân hàng TMCP Ngoại thương Việt Nam · BIN 970436</p>
                    </div>
                  </div>
                  <span class="rounded-full border border-[#83bf3f]/50 bg-[#83bf3f]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#b6ef73]">
                    Tài khoản doanh nghiệp
                  </span>
                </div>

                <!-- Highlighted Account Number -->
                <div class="mt-8 border-y border-white/15 py-5">
                  <p class="text-xs font-medium uppercase tracking-[0.14em] text-white/70">Số tài khoản thụ hưởng</p>
                  <div class="mt-2 flex flex-wrap items-center justify-between gap-4">
                    <p class="tabular-nums text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold tracking-[0.06em] text-white">
                      1021 479 750
                    </p>
                    <span id="vcb-acc-raw" class="sr-only">1021479750</span>
                    <span class="qn-copy-wrap no-print"><button type="button" class="qn-copy-btn !border-white/25 !bg-white/10 !text-white hover:!bg-[#83bf3f] hover:!border-[#83bf3f] hover:!text-[#00351f] !px-3" command="--copy" commandfor="vcb-acc-raw" aria-label="Sao chép số tài khoản 1021479750"><svg class="icon-copy h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="icon-check h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Sao chép STK</span></button><span class="qn-copy-tip" role="status"></span></span>
                  </div>
                </div>

                <!-- Beneficiary & Tax Info -->
                <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p class="text-[11px] font-medium uppercase tracking-wider text-white/65">Người thụ hưởng</p>
                    <p class="mt-1 text-base font-bold uppercase tracking-wide text-white">Công ty TNHH Công Nghệ QNSOFT</p>
                  </div>
                  <div class="sm:text-right">
                    <p class="text-[11px] font-medium uppercase tracking-wider text-white/65">Mã số thuế xuất VAT</p>
                    <p class="mt-1 tabular-nums text-base font-bold text-[#b6ef73]">4101597485</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Crisp White Structured Copyable Transfer Info + Interactive QR Builder -->
            <div class="rounded-[1.75rem] border border-white/25 bg-white p-6 text-ink shadow-xl sm:p-7">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2efe7] pb-4">
                <div>
                  <h2 class="text-lg font-bold text-[#005030]">Chi tiết thông tin chuyển khoản</h2>
                  <p class="text-xs text-ink-muted">Nhấn nút sao chép từng dòng để dán trực tiếp vào ứng dụng ngân hàng</p>
                </div>
                <span class="rounded-full bg-[#eaf7ef] px-3 py-1 text-xs font-bold text-[#005030]">Napas 24/7</span>
              </div>

              <dl class="mt-4 divide-y divide-[#ebf3ee] text-sm">
                <div class="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <div>
                    <dt class="text-xs font-medium text-ink-muted">Ngân hàng thụ hưởng</dt>
                    <dd id="vcb-bank-text" class="mt-0.5 font-bold text-ink">Ngân hàng Vietcombank (TMCP Ngoại thương Việt Nam)</dd>
                  </div>
                  <span class="rounded-lg bg-[#f2faf5] px-2.5 py-1 tabular-nums text-xs font-semibold text-[#005030]">VCB · 970436</span>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <div>
                    <dt class="text-xs font-medium text-ink-muted">Số tài khoản</dt>
                    <dd id="vcb-acc-copy" class="mt-0.5 tabular-nums text-lg font-extrabold tracking-wide text-[#005030]">1021479750</dd>
                  </div>
                  <span class="qn-copy-wrap no-print"><button type="button" class="qn-copy-btn !border-[#cfe3d6] !bg-[#f2faf5] !text-[#005030] hover:!bg-[#005030] hover:!border-[#005030] hover:!text-white !px-3" command="--copy" commandfor="vcb-acc-copy" aria-label="Sao chép số tài khoản 1021479750"><svg class="icon-copy h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="icon-check h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Sao chép</span></button><span class="qn-copy-tip" role="status"></span></span>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <div>
                    <dt class="text-xs font-medium text-ink-muted">Người thụ hưởng</dt>
                    <dd id="vcb-owner-copy" class="mt-0.5 font-bold text-ink">Công ty TNHH Công Nghệ QNSOFT</dd>
                  </div>
                  <span class="qn-copy-wrap no-print"><button type="button" class="qn-copy-btn !border-[#cfe3d6] !bg-[#f2faf5] !text-[#005030] hover:!bg-[#005030] hover:!border-[#005030] hover:!text-white !px-3" command="--copy" commandfor="vcb-owner-copy" aria-label="Sao chép tên Công ty TNHH Công Nghệ QNSOFT"><svg class="icon-copy h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="icon-check h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Sao chép</span></button><span class="qn-copy-tip" role="status"></span></span>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <div class="min-w-0 flex-1">
                    <dt class="text-xs font-medium text-ink-muted">Nội dung chuyển khoản</dt>
                    <dd id="vcb-memo-copy" class="mt-0.5 break-words font-bold text-[#005030]">QNSOFT THANH TOAN DICH VU</dd>
                  </div>
                  <span class="qn-copy-wrap no-print"><button type="button" class="qn-copy-btn !border-[#cfe3d6] !bg-[#f2faf5] !text-[#005030] hover:!bg-[#005030] hover:!border-[#005030] hover:!text-white !px-3" command="--copy" commandfor="vcb-memo-copy" aria-label="Sao chép nội dung chuyển khoản"><svg class="icon-copy h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="icon-check h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Sao chép</span></button><span class="qn-copy-tip" role="status"></span></span>
                </div>
              </dl>

              <!-- Interactive Quick VietQR Amount & Note Customizer -->
              <div class="no-print mt-5 rounded-2xl border border-[#d6eadc] bg-[#f2faf5] p-4 sm:p-5">
                <p class="text-xs font-bold uppercase tracking-wider text-[#005030]">Tạo nhanh mã VietQR theo số tiền &amp; nội dung</p>
                <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="Chọn nhanh mức thanh toán">
                  <button type="button" class="vcb-chip rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer" data-qr-amount="0" aria-pressed="true">Tự nhập trên App</button>
                  <button type="button" class="vcb-chip rounded-full px-3 py-1.5 tabular-nums text-xs font-semibold cursor-pointer" data-qr-amount="3000000" aria-pressed="false">3.000.000đ (Cọc Gói 6tr)</button>
                  <button type="button" class="vcb-chip rounded-full px-3 py-1.5 tabular-nums text-xs font-semibold cursor-pointer" data-qr-amount="4500000" aria-pressed="false">4.500.000đ (Cọc Gói 9tr)</button>
                  <button type="button" class="vcb-chip rounded-full px-3 py-1.5 tabular-nums text-xs font-semibold cursor-pointer" data-qr-amount="6000000" aria-pressed="false">6.000.000đ</button>
                  <button type="button" class="vcb-chip rounded-full px-3 py-1.5 tabular-nums text-xs font-semibold cursor-pointer" data-qr-amount="9000000" aria-pressed="false">9.000.000đ</button>
                </div>

                <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label for="qr-custom-amount" class="block text-xs font-semibold text-[#005030]">Số tiền thanh toán (VNĐ)</label>
                    <input id="qr-custom-amount" type="number" min="0" step="100000" inputmode="numeric" placeholder="Ví dụ: 3000000" class="mt-1 block w-full rounded-xl border border-[#c8e2d1] bg-white px-3.5 py-2.5 tabular-nums text-sm text-ink placeholder:text-ink-muted/60">
                  </div>
                  <div>
                    <label for="qr-custom-memo" class="block text-xs font-semibold text-[#005030]">Nội dung chuyển khoản (không dấu)</label>
                    <input id="qr-custom-memo" type="text" maxlength="60" value="QNSOFT THANH TOAN DICH VU" placeholder="VD: CTY ABC THANH TOAN WEB" class="mt-1 block w-full rounded-xl border border-[#c8e2d1] bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60">
                  </div>
                </div>
              </div>
            </div>

          </div>

          <!-- RIGHT: Scannable VietQR VCB Card -->
          <div class="lg:sticky lg:top-24 lg:col-span-5">
            <div class="overflow-hidden rounded-[1.75rem] border border-white/25 bg-white text-ink shadow-2xl">
              <!-- Signature Vietcombank Top Bar -->
              <div class="flex items-center justify-between bg-gradient-to-r from-[#005030] via-[#006b3e] to-[#4f9438] px-6 py-4 text-white">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.14em] text-[#b6ef73]">VietQR · Napas 247</p>
                  <p class="mt-0.5 text-base font-bold">Quét mã thanh toán nhanh</p>
                </div>
                <span class="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-bold tracking-wider">VCB</span>
              </div>

              <div class="p-6 text-center sm:p-7">
                <!-- Framed Real Scannable VietQR -->
                <div class="vcb-qr-frame mx-auto max-w-[290px]">
                  <span class="vcb-qr-corner vcb-qr-corner-tl" aria-hidden="true"></span>
                  <span class="vcb-qr-corner vcb-qr-corner-tr" aria-hidden="true"></span>
                  <span class="vcb-qr-corner vcb-qr-corner-bl" aria-hidden="true"></span>
                  <span class="vcb-qr-corner vcb-qr-corner-br" aria-hidden="true"></span>

                  <img
                    id="vcb-qr-img"
                    src="/assets/vietqr-qnsoft-vcb.svg"
                    data-fallback-src="/assets/vietqr-qnsoft-vcb.svg"
                    alt="Mã VietQR chuyển khoản ngân hàng Vietcombank số tài khoản 1021479750 Công ty TNHH Công Nghệ QNSOFT"
                    width="490"
                    height="490"
                    fetchpriority="high"
                    class="mx-auto aspect-square w-full rounded-lg object-contain"
                  >
                </div>

                <!-- Live Payment Readout beneath QR -->
                <div class="mt-5 rounded-2xl border border-[#e0efe6] bg-[#f2faf5] p-4 text-left text-xs">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-ink-muted">Số tài khoản VCB</span>
                    <span class="tabular-nums font-extrabold text-[#005030]">1021479750</span>
                  </div>
                  <div class="mt-2 flex items-center justify-between gap-2">
                    <span class="text-ink-muted">Chủ tài khoản</span>
                    <span class="text-right font-bold text-ink">Công ty TNHH Công Nghệ QNSOFT</span>
                  </div>
                  <div class="mt-2 flex items-center justify-between gap-2 border-t border-[#d8ebdf] pt-2">
                    <span class="text-ink-muted">Số tiền trên QR</span>
                    <span id="vcb-qr-amount-display" class="tabular-nums font-extrabold text-[#005030]">Khách tự nhập trên App</span>
                  </div>
                  <div class="mt-1.5 flex items-center justify-between gap-2">
                    <span class="shrink-0 text-ink-muted">Nội dung CK</span>
                    <span id="vcb-qr-memo-display" class="truncate font-semibold text-ink">QNSOFT THANH TOAN DICH VU</span>
                  </div>
                </div>

                <p class="mt-4 text-xs leading-relaxed text-ink-muted">
                  Hỗ trợ quét trực tiếp từ <strong>VCB Digibank</strong> và toàn bộ ứng dụng ngân hàng, ví điện tử hỗ trợ chuẩn VietQR tại Việt Nam.
                </p>

                <div class="no-print mt-5 grid grid-cols-2 gap-2.5">
                  <a
                    id="vcb-qr-download"
                    href="/assets/vietqr-qnsoft-vcb.svg"
                    download="VietQR-QNSOFT-VCB-1021479750.svg"
                    class="inline-flex min-h-11 items-center justify-center rounded-full bg-[#005030] px-4 text-xs font-bold text-white transition-colors hover:bg-[#006b3e]"
                  >
                    Tải mã VietQR
                  </a>
                  <button
                    type="button"
                    data-open-consult
                    class="inline-flex min-h-11 items-center justify-center rounded-full border border-[#005030]/25 bg-[#f2faf5] px-4 text-xs font-bold text-[#005030] transition-colors hover:bg-[#e1f4e8] cursor-pointer"
                  >
                    Gửi xác nhận CK
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ====================================================================
         3-STEP SAFE PAYMENT VERIFICATION & CORPORATE TERMS (VCB MINT SURFACE)
         ==================================================================== -->
    <section class="vcb-surface border-b border-[#dbece1] py-16 sm:py-20" aria-labelledby="vcb-steps-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="text-xs font-bold uppercase tracking-[0.14em] text-[#006b3e]">Hướng dẫn thanh toán an toàn</p>
          <h2 id="vcb-steps-heading" class="mt-2 text-[clamp(1.65rem,2.6vw,2.3rem)] font-bold tracking-[-0.025em] text-[#003b23]">
            3 bước chuyển khoản &amp; đối soát nhanh cùng QNSOFT.
          </h2>
        </div>

        <ol class="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          <li class="rounded-2xl border border-[#d6eadc] bg-white/92 p-6 shadow-2xs backdrop-blur-sm">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#005030] tabular-nums text-sm font-bold text-[#83bf3f]">01</span>
            <h3 class="mt-4 text-base font-bold text-[#003b23]">Kiểm tra đúng chủ tài khoản</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">
              Trước khi xác nhận trên app ngân hàng, đối chiếu chính xác số tài khoản <strong class="tabular-nums text-[#005030]">1021479750</strong> và tên thụ hưởng <strong class="text-ink">Công ty TNHH Công Nghệ QNSOFT</strong> tại Ngân hàng Vietcombank.
            </p>
          </li>

          <li class="rounded-2xl border border-[#d6eadc] bg-white/92 p-6 shadow-2xs backdrop-blur-sm">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#005030] tabular-nums text-sm font-bold text-[#83bf3f]">02</span>
            <h3 class="mt-4 text-base font-bold text-[#003b23]">Ghi rõ tên công ty / mã hợp đồng</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">
              Nhập nội dung chuyển khoản kèm tên doanh nghiệp hoặc tên miền website (ví dụ: <span class="font-semibold text-[#005030]">CTY ABC THANH TOAN WEB</span>) để bộ phận kế toán QNSOFT đối soát ngay lập tức.
            </p>
          </li>

          <li class="rounded-2xl border border-[#d6eadc] bg-white/92 p-6 shadow-2xs backdrop-blur-sm">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#005030] tabular-nums text-sm font-bold text-[#83bf3f]">03</span>
            <h3 class="mt-4 text-base font-bold text-[#003b23]">Gửi biên lai &amp; nhận hóa đơn VAT</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">
              Gửi ảnh chụp giao dịch thành công qua Zalo <a href="tel:0902599444" class="tabular-nums font-bold text-[#006b3e] hover:underline">0902 599 444</a> hoặc email <a href="mailto:info@thietkewebquynhon.com" class="font-semibold text-[#006b3e] hover:underline">info@thietkewebquynhon.com</a> để xác nhận và xuất hóa đơn VAT điện tử.
            </p>
          </li>
        </ol>

        <!-- Payment Schedule & Direct Office Option -->
        <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div class="rounded-2xl border border-[#d6eadc] bg-white p-6 sm:p-7 lg:col-span-7">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[#006b3e]">Tiến độ thanh toán chuẩn</p>
            <h3 class="mt-1.5 text-xl font-bold text-[#003b23]">Chia đợt rõ ràng theo mốc nghiệm thu</h3>
            <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="rounded-xl border border-[#e0efe6] bg-[#f2faf5] p-4">
                <p class="tabular-nums text-xs font-bold uppercase tracking-wider text-[#006b3e]">Đợt 1 · 50% giá trị</p>
                <p class="mt-1.5 text-sm font-bold text-ink">Ngay khi ký hợp đồng</p>
                <p class="mt-1 text-xs leading-relaxed text-ink-muted">Khởi động thiết kế giao diện mẫu, cấu trúc trang và lập trình tính năng.</p>
              </div>
              <div class="rounded-xl border border-[#e0efe6] bg-[#f2faf5] p-4">
                <p class="tabular-nums text-xs font-bold uppercase tracking-wider text-[#006b3e]">Đợt 2 · 50% còn lại</p>
                <p class="mt-1.5 text-sm font-bold text-ink">Sau khi kiểm thử &amp; nghiệm thu</p>
                <p class="mt-1 text-xs leading-relaxed text-ink-muted">Cấu hình tên miền chính thức, bảo mật SSL, bàn giao quản trị &amp; xuất hóa đơn VAT.</p>
              </div>
            </div>
          </div>

          <div class="rounded-2xl border border-[#005030]/20 bg-[#005030] p-6 text-white sm:p-7 lg:col-span-5">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[#83bf3f]">Thanh toán trực tiếp &amp; Hóa đơn VAT</p>
            <h3 class="mt-1.5 text-xl font-bold text-white">Văn phòng giao dịch tại Quy Nhơn</h3>
            <ul class="mt-4 space-y-2.5 text-sm text-white/85">
              <li><strong class="text-white">Đơn vị:</strong> Công ty TNHH Công Nghệ QNSOFT</li>
              <li><strong class="text-white">Mã số thuế:</strong> <span class="tabular-nums font-semibold text-[#b6ef73]">4101597485</span></li>
              <li><strong class="text-white">Địa chỉ:</strong> 182 Hai Bà Trưng, TP. Quy Nhơn, Tỉnh Bình Định</li>
              <li><strong class="text-white">Kế toán / Hỗ trợ:</strong> <a href="tel:0902599444" class="tabular-nums font-bold text-[#83bf3f] hover:underline">0902 599 444</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         PAYMENT FAQ (NATIVE <DETAILS> ACCORDION)
         ==================================================================== -->
    <section class="bg-canvas py-16 sm:py-20" aria-labelledby="vcb-faq-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[#006b3e]">Câu hỏi về thanh toán</p>
            <h2 id="vcb-faq-heading" class="mt-2 text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold text-ink">Giải đáp nhanh giao dịch &amp; hóa đơn</h2>
          </div>
          <NuxtLink to="/bang-gia" class="text-sm font-semibold text-[#006b3e] hover:underline">Xem lại bảng giá dịch vụ &rarr;</NuxtLink>
        </div>

        <div class="grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:items-start">
          <details class="faq-item" name="vcb-pay-faq" open>
            <summary><span>Chuyển khoản từ ngân hàng khác ngoài Vietcombank có được không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Hoàn toàn được. Bạn chỉ cần mở bất kỳ ứng dụng ngân hàng nào hỗ trợ chuyển nhanh Napas 247, quét mã VietQR trên trang này hoặc nhập số tài khoản Vietcombank <strong>1021479750</strong> — tiền sẽ về tài khoản công ty QNSOFT ngay lập tức.</div>
          </details>
          <details class="faq-item" name="vcb-pay-faq">
            <summary><span>QNSOFT có xuất hóa đơn giá trị gia tăng (VAT) cho doanh nghiệp không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Có. Vì đây là tài khoản ngân hàng chính thức đứng tên <strong>Công ty TNHH Công Nghệ QNSOFT</strong> (MST: 4101597485), mọi giao dịch chuyển khoản đều đủ điều kiện ký hợp đồng và xuất hóa đơn VAT điện tử hợp lệ.</div>
          </details>
          <details class="faq-item" name="vcb-pay-faq">
            <summary><span>Sau khi chuyển khoản bao lâu tôi nhận được xác nhận?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Ngay sau khi nhận được thông báo biến động số dư hoặc ảnh biên lai gửi qua Zalo <strong>0902 599 444</strong>, QNSOFT sẽ xác nhận trong vòng 15–30 phút và tiến hành các bước triển khai theo hợp đồng.</div>
          </details>
          <details class="faq-item" name="vcb-pay-faq">
            <summary><span>Nếu ghi nhầm nội dung chuyển khoản thì xử lý thế nào?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Bạn chỉ cần chụp màn hình biên lai chuyển khoản thành công (có mã giao dịch và thời gian) rồi gửi qua Zalo 0902 599 444 hoặc email info@thietkewebquynhon.com để kế toán QNSOFT đối soát thủ công nhanh chóng.</div>
          </details>
        </div>
      </div>
    </section>
  </div>
</template>
