<script setup lang="ts">
import { computed } from 'vue'
import type { ServiceItem } from '~/types/api'

const props = defineProps<{
  services?: ServiceItem[]
  fields?: Record<string, any> | null
}>()

const ecosystemEyebrow = computed(() => props.fields?.ecosystem_eyebrow || 'Hệ sinh thái công nghệ')
const ecosystemTitle = computed(
  () => props.fields?.ecosystem_title || 'Kiến tạo hệ sinh thái số toàn diện cho doanh nghiệp.'
)
const directoryEyebrow = computed(() => props.fields?.directory_eyebrow || 'Danh mục chuyên trang')
const directoryTitle = computed(() => props.fields?.directory_title || 'Tìm hiểu dịch vụ tại QNSOFT.')
const directorySubtitle = computed(
  () =>
    props.fields?.directory_subtitle ||
    'Lựa chọn đúng giải pháp phù hợp với mục tiêu phát triển và giai đoạn chuyển đổi số của doanh nghiệp bạn.'
)

const directoryItems = [
  {
    to: '/thiet-ke-website',
    title: 'Thiết kế Website',
    desc: 'Website doanh nghiệp & bán hàng chuẩn SEO',
  },
  {
    to: '/lap-trinh-web-app',
    title: 'Lập trình Web App',
    desc: 'Phần mềm quản lý & CRM theo yêu cầu',
  },
  {
    to: '/quang-cao-online',
    title: 'Quảng cáo Online',
    desc: 'Google Ads, Facebook Ads & TikTok Ads',
  },
  {
    to: '/content-marketing',
    title: 'Content Marketing & SEO',
    desc: 'Viết bài chuẩn SEO, nâng thứ hạng từ khóa',
  },
  {
    to: '/cham-soc-website',
    title: 'Chăm sóc Website',
    desc: 'Vận hành, cập nhật & bảo mật định kỳ',
  },
  {
    to: '/hosting-ten-mien',
    title: 'Hosting & Tên miền',
    desc: 'Đăng ký tên miền, lưu trữ tối ưu tốc độ',
  },
]
</script>

<template>
  <div>
    <!-- SECTION 2: ASYMMETRIC ECOSYSTEM BENTO GRID -->
    <section id="services" class="qn-bento-section py-12 sm:py-20 lg:py-24" aria-labelledby="ecosystem-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-6 sm:mb-10 flex flex-col justify-between gap-3 sm:gap-4 md:flex-row md:items-end lg:mb-12">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep" v-html="toInlineHtml(ecosystemEyebrow)" />
            <h2 id="ecosystem-heading" class="mt-2 text-[1.5rem] sm:text-[clamp(1.75rem,2.7vw,2.5rem)] font-bold leading-tight tracking-[-0.025em] text-ink" v-html="toInlineHtml(ecosystemTitle)" />
          </div>
          <div class="flex items-center justify-between md:justify-end gap-3">
            <span class="text-[11px] font-medium text-ink-muted md:hidden">Vuốt ngang xem 6 dịch vụ &rarr;</span>
            <NuxtLink to="/dich-vu" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-deep hover:underline">
              <span>Khám phá tất cả</span>
              <span aria-hidden="true">&rarr;</span>
            </NuxtLink>
          </div>
        </div>

        <!-- 6-cell Asymmetric Bento Grid (Horizontal Scroll-Snap Deck on Mobile) -->
        <div class="ecosystem-bento qn-mobile-snap">
          <!-- Cell 1: Thiết kế Website -->
          <article class="bento-web qn-bento-card-light group relative flex flex-col justify-between rounded-[1.5rem] border border-border/90 p-6 transition-all hover:border-brand-deep/40 hover:shadow-md sm:p-7">
            <div>
              <div class="flex items-center justify-between">
                <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-canvas text-brand-deep border border-border">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 20h8M12 18v2" /></svg>
                </span>
                <span class="tabular-nums text-xs font-semibold text-ink-muted">01</span>
              </div>
              <h3 class="mt-5 text-xl font-bold tracking-tight text-ink">Thiết kế Website</h3>
              <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Website doanh nghiệp, thương mại điện tử và trang giới thiệu thương hiệu chuẩn SEO, tốc độ tải nhanh và quản trị trực quan.
              </p>
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-border/80 pt-4">
              <span class="text-xs font-medium text-ink-muted">Responsive · SEO · SSL</span>
              <NuxtLink to="/thiet-ke-website" class="text-sm font-semibold text-brand-deep after:absolute after:inset-0 group-hover:underline">
                Tìm hiểu &rarr;
              </NuxtLink>
            </div>
          </article>

          <!-- Cell 2: Quảng cáo Online -->
          <article class="bento-ads qn-bento-card-light group relative flex flex-col justify-between rounded-[1.5rem] border border-border/90 p-6 transition-all hover:border-brand-deep/40 hover:shadow-md sm:p-7">
            <div>
              <div class="flex items-center justify-between">
                <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-canvas text-ink border border-border">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 17l6-6 4 4 7-7" /><path d="M14 8h6v6" /></svg>
                </span>
                <span class="tabular-nums text-xs font-semibold text-ink-muted">02</span>
              </div>
              <h3 class="mt-5 text-xl font-bold tracking-tight text-ink">Quảng cáo Online</h3>
              <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Triển khai chiến dịch Google Ads, Facebook và TikTok Ads nhắm đúng khách hàng mục tiêu, đo lường chuyển đổi minh bạch.
              </p>
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-border/80 pt-4">
              <span class="text-xs font-medium text-ink-muted">Google · Meta · TikTok</span>
              <NuxtLink to="/quang-cao-online" class="text-sm font-semibold text-brand-deep after:absolute after:inset-0 group-hover:underline">
                Tìm hiểu &rarr;
              </NuxtLink>
            </div>
          </article>

          <!-- Cell 3 (Tall 2-row): Lập trình Web App & Quản trị Doanh nghiệp -->
          <article class="bento-webapp qn-bento-card-dark group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/10 p-6 text-white sm:p-7">
            <div>
              <div class="flex items-center justify-between">
                <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-brand">
                  WEB APP &amp; CRM
                </span>
                <span class="tabular-nums text-xs font-semibold text-white/50">03</span>
              </div>
              <h3 class="mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
                Lập trình Web App &amp; phần mềm quản lý
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-white/75">
                Phát triển ứng dụng trên nền tảng web theo quy trình riêng của doanh nghiệp, tối ưu vận hành và giảm chi phí quản lý.
              </p>

              <!-- Crisp structured UI surface preview -->
              <div class="mt-6 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md">
                <div class="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <p class="text-[11px] font-semibold uppercase tracking-wider text-white/60">QNSOFT WORKSPACE</p>
                    <p class="text-sm font-semibold text-white">Quản trị vận hành tập trung</p>
                  </div>
                  <span class="rounded-md bg-brand/20 px-2 py-0.5 tabular-nums text-[11px] font-semibold text-brand">Cloud 99.9%</span>
                </div>
                <div class="mt-3.5 grid grid-cols-2 gap-2.5">
                  <div class="rounded-xl bg-white/[0.06] p-3">
                    <p class="text-[11px] text-white/60">Phân hệ quản trị</p>
                    <p class="mt-1 text-sm font-semibold text-white">CRM &amp; Đơn hàng</p>
                  </div>
                  <div class="rounded-xl bg-white/[0.06] p-3">
                    <p class="text-[11px] text-white/60">Tích hợp API</p>
                    <p class="mt-1 text-sm font-semibold text-white">Kho · Kế toán · Zalo</p>
                  </div>
                </div>
                <ul class="mt-3 space-y-2 text-xs text-white/80">
                  <li class="flex items-center justify-between rounded-lg bg-white/[0.05] px-3 py-2">
                    <span>Phân quyền nhân sự theo phòng ban</span>
                    <span class="font-semibold text-brand">Active</span>
                  </li>
                  <li class="flex items-center justify-between rounded-lg bg-white/[0.05] px-3 py-2">
                    <span>Báo cáo doanh thu &amp; tiến độ thời gian thực</span>
                    <span class="font-semibold text-brand">Live</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <span class="text-xs text-white/60">Thiết kế theo bài toán riêng</span>
              <NuxtLink to="/lap-trinh-web-app" class="text-sm font-semibold text-brand after:absolute after:inset-0 group-hover:underline">
                Xem giải pháp &rarr;
              </NuxtLink>
            </div>
          </article>

          <!-- Cell 4 (Wide): Content Marketing & SEO Tổng thể -->
          <article class="bento-content qn-bento-card-light group relative flex flex-col justify-between gap-5 rounded-[1.5rem] border border-border/90 p-6 transition-all hover:border-brand-deep/40 hover:shadow-md sm:flex-row sm:items-center sm:p-7">
            <div class="max-w-lg">
              <span class="tabular-nums text-xs font-semibold tracking-wide text-brand-deep">04 · CONTENT &amp; SEO</span>
              <h3 class="mt-1.5 text-xl font-bold tracking-tight text-ink">Content Marketing &amp; Tăng trưởng tìm kiếm</h3>
              <p class="mt-2 text-sm leading-relaxed text-ink-muted">
                Biên tập nội dung chuẩn SEO, xây dựng cấu trúc chuyên mục và chăm sóc bài viết định kỳ giúp thương hiệu giữ vị trí bền vững trên Google.
              </p>
            </div>
            <div class="shrink-0">
              <NuxtLink to="/content-marketing" class="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-canvas px-5 text-sm font-semibold text-ink transition-colors after:absolute after:inset-0 group-hover:border-brand-deep group-hover:text-brand-deep">
                <span>Chi tiết dịch vụ</span>
                <span aria-hidden="true">&rarr;</span>
              </NuxtLink>
            </div>
          </article>

          <!-- Cell 5 (Wide): Chăm sóc & Vận hành Website -->
          <article class="bento-care qn-glass-card group relative flex flex-col justify-between gap-5 rounded-[1.5rem] border border-border/90 p-6 transition-all hover:border-brand-deep/40 hover:shadow-md sm:flex-row sm:items-center sm:p-7">
            <div class="max-w-lg">
              <span class="tabular-nums text-xs font-semibold tracking-wide text-ink-muted">05 · VẬN HÀNH &amp; HẠ TẦNG</span>
              <h3 class="mt-1.5 text-xl font-bold tracking-tight text-ink">Chăm sóc, bảo trì website &amp; Hosting tốc độ cao</h3>
              <p class="mt-2 text-sm leading-relaxed text-ink-muted">
                Giám sát uptime liên tục, sao lưu dữ liệu tự động, tối ưu bảo mật và hỗ trợ kỹ thuật 24/7 cho doanh nghiệp vận hành an tâm.
              </p>
            </div>
            <div class="shrink-0">
              <NuxtLink to="/cham-soc-website" class="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-5 text-sm font-semibold text-ink transition-colors after:absolute after:inset-0 group-hover:bg-brand-soft group-hover:text-brand-deep">
                <span>Xem gói chăm sóc</span>
                <span aria-hidden="true">&rarr;</span>
              </NuxtLink>
            </div>
          </article>

          <!-- Cell 6: Đa ngành nghề -->
          <article class="bento-sectors qn-bento-card-mint group relative flex flex-col justify-between rounded-[1.5rem] border border-brand-deep/15 p-6 sm:p-7">
            <div>
              <span class="tabular-nums text-xs font-semibold tracking-wide text-brand-deep">06 · LĨNH VỰC TRIỂN KHAI</span>
              <h3 class="mt-1.5 text-lg font-bold tracking-tight text-ink">Phù hợp mọi ngành nghề</h3>
              <ul class="mt-3 flex flex-wrap gap-1.5">
                <li class="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink border border-border/80">Du lịch &amp; Khách sạn</li>
                <li class="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink border border-border/80">Nông sản &amp; Xuất khẩu</li>
                <li class="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink border border-border/80">Nội thất &amp; Xây dựng</li>
                <li class="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink border border-border/80">F&amp;B &amp; Bán lẻ</li>
                <li class="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink border border-border/80">Giáo dục &amp; Cơ quan</li>
              </ul>
            </div>
            <div class="mt-4 pt-2">
              <NuxtLink to="/du-an" class="text-sm font-semibold text-brand-deep after:absolute after:inset-0 group-hover:underline">
                Xem kho dự án theo ngành &rarr;
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- SECTION 3: SERVICE DIRECTORY -->
    <section class="qn-directory-bg border-y border-border py-12 sm:py-20" aria-labelledby="directory-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-left sm:text-center">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep" v-html="toInlineHtml(directoryEyebrow)" />
          <h2 id="directory-heading" class="mt-2 text-[1.5rem] sm:text-[clamp(1.75rem,2.7vw,2.5rem)] font-bold tracking-[-0.025em] text-ink" v-html="toInlineHtml(directoryTitle)" />
          <p class="mt-2.5 sm:mt-3 text-sm sm:text-base text-ink-muted" v-html="toInlineHtml(directorySubtitle)" />
        </div>

        <ul class="mt-7 sm:mt-10 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
          <li v-for="item in directoryItems" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="qn-glass-card group flex h-full flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 rounded-2xl border border-white/90 p-3.5 sm:p-5 transition-all hover:-translate-y-0.5 hover:border-brand-deep/40 hover:bg-canvas hover:shadow-md"
            >
              <div>
                <h3 class="text-[0.875rem] sm:text-base font-bold text-ink group-hover:text-brand-deep leading-snug">{{ item.title }}</h3>
                <p class="mt-1 text-xs sm:text-sm text-ink-muted leading-snug line-clamp-2">{{ item.desc }}</p>
              </div>
              <span class="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors group-hover:bg-brand-deep group-hover:text-white" aria-hidden="true">
                &rarr;
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
