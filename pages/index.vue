<script setup lang="ts">
import { computed } from 'vue'
import { useWpApi } from '~/composables/useWpApi'
import { useYoastSeo } from '~/composables/useYoastSeo'
import HeroSection from '~/components/HeroSection.vue'
import ServicesSection from '~/components/ServicesSection.vue'
import ProjectsSection from '~/components/ProjectsSection.vue'
import BlogSection from '~/components/BlogSection.vue'

const api = useWpApi()

const [
  { data: services },
  { data: projects },
  { data: posts },
  { data: homeSingle },
] = await Promise.all([
  useAsyncData('home-services', () => api.getServices()),
  useAsyncData('home-projects', () => api.getProjects()),
  useAsyncData('home-posts', () => api.getPosts()),
  useAsyncData('home-single', () => api.getSingle('trang-chu', 'page')),
])

const scf = computed<Record<string, any>>(() => (homeSingle.value?.scf as any) || {})

useYoastSeo(
  () => homeSingle.value?.yoast_head_json,
  {
    title: 'QNSOFT | Thiết Kế Website Chuẩn SEO & Lập Trình Web App',
    description:
      'Công ty TNHH Công nghệ QNSOFT tại Quy Nhơn — Thiết kế website chuẩn SEO, lập trình Web App, quảng cáo online và Content Marketing. 300+ dự án bàn giao.',
    image: '/assets/projects/goldenlife.png',
    type: 'website',
  }
)

// SECTION 5: Company Credibility & Milestones (SCF Tab 3)
const journeyEyebrow = computed(() => scf.value.journey_eyebrow || 'Về Công ty TNHH Công nghệ QNSOFT')
const journeyTitle = computed(
  () => scf.value.journey_title || 'Đồng hành chuyển đổi số cùng doanh nghiệp Bình Định và cả nước.'
)
const journeyDesc = computed(
  () =>
    scf.value.journey_desc ||
    'Từ tư vấn kiến trúc giao diện, lập trình hệ thống quản trị đến chăm sóc vận hành sau bàn giao — QNSOFT đặt hiệu quả thực tế và trải nghiệm người dùng làm thước đo cốt lõi.'
)

const defaultJourneyStats = [
  { label: 'Dự án website & phần mềm đã bàn giao', value: '300', suffix: '+' },
  { label: 'Hỗ trợ kỹ thuật & chăm sóc vận hành', value: '24', suffix: '/7' },
  { label: 'Chuẩn SEO & tương thích đa thiết bị', value: '100', suffix: '%' },
  { label: 'Trụ sở triển khai & tư vấn trực tiếp', value: 'Quy Nhơn', suffix: '' },
]

const journeyStats = computed(() =>
  Array.isArray(scf.value.journey_stats) && scf.value.journey_stats.length > 0
    ? scf.value.journey_stats
    : defaultJourneyStats
)

// SECTION 6: Pricing Overview Strip (SCF Tab 4)
const pricingEyebrow = computed(() => scf.value.pricing_eyebrow || 'Tham khảo chi phí triển khai')
const pricingTitle = computed(
  () => scf.value.pricing_title || 'Bảng giá minh bạch theo quy mô doanh nghiệp'
)

const defaultPricingPackages = [
  { name: 'Gói Website Cơ Bản', price: 'Từ 6 triệu', is_featured: false },
  { name: 'Web Chuyên Nghiệp', price: 'Từ 9 triệu', is_featured: true },
  { name: 'Web & App Yêu Cầu', price: 'Báo giá riêng', is_featured: false },
]

const pricingPackages = computed(() =>
  Array.isArray(scf.value.pricing_packages) && scf.value.pricing_packages.length > 0
    ? scf.value.pricing_packages
    : defaultPricingPackages
)

// SECTION 8: FAQ Accordion (SCF Tab 5)
const faqEyebrow = computed(() => scf.value.faq_eyebrow || 'Giải đáp nhanh')
const faqTitle = computed(() => scf.value.faq_title || 'Câu hỏi thường gặp')

const defaultFaqs = [
  {
    question: 'QNSOFT thiết kế những loại website nào?',
    answer:
      'QNSOFT thiết kế website doanh nghiệp, website bán hàng, cổng thông tin giáo dục/tổ chức và lập trình Web App theo quy trình riêng của từng ngành nghề tại Bình Định và trên toàn quốc.',
  },
  {
    question: 'Chi phí thiết kế website tại QNSOFT là bao nhiêu?',
    answer:
      'Các gói website tiêu chuẩn bắt đầu từ 6 triệu đồng (Gói Cơ Bản) và 9 triệu đồng (Web Chuyên Nghiệp). Với website hoặc Web App yêu cầu tính năng đặc thù, QNSOFT khảo sát nhu cầu và gửi báo giá chi tiết từng hạng mục trước khi triển khai.',
  },
  {
    question: 'Website có được tối ưu SEO và hiển thị tốt trên điện thoại không?',
    answer:
      'Mọi website bàn giao đều chuẩn cấu trúc SEO on-page, tương thích đầy đủ trên điện thoại, máy tính bảng và máy tính bàn, đồng thời tối ưu tốc độ tải trang và bảo mật SSL.',
  },
  {
    question: 'Thời gian hoàn thiện một dự án website mất bao lâu?',
    answer:
      'Website doanh nghiệp tiêu chuẩn thường hoàn thành từ 7 đến 15 ngày làm việc kể từ khi thống nhất cấu trúc và nội dung. Các dự án Web App hoặc tính năng tùy biến sẽ có lộ trình bàn giao theo từng giai đoạn rõ ràng.',
  },
  {
    question: 'Sau khi bàn giao, QNSOFT có hỗ trợ bảo trì và hướng dẫn quản trị không?',
    answer:
      'Có. QNSOFT bàn giao tài liệu hướng dẫn quản trị trực quan giúp doanh nghiệp tự cập nhật bài viết dễ dàng, đồng thời duy trì kênh hỗ trợ kỹ thuật 24/7 qua Hotline và Zalo 0902 599 444.',
  },
  {
    question: 'Doanh nghiệp ngoài tỉnh Bình Định có thể hợp tác cùng QNSOFT không?',
    answer:
      'Hoàn toàn được. QNSOFT triển khai quy trình tư vấn, ký hợp đồng, duyệt giao diện và nghiệm thu trực tuyến linh hoạt cho khách hàng trên toàn quốc, bên cạnh làm việc trực tiếp tại văn phòng TP. Quy Nhơn.',
  },
]

const allFaqs = computed(() =>
  Array.isArray(scf.value.faq_items) && scf.value.faq_items.length > 0
    ? scf.value.faq_items.filter((f: any) => f.question && f.answer)
    : defaultFaqs
)

const leftFaqs = computed(() => allFaqs.value.slice(0, Math.ceil(allFaqs.value.length / 2)))
const rightFaqs = computed(() => allFaqs.value.slice(Math.ceil(allFaqs.value.length / 2)))

useFaqSchema(() => allFaqs.value)
</script>

<template>
  <div>
    <!-- SECTION 1: EDITORIAL HERO + INTERACTIVE DEVICE SHOWCASE -->
    <HeroSection :fields="homeSingle?.scf" />

    <!-- SECTION 2 & 3: ASYMMETRIC ECOSYSTEM BENTO GRID + SERVICE DIRECTORY -->
    <ServicesSection :services="services || []" :fields="homeSingle?.scf" />

    <!-- SECTION 4: REAL QNSOFT PORTFOLIO HUB WITH ACCESSIBLE TABS -->
    <ProjectsSection :projects="projects || []" />

    <!-- SECTION 5: COMPANY CREDIBILITY & VERIFIED MILESTONES -->
    <section class="qn-journey-bg border-y border-border py-12 sm:py-20" aria-labelledby="journey-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep" v-html="toInlineHtml(journeyEyebrow)" />
            <h2 id="journey-heading" class="mt-2 text-[1.5rem] sm:text-[clamp(1.75rem,2.7vw,2.35rem)] font-bold leading-snug tracking-[-0.025em] text-ink" v-html="toInlineHtml(journeyTitle)" />
            <p class="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-ink-muted" v-html="toInlineHtml(journeyDesc)" />
            <div class="mt-5 sm:mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
              <NuxtLink to="/ho-so-nang-luc" class="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep hover:underline">
                <span>Xem Hồ sơ năng lực Online</span>
                <span aria-hidden="true">&rarr;</span>
              </NuxtLink>
              <NuxtLink to="/gioi-thieu" class="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-brand-deep hover:underline">
                <span>Giới thiệu công ty</span>
              </NuxtLink>
            </div>
          </div>

          <dl class="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
            <div
              v-for="(stat, idx) in journeyStats"
              :key="idx"
              class="qn-glass-card rounded-2xl border border-white/90 p-4 sm:p-6"
            >
              <dt class="text-xs sm:text-sm text-ink-muted leading-snug" v-html="toInlineHtml(stat.label)" />
              <dd
                class="mt-1.5 sm:mt-2 font-extrabold tracking-tight text-ink"
                :class="stat.suffix ? 'tabular-nums text-2xl sm:text-4xl' : 'text-xl sm:text-3xl'"
              >
                {{ stat.value }}<span v-if="stat.suffix" class="text-brand-deep">{{ stat.suffix }}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- SECTION 6: PRICING POINTER STRIP -->
    <section class="qn-reviews-bg py-10 sm:py-16" aria-labelledby="pricing-overview-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="qn-pricing-bar rounded-[1.5rem] border border-brand-deep/15 p-5 sm:p-8">
          <div class="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-center">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep" v-html="toInlineHtml(pricingEyebrow)" />
              <h2 id="pricing-overview-heading" class="mt-1.5 text-lg font-bold text-ink sm:text-2xl" v-html="toInlineHtml(pricingTitle)" />
            </div>
            <div class="grid shrink-0 grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
              <div
                v-for="(pkg, idx) in pricingPackages"
                :key="idx"
                class="rounded-xl px-2.5 py-2.5 sm:px-4 sm:py-3 text-center sm:text-left backdrop-blur-sm"
                :class="pkg.is_featured
                  ? 'border border-brand-deep/40 bg-white/95'
                  : 'border border-white/90 bg-white/85'"
              >
                <p
                  class="text-[11px] sm:text-xs truncate sm:whitespace-nowrap"
                  :class="pkg.is_featured ? 'text-brand-deep font-medium' : 'text-ink-muted'"
                  v-html="toInlineHtml(pkg.name)"
                />
                <p class="mt-0.5 tabular-nums text-xs sm:text-base font-bold text-ink whitespace-nowrap">
                  {{ pkg.price }}
                </p>
              </div>
            </div>
            <NuxtLink
              to="/bang-gia"
              class="inline-flex min-h-11 w-full lg:w-auto shrink-0 items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Xem bảng giá chi tiết &rarr;
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 7: CORPORATE BLOG / KNOWLEDGE HUB -->
    <BlogSection :posts="posts || []" />

    <!-- SECTION 8: 2-COLUMN FAQ ACCORDION -->
    <section class="border-t border-border py-12 sm:py-20" aria-labelledby="faq-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-6 sm:mb-8 flex flex-col justify-between gap-3 sm:gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep" v-html="toInlineHtml(faqEyebrow)" />
            <h2 id="faq-heading" class="mt-2 text-[1.5rem] sm:text-[clamp(1.65rem,2.4vw,2.25rem)] font-bold tracking-[-0.025em] text-ink" v-html="toInlineHtml(faqTitle)" />
          </div>
          <NuxtLink to="/lien-he" class="text-xs sm:text-sm font-semibold text-brand-deep hover:underline">
            Cần tư vấn chuyên sâu? Liên hệ ngay &rarr;
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 gap-2.5 sm:gap-3.5 lg:grid-cols-2 lg:items-start">
          <div class="grid gap-2.5 sm:gap-3.5">
            <details
              v-for="(item, i) in leftFaqs"
              :key="i"
              class="faq-item"
              name="qnsoft-faq"
              :open="i === 0"
            >
              <summary>
                <span v-html="toInlineHtml(item.question)" />
                <span class="faq-plus" aria-hidden="true">+</span>
              </summary>
              <div class="faq-answer" v-html="toInlineHtml(item.answer)" />
            </details>
          </div>

          <div class="grid gap-3.5">
            <details
              v-for="(item, i) in rightFaqs"
              :key="i"
              class="faq-item"
              name="qnsoft-faq"
            >
              <summary>
                <span v-html="toInlineHtml(item.question)" />
                <span class="faq-plus" aria-hidden="true">+</span>
              </summary>
              <div class="faq-answer" v-html="toInlineHtml(item.answer)" />
            </details>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
