<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWpApi } from '~/composables/useWpApi'
import { useYoastSeo } from '~/composables/useYoastSeo'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const api = useWpApi()
const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

const { data: page } = await useAsyncData('page-ho-so-nang-luc', () =>
  api.getSingle('ho-so-nang-luc', 'page')
)

const heroExcerpt = computed(
  () =>
    toInlineHtml(page.value?.excerpt) ||
    'Tài liệu tổng hợp năng lực pháp lý, giải pháp kỹ thuật, quy trình triển khai và dự án thực tế của QNSOFT — đơn vị chuyên thiết kế website chuẩn SEO, lập trình Web App và tăng trưởng trực tuyến tại Quy Nhơn, phục vụ doanh nghiệp trên toàn quốc.'
)

useYoastSeo(
  () => page.value?.yoast_head_json,
  () => ({
    title: 'Hồ sơ năng lực trực tuyến | Công ty TNHH Công nghệ QNSOFT',
    description:
      'Hồ sơ năng lực Công ty TNHH Công nghệ QNSOFT (MST 4101597485): đội ngũ kỹ sư, quy trình triển khai 5 bước chuẩn hóa và 300+ dự án đã bàn giao.',
  })
)
useBreadcrumbSchema([
  { name: 'Trang chủ', path: '/' },
  { name: 'Hồ sơ năng lực', path: '/ho-so-nang-luc' },
])
</script>

<template>
  <div ref="pageRoot">
<!-- Decorative CSS Scroll-Driven Reading Progress Bar -->
    <div id="profile-progress" class="profile-progress"></div>

    <!-- ====================================================================
         EXECUTIVE DOSSIER COVER (vietads.store frosted-glass ribbon stage)
         ==================================================================== -->
    <section class="qn-hero-stage border-b border-border pt-8 pb-14 sm:pt-12 sm:pb-18">
      <div class="qn-atmosphere" aria-hidden="true">
        <div class="qn-glow qn-glow-a"></div>
        <div class="qn-glow qn-glow-b"></div>
        <div class="qn-glow qn-glow-c"></div>
        <div class="qn-ribbon qn-ribbon-a"></div>
        <div class="qn-ribbon qn-ribbon-b"></div>
      </div>

      <div class="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" class="no-print mb-6">
          <ol class="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <li><NuxtLink to="/" class="hover:text-brand-deep transition-colors">Trang chủ</NuxtLink></li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li><NuxtLink to="/gioi-thieu" class="hover:text-brand-deep transition-colors">Giới thiệu</NuxtLink></li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li aria-current="page" class="font-semibold text-ink">Hồ sơ năng lực</li>
          </ol>
        </nav>

        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <!-- Cover Headline -->
          <div class="lg:col-span-7">
            <div class="inline-flex items-center gap-2.5 rounded-full border border-white/90 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-2xs backdrop-blur-md">
              <span class="h-2 w-2 rounded-full bg-brand" aria-hidden="true"></span>
              <span class="tracking-wide uppercase">COMPANY PROFILE · PHIÊN BẢN TRỰC TUYẾN 2026</span>
            </div>

            <h1 class="mt-5 text-[clamp(2.25rem,4vw,3.4rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink">
              Hồ sơ năng lực <span class="text-brand-deep">Công ty TNHH Công nghệ QNSOFT.</span>
            </h1>

            <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]" v-html="heroExcerpt" />

            <!-- Dossier Executive Actions -->
            <div class="no-print mt-7 flex flex-wrap items-center gap-3">
              <button type="button" data-print-profile class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                <span>In / Lưu PDF Hồ sơ</span>
              </button>
              <button type="button" data-open-consult class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer">
                <span>Đặt lịch trao đổi dự án</span>
              </button>
              <NuxtLink to="/du-an" class="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-white/85 px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface">
                Kho dự án &rarr;
              </NuxtLink>
            </div>
          </div>

          <!-- Executive Legal Quick-Verification Sheet -->
          <div class="lg:col-span-5">
            <div class="qn-glass-card rounded-[1.75rem] border border-white/95 p-6 sm:p-7">
              <div class="flex items-center justify-between gap-4 border-b border-border pb-4">
                <img src="/assets/logo-qnsoft.svg" alt="QNSOFT — Connecting The Future" width="140" height="30" class="h-7 w-auto">
                <span class="rounded-full bg-brand-soft px-3 py-1 text-[11px] font-semibold text-brand-deep">Hồ sơ xác thực</span>
              </div>

              <dl class="mt-4 space-y-3.5 text-sm">
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-ink-muted">Tên pháp lý</dt>
                  <dd class="text-right font-bold text-ink">CÔNG TY TNHH CÔNG NGHỆ QNSOFT</dd>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-ink-muted">Mã số thuế</dt>
                  <dd class="flex items-center gap-2">
                    <span id="copy-mst-cover" class="tabular-nums font-bold text-ink">4101597485</span>
                    <span class="qn-copy-wrap no-print"><button type="button" class="qn-copy-btn" command="--copy" commandfor="copy-mst-cover" aria-label="Sao chép mã số thuế 4101597485"><svg class="icon-copy h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="icon-check h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="qn-copy-tip" role="status"></span></span>
                  </dd>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-ink-muted">Hotline / Zalo</dt>
                  <dd class="flex items-center gap-2">
                    <a id="copy-phone-cover" href="tel:0902599444" class="tabular-nums font-bold text-brand-deep hover:underline">0902 599 444</a>
                    <span class="qn-copy-wrap no-print"><button type="button" class="qn-copy-btn" command="--copy" commandfor="copy-phone-cover" aria-label="Sao chép số hotline 0902 599 444"><svg class="icon-copy h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="icon-check h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="qn-copy-tip" role="status"></span></span>
                  </dd>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-ink-muted">Email</dt>
                  <dd class="flex items-center gap-2">
                    <a id="copy-email-cover" href="mailto:info@thietkewebquynhon.com" class="font-semibold text-ink hover:text-brand-deep hover:underline">info@thietkewebquynhon.com</a>
                    <span class="qn-copy-wrap no-print"><button type="button" class="qn-copy-btn" command="--copy" commandfor="copy-email-cover" aria-label="Sao chép email info@thietkewebquynhon.com"><svg class="icon-copy h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="icon-check h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="qn-copy-tip" role="status"></span></span>
                  </dd>
                </div>
                <div class="flex items-start justify-between gap-3 border-t border-border pt-3.5">
                  <dt class="shrink-0 text-ink-muted">Trụ sở</dt>
                  <dd class="text-right font-medium text-ink">182 Hai Bà Trưng, TP. Quy Nhơn, Tỉnh Bình Định</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <!-- 4 Verified Executive KPI Strip -->
        <dl class="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div class="qn-glass-card rounded-2xl border border-white/90 p-5">
            <dt class="text-xs font-medium text-ink-muted">Dự án đã bàn giao</dt>
            <dd class="mt-1.5 tabular-nums text-3xl font-extrabold text-ink">300<span class="text-brand-deep">+</span></dd>
          </div>
          <div class="qn-glass-card rounded-2xl border border-white/90 p-5">
            <dt class="text-xs font-medium text-ink-muted">Hỗ trợ kỹ thuật trực tiếp</dt>
            <dd class="mt-1.5 tabular-nums text-3xl font-extrabold text-ink">24<span class="text-brand-deep">/7</span></dd>
          </div>
          <div class="qn-glass-card rounded-2xl border border-white/90 p-5">
            <dt class="text-xs font-medium text-ink-muted">Chuẩn SEO &amp; Responsive</dt>
            <dd class="mt-1.5 tabular-nums text-3xl font-extrabold text-ink">100<span class="text-brand-deep">%</span></dd>
          </div>
          <div class="qn-glass-card rounded-2xl border border-white/90 p-5">
            <dt class="text-xs font-medium text-ink-muted">Phạm vi triển khai</dt>
            <dd class="mt-1.5 text-2xl font-extrabold text-ink sm:text-3xl">Toàn quốc</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- ====================================================================
         DOSSIER BODY: STICKY SCROLLSPY TOC + 7 NUMBERED CHAPTERS
         ==================================================================== -->
    <div class="qn-editorial-bg py-12 sm:py-16 lg:py-20">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">

          <!-- Left Sticky Chapter Scrollspy Navigation -->
          <aside class="no-print lg:sticky lg:top-24 lg:col-span-3">
            <div class="qn-glass-card rounded-2xl border border-border p-4">
              <p class="px-3 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Mục lục hồ sơ</p>
              <nav class="profile-toc space-y-0.5" aria-label="Mục lục hồ sơ năng lực">
                <a href="#tong-quan"><span class="tabular-nums text-xs opacity-70">01</span><span>Tổng quan &amp; Pháp lý</span></a>
                <a href="#nang-luc"><span class="tabular-nums text-xs opacity-70">02</span><span>Năng lực cốt lõi</span></a>
                <a href="#cong-nghe"><span class="tabular-nums text-xs opacity-70">03</span><span>Tiêu chuẩn kỹ thuật</span></a>
                <a href="#quy-trinh"><span class="tabular-nums text-xs opacity-70">04</span><span>Quy trình &amp; Cam kết</span></a>
                <a href="#du-an"><span class="tabular-nums text-xs opacity-70">05</span><span>Dự án tiêu biểu</span></a>
                <a href="#khach-hang"><span class="tabular-nums text-xs opacity-70">06</span><span>Khách hàng &amp; Ngân sách</span></a>
                <a href="#hop-tac"><span class="tabular-nums text-xs opacity-70">07</span><span>Thông tin hợp tác</span></a>
              </nav>

              <div class="mt-4 border-t border-border pt-4">
                <button type="button" data-print-profile class="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-surface px-3 text-xs font-semibold text-ink transition-colors hover:bg-brand-soft hover:text-brand-deep cursor-pointer">
                  In / Xuất PDF tài liệu
                </button>
              </div>
            </div>
          </aside>

          <!-- Right 7 Structured Dossier Chapters -->
          <div class="space-y-10 lg:col-span-9">

            <!-- CHAPTER 01: TỔNG QUAN & PHÁP LÝ -->
            <section id="tong-quan" tabindex="-1" class="qn-glass-card rounded-[1.75rem] border border-border p-6 sm:p-9">
              <div class="flex items-center justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Chương 01</p>
                  <h2 class="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">Tổng quan &amp; Hồ sơ pháp lý</h2>
                </div>
                <span class="hidden rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink-muted sm:inline-block">Connecting The Future</span>
              </div>

              <div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                <div class="space-y-3.5 text-sm leading-relaxed text-ink-muted md:col-span-7">
                  <p>
                    <strong class="text-ink">Công ty TNHH Công nghệ QNSOFT</strong> là đơn vị chuyên sâu trong lĩnh vực thiết kế website chuẩn SEO, lập trình ứng dụng Web App và triển khai giải pháp Digital Marketing đặt trụ sở tại TP. Quy Nhơn, Tỉnh Bình Định.
                  </p>
                  <p>
                    Trong bối cảnh chuyển đổi số diễn ra mạnh mẽ ở mọi ngành nghề, QNSOFT định vị mình là đối tác công nghệ đồng hành dài hạn — giúp doanh nghiệp sở hữu hạ tầng số chuẩn mực, dễ vận hành và trực tiếp tạo ra khách hàng tiềm năng bền vững.
                  </p>
                  <p>
                    Đến nay, đội ngũ QNSOFT đã tư vấn và bàn giao hơn <strong class="tabular-nums text-ink">300+ dự án</strong> cho doanh nghiệp xuất khẩu, du lịch lữ hành, nội thất, F&amp;B, bất động sản, trường học và cơ quan tổ chức tại Bình Định cũng như trên cả nước.
                  </p>
                </div>

                <div class="rounded-2xl border border-border bg-surface/80 p-5 md:col-span-5">
                  <h3 class="text-sm font-bold uppercase tracking-wider text-ink">Thông tin đăng ký doanh nghiệp</h3>
                  <dl class="mt-3.5 space-y-2.5 text-xs">
                    <div class="flex justify-between gap-2 border-b border-border/70 pb-2">
                      <dt class="text-ink-muted">Đơn vị</dt>
                      <dd class="text-right font-semibold text-ink">CÔNG TY TNHH CÔNG NGHỆ QNSOFT</dd>
                    </div>
                    <div class="flex justify-between gap-2 border-b border-border/70 pb-2">
                      <dt class="text-ink-muted">Mã số thuế</dt>
                      <dd class="tabular-nums font-semibold text-ink">4101597485</dd>
                    </div>
                    <div class="flex justify-between gap-2 border-b border-border/70 pb-2">
                      <dt class="text-ink-muted">Website chính thức</dt>
                      <dd class="font-semibold text-brand-deep">thietkewebquynhon.com</dd>
                    </div>
                    <div class="flex justify-between gap-2 border-b border-border/70 pb-2">
                      <dt class="text-ink-muted">Hóa đơn &amp; Hợp đồng</dt>
                      <dd class="font-medium text-ink">Hợp đồng kinh tế &amp; VAT đầy đủ</dd>
                    </div>
                    <div class="flex justify-between gap-2">
                      <dt class="text-ink-muted">Trụ sở chính</dt>
                      <dd class="text-right font-medium text-ink">182 Hai Bà Trưng, TP. Quy Nhơn</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>

            <!-- CHAPTER 02: HỆ SINH THÁI NĂNG LỰC CỐT LÕI -->
            <section id="nang-luc" tabindex="-1" class="qn-bento-section rounded-[1.75rem] border border-border p-6 sm:p-9">
              <div class="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Chương 02</p>
                  <h2 class="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">Hệ sinh thái năng lực cốt lõi</h2>
                </div>
                <NuxtLink to="/dich-vu" class="no-print text-xs font-semibold text-brand-deep hover:underline">Xem toàn bộ trang dịch vụ &rarr;</NuxtLink>
              </div>

              <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <article class="qn-bento-card-light rounded-2xl border border-border p-5">
                  <span class="tabular-nums text-xs font-semibold text-brand-deep">01 · WEBSITE DOANH NGHIỆP &amp; BÁN HÀNG</span>
                  <h3 class="mt-2 text-base font-bold text-ink">Thiết kế Website chuẩn SEO</h3>
                  <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">Thiết kế giao diện độc quyền theo nhận diện thương hiệu, chuẩn cấu trúc SEO on-page, tốc độ tải nhanh và quản trị tiếng Việt trực quan.</p>
                  <NuxtLink to="/thiet-ke-website" class="no-print mt-3 inline-block text-xs font-semibold text-brand-deep hover:underline">Chi tiết giải pháp &rarr;</NuxtLink>
                </article>

                <article class="qn-bento-card-dark rounded-2xl border border-white/10 p-5 text-white">
                  <span class="tabular-nums text-xs font-semibold text-brand">02 · CHUYỂN ĐỔI SỐ VẬN HÀNH</span>
                  <h3 class="mt-2 text-base font-bold text-white">Lập trình Web App &amp; CRM riêng</h3>
                  <p class="mt-1.5 text-sm leading-relaxed text-white/75">Phát triển ứng dụng web theo quy trình nội bộ (quản lý khách hàng, đơn hàng, kho, nhân sự), kết nối API và tối ưu chi phí vận hành.</p>
                  <NuxtLink to="/lap-trinh-web-app" class="no-print mt-3 inline-block text-xs font-semibold text-brand hover:underline">Chi tiết giải pháp &rarr;</NuxtLink>
                </article>

                <article class="qn-bento-card-light rounded-2xl border border-border p-5">
                  <span class="tabular-nums text-xs font-semibold text-brand-deep">03 · TĂNG TRƯỞNG KHÁCH HÀNG</span>
                  <h3 class="mt-2 text-base font-bold text-ink">Quảng cáo Google, Facebook &amp; TikTok</h3>
                  <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">Thiết lập và tối ưu chiến dịch quảng cáo đa kênh gắn đo lường chuyển đổi minh bạch (GA4, Meta Pixel, TikTok Pixel).</p>
                  <NuxtLink to="/quang-cao-online" class="no-print mt-3 inline-block text-xs font-semibold text-brand-deep hover:underline">Chi tiết giải pháp &rarr;</NuxtLink>
                </article>

                <article class="qn-bento-card-light rounded-2xl border border-border p-5">
                  <span class="tabular-nums text-xs font-semibold text-brand-deep">04 · TÌM KIẾM TỰ NHIÊN BỀN VỮNG</span>
                  <h3 class="mt-2 text-base font-bold text-ink">Content Marketing &amp; SEO Tổng thể</h3>
                  <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">Nghiên cứu từ khóa ngành, biên tập bài viết chuẩn SEO và chăm sóc nội dung định kỳ nâng cao thứ hạng thương hiệu trên Google.</p>
                  <NuxtLink to="/content-marketing" class="no-print mt-3 inline-block text-xs font-semibold text-brand-deep hover:underline">Chi tiết giải pháp &rarr;</NuxtLink>
                </article>

                <article class="qn-bento-card-light rounded-2xl border border-border p-5">
                  <span class="tabular-nums text-xs font-semibold text-ink-muted">05 · VẬN HÀNH AN TOÀN 24/7</span>
                  <h3 class="mt-2 text-base font-bold text-ink">Chăm sóc &amp; Bảo trì Website</h3>
                  <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">Giám sát uptime, sao lưu dữ liệu định kỳ, cập nhật bảo mật chống mã độc và hỗ trợ chỉnh sửa nội dung kịp thời.</p>
                  <NuxtLink to="/cham-soc-website" class="no-print mt-3 inline-block text-xs font-semibold text-brand-deep hover:underline">Chi tiết giải pháp &rarr;</NuxtLink>
                </article>

                <article class="qn-bento-card-mint rounded-2xl border border-brand-deep/15 p-5">
                  <span class="tabular-nums text-xs font-semibold text-brand-deep">06 · HẠ TẦNG TIN CẬY</span>
                  <h3 class="mt-2 text-base font-bold text-ink">Hosting tốc độ cao &amp; Tên miền</h3>
                  <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">Hạ tầng NVMe tối ưu tốc độ phản hồi máy chủ, chứng chỉ SSL miễn phí, tên miền chính chủ và cấu hình Email doanh nghiệp.</p>
                  <NuxtLink to="/hosting-ten-mien" class="no-print mt-3 inline-block text-xs font-semibold text-brand-deep hover:underline">Chi tiết giải pháp &rarr;</NuxtLink>
                </article>
              </div>
            </section>

            <!-- CHAPTER 03: TIÊU CHUẨN KỸ THUẬT & CHẤT LƯỢNG BÀN GIAO -->
            <section id="cong-nghe" tabindex="-1" class="qn-glass-card rounded-[1.75rem] border border-border p-6 sm:p-9">
              <div class="border-b border-border pb-4">
                <p class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Chương 03</p>
                <h2 class="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">Tiêu chuẩn kỹ thuật bàn giao</h2>
              </div>

              <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div class="rounded-2xl border border-border bg-canvas p-5">
                  <p class="text-xs font-semibold uppercase tracking-wider text-brand-deep">Hiệu năng &amp; Trải nghiệm</p>
                  <h3 class="mt-2 text-base font-bold text-ink">Tối ưu Core Web Vitals</h3>
                  <ul class="mt-3 space-y-1.5 text-xs leading-relaxed text-ink-muted">
                    <li>&bull; Tối ưu LCP, INP và chống nhảy bố cục CLS</li>
                    <li>&bull; Tương thích mượt trên Mobile, Tablet &amp; PC</li>
                    <li>&bull; Nén ảnh hiện đại và tải lười tài nguyên ngoài khung nhìn</li>
                  </ul>
                </div>

                <div class="rounded-2xl border border-border bg-canvas p-5">
                  <p class="text-xs font-semibold uppercase tracking-wider text-brand-deep">Kiến trúc tìm kiếm</p>
                  <h3 class="mt-2 text-base font-bold text-ink">Chuẩn SEO On-page &amp; Schema</h3>
                  <ul class="mt-3 space-y-1.5 text-xs leading-relaxed text-ink-muted">
                    <li>&bull; Cấu trúc HTML ngữ nghĩa, phân cấp tiêu đề chuẩn</li>
                    <li>&bull; Sitemap XML, URL thân thiện &amp; dữ liệu có cấu trúc</li>
                    <li>&bull; Kết nối sẵn Google Analytics 4 &amp; Search Console</li>
                  </ul>
                </div>

                <div class="rounded-2xl border border-border bg-canvas p-5">
                  <p class="text-xs font-semibold uppercase tracking-wider text-brand-deep">Bảo mật &amp; Chủ quyền</p>
                  <h3 class="mt-2 text-base font-bold text-ink">An toàn dữ liệu &amp; Dễ mở rộng</h3>
                  <ul class="mt-3 space-y-1.5 text-xs leading-relaxed text-ink-muted">
                    <li>&bull; Mã hóa HTTPS/SSL &amp; sao lưu dữ liệu định kỳ</li>
                    <li>&bull; Tên miền đứng tên chính chủ doanh nghiệp</li>
                    <li>&bull; Quản trị tiếng Việt trực quan, sẵn sàng mở rộng Web App</li>
                  </ul>
                </div>
              </div>
            </section>

            <!-- CHAPTER 04: QUY TRÌNH TRIỂN KHAI & CAM KẾT SLA -->
            <section id="quy-trinh" tabindex="-1" class="qn-directory-bg rounded-[1.75rem] border border-border p-6 sm:p-9">
              <div class="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Chương 04</p>
                  <h2 class="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">Quy trình triển khai 5 bước &amp; Cam kết</h2>
                </div>
                <NuxtLink to="/chinh-sach/bao-hanh-bao-tri" class="no-print text-xs font-semibold text-brand-deep hover:underline">Xem chính sách bảo hành &rarr;</NuxtLink>
              </div>

              <ol class="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-5">
                <li class="qn-glass-card rounded-2xl border border-white/90 p-4">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft tabular-nums text-xs font-bold text-brand-deep">01</span>
                  <h3 class="mt-3 text-sm font-bold text-ink">Khảo sát</h3>
                  <p class="mt-1.5 text-xs leading-relaxed text-ink-muted">Phân tích ngành nghề, mục tiêu và lập báo giá rõ từng hạng mục.</p>
                </li>
                <li class="qn-glass-card rounded-2xl border border-white/90 p-4">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft tabular-nums text-xs font-bold text-brand-deep">02</span>
                  <h3 class="mt-3 text-sm font-bold text-ink">Thiết kế UX/UI</h3>
                  <p class="mt-1.5 text-xs leading-relaxed text-ink-muted">Dựng kiến trúc trang và giao diện mẫu duyệt trực tiếp cùng khách hàng.</p>
                </li>
                <li class="qn-glass-card rounded-2xl border border-white/90 p-4">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft tabular-nums text-xs font-bold text-brand-deep">03</span>
                  <h3 class="mt-3 text-sm font-bold text-ink">Lập trình</h3>
                  <p class="mt-1.5 text-xs leading-relaxed text-ink-muted">Xây dựng mã nguồn sạch, tối ưu SEO, tốc độ và trang quản trị.</p>
                </li>
                <li class="qn-glass-card rounded-2xl border border-white/90 p-4">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft tabular-nums text-xs font-bold text-brand-deep">04</span>
                  <h3 class="mt-3 text-sm font-bold text-ink">Nghiệm thu</h3>
                  <p class="mt-1.5 text-xs leading-relaxed text-ink-muted">Kiểm thử đa thiết bị, gắn tên miền, SSL và đào tạo quản trị 1-1.</p>
                </li>
                <li class="qn-glass-card rounded-2xl border border-white/90 p-4">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft tabular-nums text-xs font-bold text-brand-deep">05</span>
                  <h3 class="mt-3 text-sm font-bold text-ink">Đồng hành</h3>
                  <p class="mt-1.5 text-xs leading-relaxed text-ink-muted">Bảo hành kỹ thuật, sao lưu định kỳ và hỗ trợ nhanh 24/7.</p>
                </li>
              </ol>

              <div class="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/90 bg-white/80 p-5 sm:grid-cols-3">
                <div>
                  <p class="text-xs font-bold text-ink">Đúng tiến độ cam kết</p>
                  <p class="mt-1 text-xs text-ink-muted">Website chuẩn hoàn thiện trong 7–15 ngày làm việc, cập nhật tiến độ minh bạch.</p>
                </div>
                <div>
                  <p class="text-xs font-bold text-ink">Chi phí minh bạch, xuất VAT</p>
                  <p class="mt-1 text-xs text-ink-muted">Ký hợp đồng kinh tế đầy đủ, không phát sinh chi phí ngoài thỏa thuận.</p>
                </div>
                <div>
                  <p class="text-xs font-bold text-ink">Bảo mật tuyệt đối dữ liệu</p>
                  <p class="mt-1 text-xs text-ink-muted">Bàn giao đầy đủ quyền sở hữu tên miền, tài khoản và mã nguồn vận hành.</p>
                </div>
              </div>
            </section>

            <!-- CHAPTER 05: DỰ ÁN TIÊU BIỂU ĐÃ BÀN GIAO -->
            <section id="du-an" tabindex="-1" class="qn-glass-card rounded-[1.75rem] border border-border p-6 sm:p-9">
              <div class="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Chương 05</p>
                  <h2 class="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">Dự án tiêu biểu đã triển khai</h2>
                </div>
                <NuxtLink to="/du-an" class="no-print text-xs font-semibold text-brand-deep hover:underline">Xem kho 300+ dự án &rarr;</NuxtLink>
              </div>

              <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <article class="group overflow-hidden rounded-2xl border border-border bg-canvas">
                  <NuxtLink to="/du-an/awafood-jsc" class="block">
                    <div class="aspect-[16/9] overflow-hidden bg-surface">
                      <NuxtImg src="/assets/projects/awafood.png" alt="Dự án Awafood JSC" width="1672" height="941" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" format="webp" quality="75" sizes="sm:100vw md:50vw lg:400px" decoding="async" />
                    </div>
                    <div class="p-4">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Nông sản &amp; Xuất khẩu</p>
                      <h3 class="mt-1 text-base font-bold text-ink group-hover:text-brand-deep">Awafood JSC</h3>
                    </div>
                  </NuxtLink>
                </article>

                <article class="group overflow-hidden rounded-2xl border border-border bg-canvas">
                  <NuxtLink to="/du-an/golden-life-travel" class="block">
                    <div class="aspect-[16/9] overflow-hidden bg-surface">
                      <NuxtImg src="/assets/projects/goldenlife.png" alt="Dự án Golden Life Travel" width="1672" height="941" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" format="webp" quality="75" sizes="sm:100vw md:50vw lg:400px" decoding="async" />
                    </div>
                    <div class="p-4">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Du lịch &amp; Lữ hành</p>
                      <h3 class="mt-1 text-base font-bold text-ink group-hover:text-brand-deep">Golden Life Travel</h3>
                    </div>
                  </NuxtLink>
                </article>

                <article class="group overflow-hidden rounded-2xl border border-border bg-canvas">
                  <NuxtLink to="/du-an/dai-thanh-furniture" class="block">
                    <div class="aspect-[16/9] overflow-hidden bg-surface">
                      <NuxtImg src="/assets/projects/daithanh.png" alt="Dự án Đại Thành Furniture" width="1672" height="941" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" format="webp" quality="75" sizes="sm:100vw md:50vw lg:400px" decoding="async" />
                    </div>
                    <div class="p-4">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Nội thất gỗ xuất khẩu</p>
                      <h3 class="mt-1 text-base font-bold text-ink group-hover:text-brand-deep">Đại Thành Furniture</h3>
                    </div>
                  </NuxtLink>
                </article>

                <article class="group overflow-hidden rounded-2xl border border-border bg-canvas">
                  <NuxtLink to="/du-an/ga-phu-quy" class="block">
                    <div class="aspect-[16/9] overflow-hidden bg-surface">
                      <NuxtImg src="/assets/projects/ga-phu-quy.png" alt="Dự án Gà Phú Quý Đà Nẵng" width="1672" height="941" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" format="webp" quality="75" sizes="sm:100vw md:50vw lg:400px" decoding="async" />
                    </div>
                    <div class="p-4">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Chuỗi F&amp;B Đà Nẵng</p>
                      <h3 class="mt-1 text-base font-bold text-ink group-hover:text-brand-deep">Gà Phú Quý</h3>
                    </div>
                  </NuxtLink>
                </article>

                <article class="group overflow-hidden rounded-2xl border border-border bg-canvas">
                  <NuxtLink to="/du-an/csi-garden" class="block">
                    <div class="aspect-[16/9] overflow-hidden bg-surface">
                      <NuxtImg src="/assets/projects/csigarden.png" alt="Dự án Website CSI Garden" width="1672" height="941" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" format="webp" quality="75" sizes="sm:100vw md:50vw lg:400px" decoding="async" />
                    </div>
                    <div class="p-4">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Bất động sản &amp; Cảnh quan</p>
                      <h3 class="mt-1 text-base font-bold text-ink group-hover:text-brand-deep">CSI Garden</h3>
                    </div>
                  </NuxtLink>
                </article>

                <article class="group overflow-hidden rounded-2xl border border-border bg-canvas">
                  <NuxtLink to="/du-an/thpt-so-1-tuy-phuoc" class="block">
                    <div class="aspect-[16/9] overflow-hidden bg-surface">
                      <NuxtImg src="/assets/projects/tuyphuoc1.png" alt="Dự án Trường THPT số 1 Tuy Phước" width="1672" height="941" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" format="webp" quality="75" sizes="sm:100vw md:50vw lg:400px" decoding="async" />
                    </div>
                    <div class="p-4">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Giáo dục</p>
                      <h3 class="mt-1 text-base font-bold text-ink group-hover:text-brand-deep">THPT số 1 Tuy Phước</h3>
                    </div>
                  </NuxtLink>
                </article>
              </div>

              <!-- Verified Client Roster Pill List -->
              <div class="mt-6 rounded-2xl border border-border bg-surface/75 p-4">
                <p class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Một số đối tác &amp; tổ chức tiêu biểu khác đã đồng hành</p>
                <ul class="mt-2.5 flex flex-wrap gap-2 text-xs font-medium text-ink">
                  <li class="rounded-full border border-border bg-canvas px-3 py-1">Chi cục Chăn nuôi &amp; Thú y tỉnh Bình Định</li>
                  <li class="rounded-full border border-border bg-canvas px-3 py-1">Biffa Bình Định</li>
                  <li class="rounded-full border border-border bg-canvas px-3 py-1">Alo Travel</li>
                  <li class="rounded-full border border-border bg-canvas px-3 py-1">Lâm Phát Land</li>
                  <li class="rounded-full border border-border bg-canvas px-3 py-1">KTA</li>
                </ul>
              </div>
            </section>

            <!-- CHAPTER 06: GHI NHẬN KHÁCH HÀNG & THAM CHIẾU NGÂN SÁCH -->
            <section id="khach-hang" tabindex="-1" class="qn-glass-card rounded-[1.75rem] border border-border p-6 sm:p-9">
              <div class="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Chương 06</p>
                  <h2 class="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">Đánh giá khách hàng &amp; Khung ngân sách</h2>
                </div>
                <NuxtLink to="/bang-gia" class="no-print text-xs font-semibold text-brand-deep hover:underline">Xem bảng so sánh chi tiết &rarr;</NuxtLink>
              </div>

              <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                <figure class="flex flex-col justify-between rounded-2xl border border-border bg-canvas p-5">
                  <blockquote class="text-sm leading-relaxed text-ink"><p>&ldquo;Chúng tôi sử dụng dịch vụ thiết kế website trọn gói bên QNSOFT và rất hài lòng với website mình sở hữu.&rdquo;</p></blockquote>
                  <figcaption class="mt-4 border-t border-border pt-3 text-xs font-bold text-ink">CEO Alo Travel <span class="block font-normal text-ink-muted">Website trọn gói</span></figcaption>
                </figure>
                <figure class="flex flex-col justify-between rounded-2xl border border-border bg-canvas p-5">
                  <blockquote class="text-sm leading-relaxed text-ink"><p>&ldquo;Các mẫu web bên QNSOFT rất đẹp và chuyên nghiệp. Tôi cảm thấy cực kỳ hài lòng với dịch vụ của QNSOFT.&rdquo;</p></blockquote>
                  <figcaption class="mt-4 border-t border-border pt-3 text-xs font-bold text-ink">Giám đốc Lâm Phát Land <span class="block font-normal text-ink-muted">Website Bất động sản</span></figcaption>
                </figure>
                <figure class="flex flex-col justify-between rounded-2xl border border-border bg-canvas p-5">
                  <blockquote class="text-sm leading-relaxed text-ink"><p>&ldquo;Ứng dụng QNSOFT đáp ứng rất nhiều yêu cầu thực tế, hoạt động nhanh và dễ sử dụng.&rdquo;</p></blockquote>
                  <figcaption class="mt-4 border-t border-border pt-3 text-xs font-bold text-ink">Trưởng phòng Marketing KTA <span class="block font-normal text-ink-muted">Lập trình Web App</span></figcaption>
                </figure>
              </div>

              <div class="qn-pricing-bar mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-brand-deep/15 p-5 sm:grid-cols-3">
                <div class="rounded-xl border border-white/90 bg-white/90 p-4">
                  <p class="text-xs font-medium text-ink-muted">Gói Website Cơ Bản</p>
                  <p class="mt-1 tabular-nums text-xl font-extrabold text-ink">6 triệu</p>
                  <p class="mt-1 text-xs text-ink-muted">Công ty nhỏ, startup khởi đầu chuẩn SEO.</p>
                </div>
                <div class="rounded-xl border border-brand-deep/40 bg-white p-4">
                  <p class="text-xs font-semibold text-brand-deep">Web Chuyên Nghiệp</p>
                  <p class="mt-1 tabular-nums text-xl font-extrabold text-ink">9 triệu</p>
                  <p class="mt-1 text-xs text-ink-muted">Doanh nghiệp vừa, thiết kế riêng &amp; tối ưu chuyển đổi.</p>
                </div>
                <div class="rounded-xl border border-white/90 bg-white/90 p-4">
                  <p class="text-xs font-medium text-ink-muted">Web &amp; Web App Yêu Cầu</p>
                  <p class="mt-1 text-xl font-extrabold text-ink">Báo giá riêng</p>
                  <p class="mt-1 text-xs text-ink-muted">Hệ thống quản lý, đa ngôn ngữ &amp; tích hợp API.</p>
                </div>
              </div>
            </section>

            <!-- CHAPTER 07: THÔNG TIN LIÊN HỆ & HỢP TÁC -->
            <section id="hop-tac" tabindex="-1" class="qn-bento-card-dark rounded-[1.75rem] border border-white/10 p-6 text-white sm:p-9">
              <div class="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                <div class="md:col-span-7">
                  <p class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand">Chương 07 · Liên hệ hợp tác</p>
                  <h2 class="mt-2 text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">Kết nối cùng Công ty TNHH Công nghệ QNSOFT</h2>
                  <p class="mt-3 text-sm leading-relaxed text-white/75">
                    Cần nhận báo giá chính thức có dấu đỏ, hẹn lịch demo Web App hoặc trao đổi bài toán thiết kế website cho doanh nghiệp? Đội ngũ QNSOFT sẵn sàng phản hồi nhanh qua Hotline, Zalo và Email.
                  </p>
                  <div class="no-print mt-6 flex flex-wrap items-center gap-3">
                    <button type="button" data-open-consult class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-6 text-sm font-bold text-ink transition-colors hover:bg-white cursor-pointer">
                      Gửi yêu cầu báo giá ngay
                    </button>
                    <button type="button" data-print-profile class="inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5 cursor-pointer">
                      In / Lưu PDF Hồ sơ
                    </button>
                  </div>
                </div>

                <div class="rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-md md:col-span-5">
                  <dl class="space-y-3 text-sm">
                    <div>
                      <dt class="text-xs text-white/60">Địa chỉ trụ sở</dt>
                      <dd class="mt-0.5 font-medium text-white">182 Hai Bà Trưng, TP. Quy Nhơn, Tỉnh Bình Định</dd>
                    </div>
                    <div>
                      <dt class="text-xs text-white/60">Mã số thuế</dt>
                      <dd class="mt-0.5 flex items-center justify-between gap-2">
                        <span id="copy-mst-bottom" class="tabular-nums font-semibold text-white">4101597485</span>
                        <span class="qn-copy-wrap no-print"><button type="button" class="qn-copy-btn" command="--copy" commandfor="copy-mst-bottom" aria-label="Sao chép mã số thuế 4101597485"><svg class="icon-copy h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="icon-check h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="qn-copy-tip" role="status"></span></span>
                      </dd>
                    </div>
                    <div>
                      <dt class="text-xs text-white/60">Hotline / Zalo 24/7</dt>
                      <dd class="mt-0.5 flex items-center justify-between gap-2">
                        <a id="copy-phone-bottom" href="tel:0902599444" class="tabular-nums font-bold text-brand hover:underline">0902 599 444</a>
                        <span class="qn-copy-wrap no-print"><button type="button" class="qn-copy-btn" command="--copy" commandfor="copy-phone-bottom" aria-label="Sao chép số hotline 0902 599 444"><svg class="icon-copy h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="icon-check h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="qn-copy-tip" role="status"></span></span>
                      </dd>
                    </div>
                    <div>
                      <dt class="text-xs text-white/60">Email công việc</dt>
                      <dd class="mt-0.5 flex items-center justify-between gap-2">
                        <a id="copy-email-bottom" href="mailto:info@thietkewebquynhon.com" class="truncate font-medium text-white hover:text-brand hover:underline">info@thietkewebquynhon.com</a>
                        <span class="qn-copy-wrap no-print"><button type="button" class="qn-copy-btn" command="--copy" commandfor="copy-email-bottom" aria-label="Sao chép email info@thietkewebquynhon.com"><svg class="icon-copy h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="icon-check h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="qn-copy-tip" role="status"></span></span>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>
