<script setup lang="ts">
import { ref } from 'vue'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

usePageSeo({
  title: 'Chăm sóc & Bảo trì Website trọn gói 24/7 | QNSOFT',
  description: 'Giám sát uptime, sao lưu định kỳ, cập nhật nội dung và bảo mật chống mã độc toàn diện cho website doanh nghiệp. Liên hệ QNSOFT — Hotline 0902 599 444.',
  image: '/assets/projects/daithanh.png',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Dịch vụ', path: '/dich-vu' }, { name: 'Chăm sóc Website', path: '/cham-soc-website' }])
useServiceSchema({ name: 'Dịch vụ Chăm sóc & Bảo trì Website', description: 'Giám sát uptime, sao lưu định kỳ, cập nhật nội dung và bảo mật chống mã độc toàn diện cho website doanh nghiệp. Liên hệ QNSOFT — Hotline 0902 599 444.' })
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
            <li aria-current="page" class="font-semibold text-ink">Chăm sóc Website</li>
          </ol>
        </nav>
        
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Vận hành ổn định & bảo mật 24/7</p>
            <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Chăm sóc, bảo mật &amp; <span class="text-brand-deep">vận hành website trọn gói.</span></h1>
            <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Giải phóng đội ngũ của bạn khỏi nỗi lo kỹ thuật: QNSOFT giám sát hoạt động, sao lưu dữ liệu định kỳ, cập nhật nội dung và bảo vệ website khỏi mã độc.</p>
            
          <div class="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" data-open-consult data-consult-service="cham-soc-website" class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer">
              Nhận báo giá Chăm sóc Website
            </button>
            <NuxtLink to="/bang-gia" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
              Xem bảng giá chi tiết
            </NuxtLink>
          </div>
          </div>
          <div class="lg:col-span-5">
          <div class="qn-bento-card-dark rounded-[1.5rem] border border-white/10 p-6 text-white">
            <p class="text-xs font-semibold uppercase tracking-wider text-brand">Tóm tắt hạng mục 05</p>
            <dl class="mt-4 space-y-3.5 border-t border-white/15 pt-4 text-sm">
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Chi phí tham khảo</dt>
                <dd class="tabular-nums font-bold text-brand">Gói chăm sóc theo tháng / năm</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Thời gian triển khai</dt>
                <dd class="font-semibold text-white">Giám sát liên tục 24/7</dd>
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
              Điểm khác biệt khi triển khai Chăm sóc Website tại QNSOFT.
            </h2>
            <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Sao lưu dữ liệu tự động</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Backup mã nguồn và cơ sở dữ liệu định kỳ để sẵn sàng khôi phục nhanh khi có sự cố ngoài ý muốn.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Cập nhật bảo mật & vá lỗi</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Kiểm tra phiên bản hệ thống, chứng chỉ SSL, ngăn chặn mã độc và tấn công spam form.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Cập nhật tin tức & sản phẩm</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Hỗ trợ đăng bài mới, thay banner khuyến mãi, chỉnh sửa thông tin liên hệ theo yêu cầu doanh nghiệp.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Tối ưu tốc độ định kỳ</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Dọn dẹp dữ liệu rác, nén ảnh mới tải lên và kiểm tra liên kết hỏng giữ trải nghiệm luôn mượt mà.</p>
          </article>
            </div>
          </div>

          <div class="qn-glass-card rounded-[1.5rem] border border-border p-6 sm:p-7 lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hạng mục bàn giao</p>
            <h3 class="mt-2 text-xl font-bold text-ink">Những gì doanh nghiệp nhận được</h3>
            <ul class="mt-5 space-y-3.5 border-t border-border pt-5">
                            <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Giám sát trạng thái hoạt động (Uptime Monitoring) liên tục</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Sao lưu dữ liệu định kỳ hàng tuần / hàng tháng lưu trữ an toàn</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Kiểm tra & gia hạn chứng chỉ bảo mật SSL, chống mã độc</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Hỗ trợ cập nhật bài viết, hình ảnh, sản phẩm và banner theo gói</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Khắc phục sự cố hiển thị, lỗi form liên hệ hoặc lỗi máy chủ</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Báo cáo tình trạng vận hành và các hạng mục đã thực hiện hàng tháng</span></li>
            </ul>
            <div class="mt-6 border-t border-border pt-5">
              <button type="button" data-open-consult data-consult-service="cham-soc-website" class="flex min-h-11 w-full items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer">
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
            <NuxtLink to="/du-an/thpt-so-1-tuy-phuoc" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/tuyphuoc1.png" alt="Dự án Trường THPT số 1 Tuy Phước" width="900" height="900" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Vận hành ổn định cổng thông tin trường học</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Trường THPT số 1 Tuy Phước</h3>
              </div>
            </NuxtLink>
          </article>
          <article class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg">
            <NuxtLink to="/du-an/awafood-jsc" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/awafood.png" alt="Dự án Awafood JSC" width="1024" height="1024" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Bảo trì định kỳ & cập nhật thông tin xuất khẩu</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Awafood JSC</h3>
              </div>
            </NuxtLink>
          </article>
          <article class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg">
            <NuxtLink to="/du-an/dai-thanh-furniture" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/daithanh.png" alt="Dự án Đại Thành Furniture" width="900" height="900" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Chăm sóc danh mục sản phẩm mới</span>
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
            <h2 id="srv-faq-heading" class="mt-2 text-[clamp(1.6rem,2.3vw,2.1rem)] font-bold text-ink">Câu hỏi thường gặp về Chăm sóc Website</h2>
            <p class="mt-3 text-sm leading-relaxed text-ink-muted">Cần trao đổi chi tiết hơn về giải pháp hoặc tích hợp nhiều dịch vụ cùng lúc? Gọi trực tiếp <a href="tel:0902599444" class="tabular-nums font-semibold text-brand-deep hover:underline">0902 599 444</a>.</p>
            <div class="mt-7">
              <p class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Khám phá dịch vụ khác tại QNSOFT</p>
              <div class="mt-3 flex flex-wrap gap-2">
                            <NuxtLink to="/thiet-ke-website" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Thiết kế Website &rarr;</NuxtLink>
            <NuxtLink to="/lap-trinh-web-app" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Lập trình Web App &rarr;</NuxtLink>
            <NuxtLink to="/quang-cao-online" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Quảng cáo Online &rarr;</NuxtLink>
            <NuxtLink to="/content-marketing" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Content Marketing & SEO &rarr;</NuxtLink>
            <NuxtLink to="/hosting-ten-mien" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Hosting & Tên miền &rarr;</NuxtLink>
              </div>
            </div>
          </div>
          <div class="grid gap-3.5 lg:col-span-7">
                      <details class="faq-item" name="srv-faq" open>
            <summary><span>Website không phải do QNSOFT thiết kế có đăng ký gói chăm sóc được không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Có. Kỹ thuật viên QNSOFT sẽ kiểm tra mã nguồn và hạ tầng hiện tại miễn phí trước khi đề xuất phương án bảo trì phù hợp.</div>
          </details>
          <details class="faq-item" name="srv-faq">
            <summary><span>Khi website gặp lỗi đột xuất thì thời gian phản hồi là bao lâu?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Kênh Hotline/Zalo 0902 599 444 tiếp nhận 24/7 và ưu tiên xử lý các lỗi ảnh hưởng trực tiếp đến truy cập trong thời gian nhanh nhất.</div>
          </details>
          <details class="faq-item" name="srv-faq">
            <summary><span>Tôi có thể kết hợp gói chăm sóc kỹ thuật với viết bài SEO không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Có, gói kết hợp giúp tiết kiệm chi phí hơn so với thuê rời từng dịch vụ và bảo đảm tính đồng bộ cho toàn website.</div>
          </details>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
