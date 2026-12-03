<script setup lang="ts">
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

const leftFaqs = [
  {
    q: 'QNSOFT thiết kế những loại website nào?',
    a: 'QNSOFT thiết kế website doanh nghiệp, website bán hàng, cổng thông tin giáo dục/tổ chức và lập trình Web App theo quy trình riêng của từng ngành nghề tại Bình Định và trên toàn quốc.',
    open: true,
  },
  {
    q: 'Chi phí thiết kế website tại QNSOFT là bao nhiêu?',
    a: 'Các gói website tiêu chuẩn bắt đầu từ 6 triệu đồng (Gói Cơ Bản) và 9 triệu đồng (Web Chuyên Nghiệp). Với website hoặc Web App yêu cầu tính năng đặc thù, QNSOFT khảo sát nhu cầu và gửi báo giá chi tiết từng hạng mục trước khi triển khai.',
  },
  {
    q: 'Website có được tối ưu SEO và hiển thị tốt trên điện thoại không?',
    a: 'Mọi website bàn giao đều chuẩn cấu trúc SEO on-page, tương thích đầy đủ trên điện thoại, máy tính bảng và máy tính bàn, đồng thời tối ưu tốc độ tải trang và bảo mật SSL.',
  },
]

const rightFaqs = [
  {
    q: 'Thời gian hoàn thiện một dự án website mất bao lâu?',
    a: 'Website doanh nghiệp tiêu chuẩn thường hoàn thành từ 7 đến 15 ngày làm việc kể từ khi thống nhất cấu trúc và nội dung. Các dự án Web App hoặc tính năng tùy biến sẽ có lộ trình bàn giao theo từng giai đoạn rõ ràng.',
  },
  {
    q: 'Sau khi bàn giao, QNSOFT có hỗ trợ bảo trì và hướng dẫn quản trị không?',
    a: 'Có. QNSOFT bàn giao tài liệu hướng dẫn quản trị trực quan giúp doanh nghiệp tự cập nhật bài viết dễ dàng, đồng thời duy trì kênh hỗ trợ kỹ thuật 24/7 qua Hotline và Zalo 0902 599 444.',
  },
  {
    q: 'Doanh nghiệp ngoài tỉnh Bình Định có thể hợp tác cùng QNSOFT không?',
    a: 'Hoàn toàn được. QNSOFT triển khai quy trình tư vấn, ký hợp đồng, duyệt giao diện và nghiệm thu trực tuyến linh hoạt cho khách hàng trên toàn quốc, bên cạnh làm việc trực tiếp tại văn phòng TP. Quy Nhơn.',
  },
]

useFaqSchema([...leftFaqs, ...rightFaqs].map((f) => ({ question: f.q, answer: f.a })))
</script>

<template>
  <div>
    <!-- SECTION 1: EDITORIAL HERO + INTERACTIVE DEVICE SHOWCASE -->
    <HeroSection :fields="homeSingle?.scf" />

    <!-- SECTION 2 & 3: ASYMMETRIC ECOSYSTEM BENTO GRID + SERVICE DIRECTORY -->
    <ServicesSection :services="services || []" />

    <!-- SECTION 4: REAL QNSOFT PORTFOLIO HUB WITH ACCESSIBLE TABS -->
    <ProjectsSection :projects="projects || []" />

    <!-- SECTION 5: COMPANY CREDIBILITY & VERIFIED MILESTONES -->
    <section class="qn-journey-bg border-y border-border py-16 sm:py-20" aria-labelledby="journey-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Về Công ty TNHH Công nghệ QNSOFT</p>
            <h2 id="journey-heading" class="mt-2.5 text-[clamp(1.75rem,2.7vw,2.35rem)] font-bold leading-snug tracking-[-0.025em] text-ink">
              Đồng hành chuyển đổi số cùng doanh nghiệp Bình Định và cả nước.
            </h2>
            <p class="mt-4 text-base leading-relaxed text-ink-muted">
              Từ tư vấn kiến trúc giao diện, lập trình hệ thống quản trị đến chăm sóc vận hành sau bàn giao — QNSOFT đặt hiệu quả thực tế và trải nghiệm người dùng làm thước đo cốt lõi.
            </p>
            <div class="mt-6 flex flex-wrap items-center gap-5">
              <NuxtLink to="/ho-so-nang-luc" class="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep hover:underline">
                <span>Xem Hồ sơ năng lực Online</span>
                <span aria-hidden="true">&rarr;</span>
              </NuxtLink>
              <NuxtLink to="/gioi-thieu" class="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-brand-deep hover:underline">
                <span>Giới thiệu công ty</span>
              </NuxtLink>
            </div>
          </div>

          <dl class="grid grid-cols-2 gap-4 lg:col-span-7">
            <div class="qn-glass-card rounded-2xl border border-white/90 p-6">
              <dt class="text-sm text-ink-muted">Dự án website &amp; phần mềm đã bàn giao</dt>
              <dd class="mt-2 tabular-nums text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                300<span class="text-brand-deep">+</span>
              </dd>
            </div>
            <div class="qn-glass-card rounded-2xl border border-white/90 p-6">
              <dt class="text-sm text-ink-muted">Hỗ trợ kỹ thuật &amp; chăm sóc vận hành</dt>
              <dd class="mt-2 tabular-nums text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                24<span class="text-brand-deep">/7</span>
              </dd>
            </div>
            <div class="qn-glass-card rounded-2xl border border-white/90 p-6">
              <dt class="text-sm text-ink-muted">Chuẩn SEO &amp; tương thích đa thiết bị</dt>
              <dd class="mt-2 tabular-nums text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                100<span class="text-brand-deep">%</span>
              </dd>
            </div>
            <div class="qn-glass-card rounded-2xl border border-white/90 p-6">
              <dt class="text-sm text-ink-muted">Trụ sở triển khai &amp; tư vấn trực tiếp</dt>
              <dd class="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Quy Nhơn</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- SECTION 6: PRICING POINTER STRIP -->
    <section class="qn-reviews-bg py-12 sm:py-16" aria-labelledby="pricing-overview-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="qn-pricing-bar rounded-[1.5rem] border border-brand-deep/15 p-6 sm:p-8">
          <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Tham khảo chi phí triển khai</p>
              <h2 id="pricing-overview-heading" class="mt-1.5 text-xl font-bold text-ink sm:text-2xl">
                Bảng giá minh bạch theo quy mô doanh nghiệp
              </h2>
            </div>
            <div class="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-3 lg:gap-4">
              <div class="rounded-xl border border-white/90 bg-white/85 px-4 py-3 backdrop-blur-sm">
                <p class="text-xs text-ink-muted whitespace-nowrap">Gói Website Cơ Bản</p>
                <p class="mt-0.5 tabular-nums text-base font-bold text-ink whitespace-nowrap">Từ 6 triệu</p>
              </div>
              <div class="rounded-xl border border-brand-deep/40 bg-white/95 px-4 py-3 backdrop-blur-sm">
                <p class="text-xs text-brand-deep font-medium whitespace-nowrap">Web Chuyên Nghiệp</p>
                <p class="mt-0.5 tabular-nums text-base font-bold text-ink whitespace-nowrap">Từ 9 triệu</p>
              </div>
              <div class="rounded-xl border border-white/90 bg-white/85 px-4 py-3 backdrop-blur-sm">
                <p class="text-xs text-ink-muted whitespace-nowrap">Web &amp; App Yêu Cầu</p>
                <p class="mt-0.5 tabular-nums text-base font-bold text-ink whitespace-nowrap">Báo giá riêng</p>
              </div>
            </div>
            <NuxtLink
              to="/bang-gia"
              class="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-deep"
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
    <section class="border-t border-border py-16 sm:py-20" aria-labelledby="faq-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Giải đáp nhanh</p>
            <h2 id="faq-heading" class="mt-2 text-[clamp(1.65rem,2.4vw,2.25rem)] font-bold tracking-[-0.025em] text-ink">
              Câu hỏi thường gặp
            </h2>
          </div>
          <NuxtLink to="/lien-he" class="text-sm font-semibold text-brand-deep hover:underline">
            Cần tư vấn chuyên sâu? Liên hệ ngay &rarr;
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:items-start">
          <div class="grid gap-3.5">
            <details
              v-for="(item, i) in leftFaqs"
              :key="i"
              class="faq-item"
              name="qnsoft-faq"
              :open="item.open"
            >
              <summary>
                <span>{{ item.q }}</span>
                <span class="faq-plus" aria-hidden="true">+</span>
              </summary>
              <div class="faq-answer">{{ item.a }}</div>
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
                <span>{{ item.q }}</span>
                <span class="faq-plus" aria-hidden="true">+</span>
              </summary>
              <div class="faq-answer">{{ item.a }}</div>
            </details>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
