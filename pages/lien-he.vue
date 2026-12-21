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

const { data: page } = await useAsyncData('page-lien-he', () =>
  api.getSingle('lien-he', 'page')
)

const scf = computed<Record<string, any>>(() => (page.value?.scf as any) || {})

const contactBadge = computed(() => scf.value.contact_badge || 'Kết nối trực tiếp với QNSOFT')
const heroTitle = computed(() => scf.value.contact_hero_title || 'Trao đổi trực tiếp về dự án của bạn.')
const heroSubtitle = computed(
  () =>
    scf.value.contact_hero_subtitle ||
    toPlainText(page.value?.excerpt) ||
    'Đội ngũ tư vấn tại TP. Quy Nhơn luôn sẵn sàng lắng nghe nhu cầu, phân tích giải pháp và gửi báo giá chi tiết hoàn toàn miễn phí.'
)

const companyName = computed(
  () => scf.value.contact_company_name || store.config?.contact?.company_name || 'CÔNG TY TNHH CÔNG NGHỆ QNSOFT'
)
const taxId = computed(
  () => scf.value.contact_tax_id || (store.config?.contact as any)?.tax_id || '4101597485'
)
const address = computed(
  () => scf.value.contact_address || store.config?.contact?.address || '182 Hai Bà Trưng, TP. Quy Nhơn, Tỉnh Bình Định'
)
const hotline = computed(
  () => scf.value.contact_hotline || store.config?.contact?.hotline || '0902 599 444'
)
const hotlineDigits = computed(() => hotline.value.replace(/\s+/g, ''))
const email = computed(
  () => scf.value.contact_email || store.config?.contact?.email || 'info@thietkewebquynhon.com'
)
const workingHours = computed(
  () =>
    scf.value.contact_working_hours ||
    store.config?.contact?.working_hours ||
    'Thứ 2 – Thứ 7: 08:00 – 17:30 · Hỗ trợ kỹ thuật 24/7 qua Hotline/Zalo'
)
const nationwideTitle = computed(() => scf.value.contact_nationwide_title || 'Hỗ trợ khách hàng toàn quốc')
const nationwideDesc = computed(
  () =>
    scf.value.contact_nationwide_desc ||
    'Khách hàng ngoài tỉnh Bình Định có thể làm việc linh hoạt qua Google Meet, Zalo và ký hợp đồng trực tuyến theo quy trình chuẩn hóa của QNSOFT.'
)

const wpExtraContent = computed(() => {
  const html = optimizeWpHtml(extractRawHtml(page.value?.content))
  return toPlainText(html).length > 0 ? html : ''
})

useYoastSeo(
  () => page.value?.yoast_head_json,
  () => ({
    title: 'Liên hệ tư vấn thiết kế Website & Web App | QNSOFT',
    description:
      'Liên hệ Công ty TNHH Công nghệ QNSOFT tại 182 Hai Bà Trưng, Quy Nhơn. Tư vấn báo giá miễn phí 24/7 qua Hotline/Zalo: 0902 599 444.',
  })
)
useBreadcrumbSchema([
  { name: 'Trang chủ', path: '/' },
  { name: 'Liên hệ', path: '/lien-he' },
])
</script>

<template>
  <div ref="pageRoot">
    <section class="qn-page-hero border-b border-border pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div class="qn-atmosphere" aria-hidden="true">
        <div class="qn-glow qn-glow-a"></div>
        <div class="qn-glow qn-glow-b"></div>
        <div class="qn-ribbon qn-ribbon-a"></div>
        <div class="qn-ribbon qn-ribbon-b"></div>
      </div>
      <div class="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" class="mb-6">
          <ol class="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <li><NuxtLink to="/" class="hover:text-brand-deep transition-colors">Trang chủ</NuxtLink></li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li aria-current="page" class="font-semibold text-ink">Liên hệ</li>
          </ol>
        </nav>

        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep" v-html="toInlineHtml(contactBadge)" />
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink" v-html="toInlineHtml(heroTitle)" />
          <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]" v-html="toInlineHtml(heroSubtitle)" />
        </div>
      </div>
    </section>

    <section class="qn-journey-bg py-14 sm:py-20" aria-labelledby="contact-grid-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <h2 id="contact-grid-heading" class="sr-only">Thông tin liên hệ và biểu mẫu tư vấn</h2>

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <!-- Left: Verified QNSOFT Office Info -->
          <div class="space-y-5 lg:col-span-5">
            <div class="qn-glass-card rounded-[1.5rem] border border-white/90 p-6 sm:p-7">
              <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Văn phòng giao dịch</p>
              <h3 class="mt-2 text-xl font-bold text-ink">{{ companyName }}</h3>

              <dl class="mt-5 space-y-4 border-t border-border pt-5 text-sm">
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Địa chỉ trụ sở</dt>
                  <dd class="mt-1 font-medium text-ink">{{ address }}</dd>
                </div>
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Mã số thuế</dt>
                  <dd class="mt-1 tabular-nums font-medium text-ink">{{ taxId }}</dd>
                </div>
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Hotline / Zalo hỗ trợ 24/7</dt>
                  <dd class="mt-1">
                    <a :href="`tel:${hotlineDigits}`" class="tabular-nums text-lg font-bold text-brand-deep hover:underline">{{ hotline }}</a>
                  </dd>
                </div>
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Email công việc</dt>
                  <dd class="mt-1">
                    <a :href="`mailto:${email}`" class="font-medium text-ink hover:text-brand-deep hover:underline">{{ email }}</a>
                  </dd>
                </div>
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Thời gian làm việc</dt>
                  <dd class="mt-1 text-ink-muted">{{ workingHours }}</dd>
                </div>
              </dl>
            </div>

            <div class="qn-bento-card-dark rounded-[1.5rem] border border-white/10 p-6 text-white">
              <p class="text-xs font-semibold uppercase tracking-wider text-brand">{{ nationwideTitle }}</p>
              <p class="mt-2 text-sm leading-relaxed text-white/80" v-html="toInlineHtml(nationwideDesc)" />
              <NuxtLink to="/chinh-sach/quy-trinh-trien-khai" class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
                Xem quy trình triển khai &rarr;
              </NuxtLink>
            </div>
          </div>

          <!-- Right: Accessible Form (:user-invalid + ARIA live announcer) -->
          <div class="qn-glass-card rounded-[1.5rem] border border-white/90 p-6 sm:p-8 lg:col-span-7">
            <h3 class="text-2xl font-bold text-ink">Gửi yêu cầu báo giá &amp; tư vấn</h3>
            <p class="mt-2 text-sm text-ink-muted">Điền thông tin ngắn gọn bên dưới, chuyên viên QNSOFT sẽ chủ động liên hệ lại cho bạn.</p>

            <form id="contact-page-form" class="qn-form mt-6 space-y-5">
              <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label for="c-name" class="block text-sm font-semibold text-ink">Họ và tên <span class="text-red-600">*</span></label>
                  <span id="c-name-hint" class="mt-0.5 block text-xs text-ink-muted">Họ tên người phụ trách liên hệ</span>
                  <input id="c-name" name="name" type="text" required autocomplete="name" aria-describedby="c-name-hint" data-error="c-name-err" placeholder="Nguyễn Văn A" class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60">
                  <p id="c-name-err" class="qn-error-msg">Lỗi: Vui lòng nhập họ và tên của bạn.</p>
                </div>

                <div>
                  <label for="c-phone" class="block text-sm font-semibold text-ink">Số điện thoại / Zalo <span class="text-red-600">*</span></label>
                  <span id="c-phone-hint" class="mt-0.5 block text-xs text-ink-muted">Định dạng: 0902 599 444</span>
                  <input id="c-phone" name="phone" type="tel" inputmode="tel" required pattern="[0-9\s\.\-\+]{9,15}" autocomplete="tel" aria-describedby="c-phone-hint" data-error="c-phone-err" placeholder="0902 xxx xxx" class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60">
                  <p id="c-phone-err" class="qn-error-msg">Lỗi: Nhập số điện thoại hợp lệ từ 9 đến 15 chữ số.</p>
                </div>
              </div>

              <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label for="c-email" class="block text-sm font-semibold text-ink">Email doanh nghiệp</label>
                  <span id="c-email-hint" class="mt-0.5 block text-xs text-ink-muted">Định dạng: ten@doanhnghiep.vn</span>
                  <input id="c-email" name="email" type="email" inputmode="email" autocomplete="email" aria-describedby="c-email-hint" data-error="c-email-err" placeholder="ten@doanhnghiep.vn" class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60">
                  <p id="c-email-err" class="qn-error-msg">Lỗi: Vui lòng nhập email đúng định dạng ten@doanhnghiep.vn.</p>
                </div>

                <div>
                  <label for="c-company" class="block text-sm font-semibold text-ink">Tên doanh nghiệp / Đơn vị</label>
                  <span id="c-company-hint" class="mt-0.5 block text-xs text-ink-muted">Không bắt buộc nếu là cá nhân</span>
                  <input id="c-company" name="company" type="text" autocomplete="organization" aria-describedby="c-company-hint" placeholder="Công ty TNHH..." class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60">
                </div>
              </div>

              <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label for="c-service" class="block text-sm font-semibold text-ink">Dịch vụ quan tâm</label>
                  <select id="c-service" name="service" class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink">
                    <option value="thiet-ke-website">Thiết kế Website chuẩn SEO</option>
                    <option value="lap-trinh-web-app">Lập trình Web App &amp; CRM</option>
                    <option value="quang-cao-online">Quảng cáo Google / Facebook / TikTok</option>
                    <option value="content-marketing">Content Marketing &amp; SEO tổng thể</option>
                    <option value="cham-soc-website">Chăm sóc &amp; Bảo trì Website</option>
                    <option value="hosting-ten-mien">Hosting &amp; Tên miền</option>
                  </select>
                </div>

                <div>
                  <label for="c-budget" class="block text-sm font-semibold text-ink">Ngân sách dự kiến</label>
                  <select id="c-budget" name="budget" class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink">
                    <option value="6tr">Gói Cơ Bản (từ 6 triệu)</option>
                    <option value="9tr">Gói Chuyên Nghiệp (từ 9 triệu)</option>
                    <option value="custom">Thiết kế / Lập trình theo yêu cầu</option>
                    <option value="consult">Cần tư vấn thêm về chi phí</option>
                  </select>
                </div>
              </div>

              <div>
                <label for="c-message" class="block text-sm font-semibold text-ink">Mô tả nhu cầu dự án <span class="text-red-600">*</span></label>
                <span id="c-message-hint" class="mt-0.5 block text-xs text-ink-muted">Ghi ngắn gọn lĩnh vực kinh doanh, tính năng mong muốn hoặc website tham khảo</span>
                <textarea id="c-message" name="message" rows="4" required aria-describedby="c-message-hint" data-error="c-message-err" placeholder="Ví dụ: Công ty tôi kinh doanh du lịch tại Quy Nhơn, cần website giới thiệu tour song ngữ Việt - Anh và form đặt tour nhanh..." class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60"></textarea>
                <p id="c-message-err" class="qn-error-msg">Lỗi: Vui lòng mô tả ngắn nhu cầu để QNSOFT tư vấn chính xác.</p>
              </div>

              <p id="contact-page-status" role="status" aria-live="polite" class="hidden rounded-xl bg-brand-soft px-4 py-3.5 text-sm font-medium text-brand-deep"></p>

              <div class="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p class="text-xs text-ink-muted">Thông tin được bảo mật theo <NuxtLink to="/chinh-sach/bao-mat-thong-tin" class="font-semibold text-brand-deep hover:underline">Chính sách bảo mật QNSOFT</NuxtLink>.</p>
                <button type="submit" class="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-deep px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer">
                  Gửi yêu cầu tư vấn &rarr;
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Optional WordPress Editor Content -->
        <div v-if="wpExtraContent" class="mt-10 rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-10">
          <div class="wp-content" v-html="wpExtraContent" />
        </div>
      </div>
    </section>
  </div>
</template>
