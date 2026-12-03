<script setup lang="ts">
import { ref } from 'vue'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

usePageSeo({
  title: 'Thiết kế Website chuẩn SEO chuyên nghiệp | QNSOFT',
  description: 'Thiết kế website giao diện độc quyền chuẩn SEO, tối ưu tốc độ tải trang và tỷ lệ chuyển đổi trên mọi thiết bị. Trọn gói từ 6 triệu — Hotline 0902 599 444.',
  image: '/assets/projects/goldenlife.png',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Dịch vụ', path: '/dich-vu' }, { name: 'Thiết kế Website', path: '/thiet-ke-website' }])
useServiceSchema({ name: 'Dịch vụ Thiết kế Website chuẩn SEO', description: 'Thiết kế website giao diện độc quyền chuẩn SEO, tối ưu tốc độ tải trang và tỷ lệ chuyển đổi trên mọi thiết bị. Trọn gói từ 6 triệu — Hotline 0902 599 444.', lowPrice: '6000000', highPrice: '9000000' })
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
            <li><NuxtLink to="/dich-vu" class="hover:text-brand-deep transition-colors">Dịch vụ</NuxtLink></li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li aria-current="page" class="font-semibold text-ink">Thiết kế Website</li>
          </ol>
        </nav>
        
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Dịch vụ cốt lõi · QNSOFT</p>
            <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Thiết kế website <span class="text-brand-deep">chuyên nghiệp, chuẩn SEO.</span></h1>
            <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Hỗ trợ lên ý tưởng, thiết kế giao diện hiện đại mang dấu ấn thương hiệu riêng, tối ưu tốc độ tải trang và trải nghiệm chuyển đổi trên mọi thiết bị.</p>
            
          <div class="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" data-open-consult data-consult-service="thiet-ke-website" class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer">
              Nhận báo giá Thiết kế Website
            </button>
            <NuxtLink to="/bang-gia" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
              Xem bảng giá chi tiết
            </NuxtLink>
          </div>
          </div>
          <div class="lg:col-span-5">
          <div class="qn-bento-card-dark rounded-[1.5rem] border border-white/10 p-6 text-white">
            <p class="text-xs font-semibold uppercase tracking-wider text-brand">Tóm tắt hạng mục 01</p>
            <dl class="mt-4 space-y-3.5 border-t border-white/15 pt-4 text-sm">
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Chi phí tham khảo</dt>
                <dd class="tabular-nums font-bold text-brand">Từ 6 triệu / trọn gói</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Thời gian triển khai</dt>
                <dd class="font-semibold text-white">7 – 15 ngày làm việc</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Hỗ trợ kỹ thuật</dt>
                <dd class="tabular-nums font-semibold text-white">24/7 · 0902 599 444</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Phạm vi phục vụ</dt>
                <dd class="font-semibold text-white">Quy Nhơn &amp; Toàn quốc</dd>
              </div>
            </dl>
          </div></div>
        </div>
      </div>
    </section>
    <!-- Core Advantages & Deliverables -->
    <section class="qn-bento-section py-16 sm:py-20" aria-labelledby="srv-highlights-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Giá trị cốt lõi</p>
            <h2 id="srv-highlights-heading" class="mt-2 text-[clamp(1.65rem,2.5vw,2.25rem)] font-bold tracking-[-0.025em] text-ink">
              Điểm khác biệt khi triển khai Thiết kế Website tại QNSOFT.
            </h2>
            <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Giao diện riêng theo ngành</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Không dùng mẫu đại trà; bố cục được tinh chỉnh phù hợp hành vi khách hàng trong lĩnh vực của bạn.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Chuẩn SEO & Core Web Vitals</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Cấu trúc heading ngữ nghĩa, sitemap, Schema và ảnh tối ưu giúp website thân thiện Google ngay từ ngày đầu.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Quản trị tiếng Việt dễ dùng</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Đội ngũ nhân sự không chuyên kỹ thuật vẫn tự cập nhật bài viết, sản phẩm và hình ảnh trong vài phút.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Hỗ trợ kỹ thuật 24/7</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Bảo hành kỹ thuật, hướng dẫn sử dụng 1-1 và đồng hành nâng cấp dài lâu cùng doanh nghiệp.</p>
          </article>
            </div>
          </div>

          <div class="qn-glass-card rounded-[1.5rem] border border-border p-6 sm:p-7 lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hạng mục bàn giao</p>
            <h3 class="mt-2 text-xl font-bold text-ink">Những gì doanh nghiệp nhận được</h3>
            <ul class="mt-5 space-y-3.5 border-t border-border pt-5">
                            <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Tư vấn sơ đồ trang multipage & trải nghiệm người dùng (UX)</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Thiết kế giao diện tương thích Mobile, Tablet và Desktop</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Tối ưu tốc độ tải trang, nén tài nguyên và bảo mật HTTPS/SSL</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Tích hợp nút liên hệ nhanh (Hotline, Zalo, Messenger) & form báo giá</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Cài đặt Google Analytics 4 và Google Search Console</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Bàn giao tài khoản quản trị & tài liệu hướng dẫn vận hành chi tiết</span></li>
            </ul>
            <div class="mt-6 border-t border-border pt-5">
              <button type="button" data-open-consult data-consult-service="thiet-ke-website" class="flex min-h-11 w-full items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer">
                Yêu cầu tư vấn hạng mục này &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Real QNSOFT Projects -->
    <section class="qn-directory-bg border-y border-border py-16 sm:py-20" aria-labelledby="srv-projects-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Dự án liên quan</p>
            <h2 id="srv-projects-heading" class="mt-2 text-[clamp(1.65rem,2.4vw,2.15rem)] font-bold text-ink">Các dự án tiêu biểu đã triển khai</h2>
          </div>
          <NuxtLink to="/du-an" class="text-sm font-semibold text-brand-deep hover:underline">Xem toàn bộ 300+ dự án &rarr;</NuxtLink>
        </div>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <article class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg">
            <NuxtLink to="/du-an/awafood-jsc" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/awafood.png" alt="Dự án Awafood JSC" width="1024" height="1024" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Nông sản & Xuất khẩu</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Awafood JSC</h3>
              </div>
            </NuxtLink>
          </article>
          <article class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg">
            <NuxtLink to="/du-an/golden-life-travel" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/goldenlife.png" alt="Dự án Golden Life Travel" width="900" height="900" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Du lịch & Lữ hành</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Golden Life Travel</h3>
              </div>
            </NuxtLink>
          </article>
          <article class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg">
            <NuxtLink to="/du-an/dai-thanh-furniture" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/daithanh.png" alt="Dự án Đại Thành Furniture" width="900" height="900" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Nội thất & Gỗ xuất khẩu</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Đại Thành Furniture</h3>
              </div>
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <!-- Service FAQ + Cross-Navigation to Sibling Services -->
    <section class="qn-editorial-bg py-16 sm:py-20" aria-labelledby="srv-faq-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Giải đáp dịch vụ</p>
            <h2 id="srv-faq-heading" class="mt-2 text-[clamp(1.6rem,2.3vw,2.1rem)] font-bold text-ink">Câu hỏi thường gặp về Thiết kế Website</h2>
            <p class="mt-3 text-sm leading-relaxed text-ink-muted">Cần trao đổi chi tiết hơn về giải pháp hoặc tích hợp nhiều dịch vụ cùng lúc? Gọi trực tiếp <a href="tel:0902599444" class="tabular-nums font-semibold text-brand-deep hover:underline">0902 599 444</a>.</p>
            <div class="mt-7">
              <p class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Khám phá dịch vụ khác tại QNSOFT</p>
              <div class="mt-3 flex flex-wrap gap-2">
                            <NuxtLink to="/lap-trinh-web-app" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Lập trình Web App &rarr;</NuxtLink>
            <NuxtLink to="/quang-cao-online" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Quảng cáo Online &rarr;</NuxtLink>
            <NuxtLink to="/content-marketing" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Content Marketing & SEO &rarr;</NuxtLink>
            <NuxtLink to="/cham-soc-website" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Chăm sóc Website &rarr;</NuxtLink>
            <NuxtLink to="/hosting-ten-mien" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Hosting & Tên miền &rarr;</NuxtLink>
              </div>
            </div>
          </div>
          <div class="grid gap-3.5 lg:col-span-7">
                      <details class="faq-item" name="srv-faq" open>
            <summary><span>Website có dễ chỉnh sửa nội dung sau khi bàn giao không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Có. Hệ quản trị tiếng Việt trực quan cho phép bạn thay đổi banner, đăng bài viết, cập nhật giá sản phẩm mà không cần biết lập trình.</div>
          </details>
          <details class="faq-item" name="srv-faq">
            <summary><span>QNSOFT có hỗ trợ thiết kế website song ngữ Việt – Anh không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Có. Chúng tôi đã triển khai nhiều website song ngữ cho doanh nghiệp xuất khẩu nông sản, gỗ nội thất và du lịch quốc tế.</div>
          </details>
          <details class="faq-item" name="srv-faq">
            <summary><span>Tôi chưa có nội dung và hình ảnh thì có làm web được không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">QNSOFT hỗ trợ tư vấn cấu trúc nội dung mẫu và cung cấp dịch vụ Content Marketing viết bài chuẩn SEO đi kèm nếu doanh nghiệp cần.</div>
          </details>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
