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

const { data: page } = await useAsyncData('page-gioi-thieu', () =>
  api.getSingle('gioi-thieu', 'page')
)

const scf = computed<Record<string, any>>(() => (page.value?.scf as any) || {})

const aboutBadge = computed(() => scf.value.about_badge || 'Về Công ty TNHH Công nghệ QNSOFT')
const heroTitle = computed(() => scf.value.about_hero_title || 'Đối tác công nghệ đồng hành cùng')
const heroHighlight = computed(() => scf.value.about_hero_title_highlight || 'doanh nghiệp số.')
const heroSubtitle = computed(
  () =>
    scf.value.about_hero_subtitle ||
    toPlainText(page.value?.excerpt) ||
    'Đặt trụ sở tại TP. Quy Nhơn, Bình Định, QNSOFT chuyên thiết kế website chuẩn SEO, lập trình Web App theo yêu cầu và triển khai giải pháp tăng trưởng trực tuyến cho hơn 300+ doanh nghiệp trên toàn quốc.'
)

const companyName = computed(() => store.config?.contact?.company_name || 'CÔNG TY TNHH CÔNG NGHỆ QNSOFT')
const taxId = computed(() => (store.config?.contact as any)?.tax_id || '4101597485')
const address = computed(() => store.config?.contact?.address || '182 Hai Bà Trưng, TP. Quy Nhơn, Bình Định')
const hotline = computed(() => store.config?.contact?.hotline || '0902 599 444')
const hotlineDigits = computed(() => hotline.value.replace(/\s+/g, ''))
const email = computed(() => store.config?.contact?.email || 'info@thietkewebquynhon.com')

const valuesEyebrow = computed(() => scf.value.values_eyebrow || 'Định hướng phát triển')
const valuesTitle = computed(
  () => scf.value.values_title || 'Kết nối tương lai số bằng nền tảng kỹ thuật bền vững.'
)
const valuesDesc = computed(
  () =>
    scf.value.values_desc ||
    'Với khẩu hiệu <strong>Connecting The Future</strong>, QNSOFT không chỉ bàn giao một giao diện đẹp mà tập trung giải quyết bài toán kinh doanh thực tế: tốc độ truy cập, khả năng xuất hiện trên Google, quy trình quản trị gọn nhẹ và sự đồng hành dài lâu.'
)
const statProjects = computed(() => scf.value.stat_projects_num || '300+')
const statSupport = computed(() => scf.value.stat_support_num || '24/7')

const defaultCoreValues = [
  {
    code: '01 · THIẾT KẾ ĐỘC QUYỀN',
    title: 'Chuẩn nhận diện thương hiệu',
    description:
      'Mỗi dự án được tư vấn bố cục, màu sắc và cấu trúc nội dung riêng theo đặc thù ngành nghề, tránh rập khuôn.',
    is_dark: false,
  },
  {
    code: '02 · KỸ THUẬT CHUẨN SEO',
    title: 'Tối ưu tốc độ & Core Web Vitals',
    description:
      'Mã nguồn gọn nhẹ, cấu trúc thẻ ngữ nghĩa chuẩn Google, hiển thị mượt trên di động, máy tính bảng và desktop.',
    is_dark: false,
  },
  {
    code: '03 · MỞ RỘNG LINH HOẠT',
    title: 'Sẵn sàng nâng cấp Web App',
    description:
      'Hệ thống dễ dàng mở rộng thêm phân hệ quản lý bán hàng, CRM, đặt lịch hoặc tích hợp đa kênh khi doanh nghiệp lớn mạnh.',
    is_dark: false,
  },
  {
    code: '04 · ĐỒNG HÀNH DÀI LÂU',
    title: 'Hỗ trợ nhanh 24/7 sau bàn giao',
    description:
      'Đội ngũ kỹ thuật tại Quy Nhơn luôn sẵn sàng hướng dẫn quản trị, sao lưu dữ liệu và xử lý phát sinh kịp thời.',
    is_dark: true,
  },
]

const coreValues = computed(() =>
  Array.isArray(scf.value.core_values) && scf.value.core_values.length > 0
    ? scf.value.core_values
    : defaultCoreValues
)

const defaultProcessSteps = [
  {
    step: '01',
    title: 'Khảo sát & Tư vấn',
    description:
      'Tiếp nhận mục tiêu kinh doanh, phân tích ngành hàng và đề xuất giải pháp kèm báo giá chi tiết.',
  },
  {
    step: '02',
    title: 'Kiến trúc & Giao diện',
    description:
      'Xây dựng sơ đồ trang multipage, thiết kế giao diện mẫu trực quan để khách hàng duyệt trước khi lập trình.',
  },
  {
    step: '03',
    title: 'Lập trình & Tối ưu SEO',
    description:
      'Phát triển tính năng, tích hợp trang quản trị dễ dùng, tối ưu tốc độ tải và chuẩn hóa cấu trúc SEO on-page.',
  },
  {
    step: '04',
    title: 'Kiểm thử & Bàn giao',
    description:
      'Kiểm tra hiển thị trên đa thiết bị, cấu hình tên miền, bảo mật SSL và hướng dẫn nhân sự vận hành.',
  },
  {
    step: '05',
    title: 'Bảo hành & Tăng trưởng',
    description:
      'Bảo trì định kỳ, đồng hành triển khai Content SEO và quảng cáo trực tuyến khi doanh nghiệp cần mở rộng.',
  },
]

const processSteps = computed(() =>
  Array.isArray(scf.value.process_steps) && scf.value.process_steps.length > 0
    ? scf.value.process_steps
    : defaultProcessSteps
)

const defaultTestimonials = [
  {
    quote:
      'Chúng tôi sử dụng dịch vụ thiết kế website trọn gói bên QNSOFT và rất hài lòng với website mình sở hữu. Giao diện dễ dùng, đội ngũ hỗ trợ rất nhanh khi cần cập nhật.',
    author: 'CEO Alo Travel',
    company: 'Thiết kế Website trọn gói',
  },
  {
    quote:
      'Các mẫu web bên QNSOFT rất đẹp và chuyên nghiệp. Từ khâu lên ý tưởng đến lúc hoàn thiện đều rõ ràng, tôi cảm thấy cực kỳ hài lòng với dịch vụ của QNSOFT.',
    author: 'Giám đốc Lâm Phát Land',
    company: 'Website Bất động sản',
  },
  {
    quote:
      'Tôi đã so sánh với nhiều ứng dụng khác nhưng giải pháp do QNSOFT phát triển đáp ứng rất nhiều yêu cầu thực tế, hoạt động nhanh và nhân sự dễ dàng sử dụng.',
    author: 'Trưởng phòng Marketing KTA',
    company: 'Lập trình Web App',
  },
]

const testimonials = computed(() =>
  Array.isArray(scf.value.testimonials) && scf.value.testimonials.length > 0
    ? scf.value.testimonials
    : defaultTestimonials
)

const wpExtraContent = computed(() => {
  const html = optimizeWpHtml(extractRawHtml(page.value?.content))
  return toPlainText(html).length > 0 ? html : ''
})

useYoastSeo(
  () => page.value?.yoast_head_json,
  () => ({
    title: 'Giới thiệu Công ty TNHH Công nghệ QNSOFT',
    description:
      'Tìm hiểu Công ty TNHH Công nghệ QNSOFT (MST 4101597485) tại Quy Nhơn — hơn 300+ dự án website chuẩn SEO, Web App và giải pháp số cho doanh nghiệp.',
  })
)
useBreadcrumbSchema([
  { name: 'Trang chủ', path: '/' },
  { name: 'Giới thiệu', path: '/gioi-thieu' },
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
            <li aria-current="page" class="font-semibold text-ink">Giới thiệu</li>
          </ol>
        </nav>

        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep" v-html="toInlineHtml(aboutBadge)" />
            <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
              <span v-html="toInlineHtml(heroTitle)" />
              <span class="text-brand-deep"> <span v-html="toInlineHtml(heroHighlight)" /></span>
            </h1>
            <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]" v-html="toInlineHtml(heroSubtitle)" />

            <div class="mt-7 flex flex-wrap items-center gap-3">
              <button type="button" data-open-consult class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer">
                Đặt lịch tư vấn trực tiếp
              </button>
              <NuxtLink to="/ho-so-nang-luc" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
                Xem Hồ sơ năng lực Online &rarr;
              </NuxtLink>
              <NuxtLink to="/du-an" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
                Xem dự án đã thực hiện
              </NuxtLink>
            </div>
          </div>
          <div class="lg:col-span-5">
            <div class="qn-glass-card rounded-[1.5rem] border border-white/90 p-6">
              <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Thông tin pháp lý</p>
              <h2 class="mt-2 text-lg font-bold text-ink">{{ companyName }}</h2>
              <dl class="mt-4 space-y-3 border-t border-border pt-4 text-sm">
                <div class="flex justify-between gap-4">
                  <dt class="text-ink-muted">Mã số thuế</dt>
                  <dd class="tabular-nums font-semibold text-ink">{{ taxId }}</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-ink-muted">Trụ sở</dt>
                  <dd class="text-right font-medium text-ink">{{ address }}</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-ink-muted">Hotline / Zalo</dt>
                  <dd class="tabular-nums font-semibold text-brand-deep">
                    <a :href="`tel:${hotlineDigits}`" class="hover:underline">{{ hotline }}</a>
                  </dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-ink-muted">Email</dt>
                  <dd class="font-medium text-ink">
                    <a :href="`mailto:${email}`" class="hover:text-brand-deep hover:underline">{{ email }}</a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Verified Milestones & Core Values -->
    <section class="qn-bento-section py-16 sm:py-20" aria-labelledby="about-values-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div class="lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep" v-html="toInlineHtml(valuesEyebrow)" />
            <h2 id="about-values-heading" class="mt-2.5 text-[clamp(1.75rem,2.7vw,2.4rem)] font-bold leading-tight tracking-[-0.025em] text-ink" v-html="toInlineHtml(valuesTitle)" />
            <p class="mt-4 text-base leading-relaxed text-ink-muted" v-html="toInlineHtml(valuesDesc)" />
            <dl class="mt-8 grid grid-cols-2 gap-4">
              <div class="qn-glass-card rounded-2xl border border-border p-5">
                <dt class="text-xs text-ink-muted">Dự án đã bàn giao</dt>
                <dd class="mt-1.5 tabular-nums text-3xl font-extrabold text-ink">{{ statProjects }}</dd>
              </div>
              <div class="qn-glass-card rounded-2xl border border-border p-5">
                <dt class="text-xs text-ink-muted">Kênh hỗ trợ kỹ thuật</dt>
                <dd class="mt-1.5 tabular-nums text-3xl font-extrabold text-ink">{{ statSupport }}</dd>
              </div>
            </dl>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <article
              v-for="(val, idx) in coreValues"
              :key="idx"
              class="rounded-2xl p-6"
              :class="val.is_dark ? 'qn-bento-card-dark border border-white/10 text-white' : 'qn-bento-card-light border border-border'"
            >
              <span class="tabular-nums text-xs font-semibold" :class="val.is_dark ? 'text-brand' : 'text-brand-deep'" v-html="toInlineHtml(val.code)" />
              <h3 class="mt-2.5 text-lg font-bold" :class="val.is_dark ? 'text-white' : 'text-ink'" v-html="toInlineHtml(val.title)" />
              <p class="mt-2 text-sm leading-relaxed" :class="val.is_dark ? 'text-white/75' : 'text-ink-muted'" v-html="toInlineHtml(val.description)" />
            </article>
          </div>
        </div>

        <!-- Optional WordPress Editor Content -->
        <div v-if="wpExtraContent" class="mt-12 rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-10">
          <div class="wp-content" v-html="wpExtraContent" />
        </div>
      </div>
    </section>

    <!-- 5-Step Corporate Delivery Workflow -->
    <section class="qn-directory-bg border-y border-border py-16 sm:py-20" aria-labelledby="process-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Quy trình làm việc</p>
          <h2 id="process-heading" class="mt-2.5 text-[clamp(1.75rem,2.7vw,2.35rem)] font-bold tracking-[-0.025em] text-ink">
            5 bước triển khai rõ ràng, minh bạch tiến độ.
          </h2>
        </div>

        <ol class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <li
            v-for="(step, idx) in processSteps"
            :key="idx"
            class="qn-glass-card rounded-2xl border border-white/90 p-5"
          >
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft tabular-nums text-sm font-bold text-brand-deep">
              {{ step.step || `0${idx + 1}` }}
            </span>
            <h3 class="mt-4 text-base font-bold text-ink" v-html="toInlineHtml(step.title)" />
            <p class="mt-2 text-sm leading-relaxed text-ink-muted" v-html="toInlineHtml(step.description)" />
          </li>
        </ol>
      </div>
    </section>

    <!-- Verified Testimonials -->
    <section class="qn-reviews-bg py-16 sm:py-20" aria-labelledby="about-reviews-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Khách hàng nói về QNSOFT</p>
            <h2 id="about-reviews-heading" class="mt-2 text-[clamp(1.65rem,2.5vw,2.25rem)] font-bold tracking-[-0.025em] text-ink">
              Uy tín được khẳng định qua từng dự án thực tế.
            </h2>
          </div>
          <NuxtLink to="/chinh-sach/quy-trinh-trien-khai" class="text-sm font-semibold text-brand-deep hover:underline">
            Xem chi tiết quy trình bàn giao &rarr;
          </NuxtLink>
        </div>
        <div class="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <figure
            v-for="(rev, idx) in testimonials"
            :key="idx"
            class="qn-glass-card flex flex-col justify-between rounded-2xl border border-border p-6"
          >
            <blockquote class="text-sm leading-relaxed text-ink">
              <p>&ldquo;<span v-html="toInlineHtml(rev.quote)" />&rdquo;</p>
            </blockquote>
            <figcaption class="mt-5 border-t border-border pt-4 text-sm font-bold text-ink">
              {{ rev.author }}
              <span class="block text-xs font-normal text-ink-muted">{{ rev.company }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  </div>
</template>
