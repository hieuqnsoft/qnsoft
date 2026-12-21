<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWpApi } from '~/composables/useWpApi'
import { useYoastSeo } from '~/composables/useYoastSeo'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const api = useWpApi()
const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

const { data: page } = await useAsyncData('page-bang-gia', () =>
  api.getSingle('bang-gia', 'page')
)

const scf = computed<Record<string, any>>(() => (page.value?.scf as any) || {})

const pricingBadge = computed(() => scf.value.pricing_badge || 'Chi phí triển khai minh bạch')
const pricingTitle = computed(
  () => scf.value.pricing_hero_title || 'Chọn gói website phù hợp quy mô doanh nghiệp.'
)
const pricingSubtitle = computed(
  () =>
    scf.value.pricing_hero_subtitle ||
    toPlainText(page.value?.excerpt) ||
    'Báo giá rõ ràng theo từng hạng mục, không phát sinh chi phí ẩn. Mọi gói đều bảo đảm chuẩn SEO on-page, hiển thị tốt trên mọi thiết bị và hỗ trợ kỹ thuật 24/7.'
)

const defaultPlans = [
  {
    name: 'Gói Website Cơ Bản',
    badge: 'Khởi đầu tinh gọn',
    price: '6 triệu',
    unit: '/ trọn gói',
    description: 'Phù hợp với công ty nhỏ, cửa hàng và startup mới thành lập.',
    is_featured: false,
    cta: 'Đăng ký Gói Cơ Bản',
    service: 'thiet-ke-website',
    features: [
      'Giao diện hiện đại tùy chỉnh màu sắc theo thương hiệu',
      'Tương thích chuẩn trên điện thoại, máy tính bảng & PC',
      'Tối ưu cấu trúc SEO on-page cơ bản & tốc độ tải',
      'Trang quản trị tiếng Việt dễ cập nhật tin tức, sản phẩm',
      'Tích hợp nút gọi nhanh, Zalo, Messenger & bản đồ',
      'Bảo hành kỹ thuật và hỗ trợ 24/7 qua Hotline/Zalo',
    ],
  },
  {
    name: 'Web Chuyên Nghiệp',
    badge: 'Phổ biến',
    price: '9 triệu',
    unit: '/ trọn gói',
    description: 'Phù hợp với doanh nghiệp quy mô vừa, cần tối ưu thương hiệu và SEO.',
    is_featured: true,
    cta: 'Chọn Gói Chuyên Nghiệp',
    service: 'thiet-ke-website',
    features: [
      'Thiết kế bố cục riêng theo nhận diện & hành trình khách hàng',
      'Tối ưu chuyên sâu SEO kỹ thuật, Schema & Core Web Vitals',
      'Hỗ trợ giỏ hàng / đặt lịch / gửi yêu cầu báo giá tự động',
      'Tích hợp Google Analytics 4, Search Console & pixel Ads',
      'Cấu hình bảo mật SSL, chống spam form & sao lưu tự động',
      'Hướng dẫn quản trị 1-1 và hỗ trợ vận hành 24/7',
    ],
  },
  {
    name: 'Website & Web App Yêu Cầu',
    badge: 'Giải pháp riêng biệt',
    price: 'Liên hệ',
    unit: '/ theo hạng mục',
    description: 'Phù hợp doanh nghiệp có quy trình đặc thù, đa ngôn ngữ hoặc hệ thống quản trị.',
    is_featured: false,
    cta: 'Nhận báo giá theo yêu cầu',
    service: 'lap-trinh-web-app',
    features: [
      'Khảo sát nghiệp vụ & thiết kế UI/UX độc quyền từ đầu',
      'Lập trình phân hệ CRM, quản lý đơn hàng, kho & nhân sự',
      'Tích hợp API thanh toán, vận chuyển, ERP hoặc đa ngôn ngữ',
      'Hạ tầng máy chủ riêng tối ưu cho lượng truy cập lớn',
      'Bàn giao đầy đủ tài liệu kỹ thuật & phân quyền hệ thống',
      'Cam kết SLA bảo trì & nâng cấp dài hạn theo lộ trình',
    ],
  },
]

const plans = computed(() => {
  if (Array.isArray(scf.value.pricing_plans) && scf.value.pricing_plans.length > 0) {
    return scf.value.pricing_plans.map((p: any, idx: number) => ({
      name: p.name || defaultPlans[idx]?.name || 'Gói dịch vụ',
      badge: p.badge || defaultPlans[idx]?.badge || '',
      price: p.price || defaultPlans[idx]?.price || 'Liên hệ',
      unit: p.price && /liên hệ/i.test(p.price) ? '/ theo hạng mục' : '/ trọn gói',
      description: p.description || defaultPlans[idx]?.description || '',
      is_featured: Boolean(p.is_featured),
      cta: p.is_featured ? 'Chọn Gói Chuyên Nghiệp' : `Đăng ký ${p.name || 'gói này'}`,
      service: idx === 2 ? 'lap-trinh-web-app' : 'thiet-ke-website',
      features:
        typeof p.features === 'string' && p.features.trim()
          ? p.features.split(/\r?\n/).map((s: string) => s.trim()).filter(Boolean)
          : defaultPlans[idx]?.features || [],
    }))
  }
  return defaultPlans
})

const wpExtraContent = computed(() => {
  const html = optimizeWpHtml(extractRawHtml(page.value?.content))
  return toPlainText(html).length > 0 ? html : ''
})

useYoastSeo(
  () => page.value?.yoast_head_json,
  () => ({
    title: 'Bảng giá Thiết kế Website & Web App Trọn Gói | QNSOFT',
    description:
      'Bảng giá thiết kế website minh bạch tại QNSOFT: Gói Cơ Bản 6 triệu, Web Chuyên Nghiệp 9 triệu và Web App theo yêu cầu. Bảo hành 24/7, xuất VAT.',
  })
)
useBreadcrumbSchema([
  { name: 'Trang chủ', path: '/' },
  { name: 'Bảng giá', path: '/bang-gia' },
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
            <li aria-current="page" class="font-semibold text-ink">Bảng giá dịch vụ</li>
          </ol>
        </nav>

        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep" v-html="toInlineHtml(pricingBadge)" />
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink" v-html="toInlineHtml(pricingTitle)" />
          <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]" v-html="toInlineHtml(pricingSubtitle)" />
        </div>
      </div>
    </section>

    <!-- Dynamic Pricing Packages -->
    <section class="qn-bento-section py-14 sm:py-20" aria-labelledby="pricing-tiers-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <h2 id="pricing-tiers-heading" class="sr-only">Các gói thiết kế website QNSOFT</h2>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch qn-mobile-snap">
          <article
            v-for="(plan, idx) in plans"
            :key="idx"
            class="flex flex-col justify-between rounded-[1.5rem] p-7"
            :class="plan.is_featured
              ? 'qn-bento-card-dark relative border border-brand/40 text-white'
              : 'qn-bento-card-light border border-border'"
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <p
                  class="text-xs font-semibold uppercase tracking-wider"
                  :class="plan.is_featured ? 'text-brand' : 'text-ink-muted'"
                >
                  {{ plan.is_featured ? 'Được lựa chọn nhiều nhất' : (plan.badge || 'Gói tiêu chuẩn') }}
                </p>
                <span
                  v-if="plan.is_featured && plan.badge"
                  class="rounded-full bg-brand/20 px-2.5 py-0.5 text-[11px] font-semibold text-brand"
                >
                  {{ plan.badge }}
                </span>
              </div>
              <h3 class="mt-2 text-xl font-bold" :class="plan.is_featured ? 'text-white' : 'text-ink'" v-html="toInlineHtml(plan.name)" />
              <p class="mt-1.5 text-sm" :class="plan.is_featured ? 'text-white/75' : 'text-ink-muted'" v-html="toInlineHtml(plan.description)" />
              <p class="mt-6 flex items-baseline gap-1.5">
                <span class="tabular-nums text-4xl font-extrabold tracking-tight" :class="plan.is_featured ? 'text-white' : 'text-ink'">{{ plan.price }}</span>
                <span class="text-sm" :class="plan.is_featured ? 'text-white/70' : 'text-ink-muted'">{{ plan.unit }}</span>
              </p>
              <ul
                class="mt-6 space-y-3 border-t pt-6 text-sm"
                :class="plan.is_featured ? 'border-white/15 text-white/90' : 'border-border text-ink'"
              >
                <li v-for="(feat, fIdx) in plan.features" :key="fIdx" v-html="toInlineHtml(feat)" />
              </ul>
            </div>
            <div class="mt-8">
              <button
                type="button"
                data-open-consult
                :data-consult-service="plan.service"
                class="flex min-h-12 w-full items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors cursor-pointer"
                :class="plan.is_featured
                  ? 'bg-brand font-bold text-ink hover:bg-white'
                  : idx === 2
                    ? 'bg-ink text-white hover:bg-brand-deep'
                    : 'border border-ink bg-canvas text-ink hover:bg-ink hover:text-white'"
              >
                {{ plan.cta }}
              </button>
            </div>
          </article>
        </div>

        <!-- Optional WordPress Editor Content -->
        <div v-if="wpExtraContent" class="mt-12 rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-10">
          <div class="wp-content" v-html="wpExtraContent" />
        </div>
      </div>
    </section>

    <!-- Accessible Responsive Comparison Table -->
    <section class="qn-directory-bg border-y border-border py-16 sm:py-20" aria-labelledby="pricing-table-caption">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-8 max-w-2xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">So sánh chi tiết</p>
          <h2 id="pricing-table-caption" class="mt-2 text-[clamp(1.65rem,2.5vw,2.25rem)] font-bold tracking-[-0.025em] text-ink">
            Đối chiếu hạng mục giữa các gói thiết kế website.
          </h2>
        </div>

        <div tabindex="0" role="region" aria-labelledby="pricing-table-caption" class="table-wrapper">
          <table class="qn-compare-table" style="--col-2:'Gói Cơ Bản (6tr)'; --col-3:'Web Chuyên Nghiệp (9tr)'; --col-4:'Theo Yêu Cầu';">
            <caption class="sr-only">Bảng so sánh hạng mục chi tiết giữa 3 gói thiết kế website tại QNSOFT</caption>
            <thead>
              <tr>
                <th scope="col">Hạng mục kỹ thuật</th>
                <th scope="col">Gói Cơ Bản <span class="block text-xs font-normal text-ink-muted">6 triệu</span></th>
                <th scope="col" class="text-brand-deep">Web Chuyên Nghiệp <span class="block text-xs font-normal text-brand-deep/80">9 triệu</span></th>
                <th scope="col">Web &amp; App Yêu Cầu <span class="block text-xs font-normal text-ink-muted">Báo giá riêng</span></th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Thiết kế giao diện UI/UX</th><td>Tùy chỉnh từ cấu trúc chuẩn</td><td class="font-semibold text-ink">Thiết kế riêng theo nhận diện</td><td>Thiết kế độc quyền + Prototype</td></tr>
              <tr><th scope="row">Tương thích Responsive</th><td>Mobile, Tablet &amp; Desktop</td><td class="font-semibold text-ink">Tối ưu UX riêng cho Mobile</td><td>Đa thiết bị &amp; PWA nếu cần</td></tr>
              <tr><th scope="row">Tối ưu SEO On-page</th><td>Chuẩn thẻ Meta, Sitemap</td><td class="font-semibold text-ink">SEO chuyên sâu + Schema JSON-LD</td><td>Kiến trúc SEO đa ngôn ngữ</td></tr>
              <tr><th scope="row">Tốc độ &amp; Bảo mật SSL</th><td>SSL miễn phí + tối ưu ảnh</td><td class="font-semibold text-ink">Tối ưu Core Web Vitals + SSL</td><td>Hạ tầng riêng + WAF / CDN</td></tr>
              <tr><th scope="row">Quản trị nội dung</th><td>Trang quản trị tiếng Việt</td><td class="font-semibold text-ink">Quản trị linh hoạt + phân quyền</td><td>Dashboard nghiệp vụ chuyên biệt</td></tr>
              <tr><th scope="row">Tích hợp kênh bán &amp; đo lường</th><td>Zalo, Hotline, Messenger</td><td class="font-semibold text-ink">GA4, Search Console, Pixel Ads</td><td>API thanh toán, vận chuyển, CRM</td></tr>
              <tr><th scope="row">Thời gian bàn giao dự kiến</th><td class="tabular-nums">7 – 10 ngày làm việc</td><td class="tabular-nums font-semibold text-ink">10 – 15 ngày làm việc</td><td>Theo lộ trình từng giai đoạn</td></tr>
              <tr><th scope="row">Bảo hành &amp; Hỗ trợ kỹ thuật</th><td>Hỗ trợ 24/7, bảo hành 12 tháng</td><td class="font-semibold text-ink">Bảo trì định kỳ + hỗ trợ 24/7</td><td>Cam kết SLA dài hạn</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Pricing FAQ -->
    <section class="qn-editorial-bg py-16 sm:py-20" aria-labelledby="pricing-faq-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Câu hỏi về chi phí</p>
            <h2 id="pricing-faq-heading" class="mt-2 text-[clamp(1.65rem,2.4vw,2.15rem)] font-bold text-ink">Giải đáp về báo giá &amp; thanh toán</h2>
          </div>
          <NuxtLink to="/thanh-toan" class="text-sm font-semibold text-brand-deep hover:underline">Xem thông tin chuyển khoản Vietcombank &rarr;</NuxtLink>
        </div>
        <div class="grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:items-start">
          <details class="faq-item" name="pricing-faq" open>
            <summary><span>Giá gói thiết kế đã bao gồm tên miền và hosting chưa?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">QNSOFT tách bạch rõ chi phí thiết kế website và chi phí hạ tầng (tên miền, hosting) để doanh nghiệp chủ động sở hữu tài khoản đứng tên mình. Chúng tôi hỗ trợ tư vấn và cấu hình trọn gói từ A–Z.</div>
          </details>
          <details class="faq-item" name="pricing-faq">
            <summary><span>QNSOFT có xuất hóa đơn VAT và ký hợp đồng công ty không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Có. Công ty TNHH Công nghệ QNSOFT (MST: 4101597485) ký hợp đồng kinh tế đầy đủ, nghiệm thu theo từng đợt và xuất hóa đơn VAT hợp lệ theo quy định.</div>
          </details>
          <details class="faq-item" name="pricing-faq">
            <summary><span>Tiến độ thanh toán được chia làm mấy đợt?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Thông thường thanh toán chia làm 2 đợt (50% khi ký hợp đồng triển khai và 50% khi hoàn thiện, kiểm thử và bàn giao chính thức). Với dự án Web App lớn có thể chia 3 đợt theo mốc bàn giao.</div>
          </details>
          <details class="faq-item" name="pricing-faq">
            <summary><span>Sau này muốn nâng cấp thêm tính năng có được không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Hoàn toàn được. Kiến trúc mã nguồn QNSOFT thiết kế theo mô-đun giúp bạn dễ dàng bổ sung ngôn ngữ mới, thanh toán trực tuyến hoặc kết nối phần mềm quản lý bất cứ lúc nào.</div>
          </details>
        </div>
      </div>
    </section>
  </div>
</template>
