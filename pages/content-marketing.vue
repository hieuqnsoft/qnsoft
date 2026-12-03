<script setup lang="ts">
import { ref } from 'vue'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

usePageSeo({
  title: 'Content Marketing & SEO Tổng thể bền vững | QNSOFT',
  description: 'Biên tập bài viết chuẩn SEO chuyên sâu, tối ưu cấu trúc nội dung giúp website tăng trưởng lưu lượng tìm kiếm tự nhiên bền vững. Hotline 0902 599 444.',
  image: '/assets/projects/csigarden.png',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Dịch vụ', path: '/dich-vu' }, { name: 'Content Marketing', path: '/content-marketing' }])
useServiceSchema({ name: 'Dịch vụ Content Marketing & SEO Tổng thể', description: 'Biên tập bài viết chuẩn SEO chuyên sâu, tối ưu cấu trúc nội dung giúp website tăng trưởng lưu lượng tìm kiếm tự nhiên bền vững. Hotline 0902 599 444.' })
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
            <li aria-current="page" class="font-semibold text-ink">Content Marketing & SEO</li>
          </ol>
        </nav>
        
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Tăng trưởng tìm kiếm bền vững</p>
            <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Content Marketing &amp; <span class="text-brand-deep">SEO nâng hạng Google.</span></h1>
            <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Biên tập bài viết chuyên sâu, tối ưu cấu trúc nội dung và chăm sóc website định kỳ giúp thương hiệu thu hút lưu lượng tìm kiếm tự nhiên ổn định lâu dài.</p>
            
          <div class="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" data-open-consult data-consult-service="content-marketing" class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer">
              Nhận báo giá Content Marketing & SEO
            </button>
            <NuxtLink to="/bang-gia" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
              Xem bảng giá chi tiết
            </NuxtLink>
          </div>
          </div>
          <div class="lg:col-span-5">
          <div class="qn-bento-card-dark rounded-[1.5rem] border border-white/10 p-6 text-white">
            <p class="text-xs font-semibold uppercase tracking-wider text-brand">Tóm tắt hạng mục 04</p>
            <dl class="mt-4 space-y-3.5 border-t border-white/15 pt-4 text-sm">
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Chi phí tham khảo</dt>
                <dd class="tabular-nums font-bold text-brand">Gói tháng linh hoạt</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Thời gian triển khai</dt>
                <dd class="font-semibold text-white">Triển khai đều đặn hàng tuần</dd>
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
              Điểm khác biệt khi triển khai Content Marketing & SEO tại QNSOFT.
            </h2>
            <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Nghiên cứu bộ từ khóa ngành</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Phân loại từ khóa thông tin và từ khóa dịch vụ để xây dựng lộ trình bài viết mang về khách hàng thực.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Nội dung chuẩn SEO & đúng giọng điệu</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Bài viết mạch lạc, hữu ích cho người đọc, chuẩn cấu trúc heading, internal link và tối ưu hình ảnh.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Tối ưu SEO On-page toàn site</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Rà soát thẻ title, meta description, tốc độ tải trang, cấu trúc URL và lỗi lập chỉ mục trên Search Console.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Xây dựng uy tín thương hiệu</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Nội dung chuyên môn sâu giúp khách hàng tin tưởng năng lực doanh nghiệp trước khi nhấc máy liên hệ.</p>
          </article>
            </div>
          </div>

          <div class="qn-glass-card rounded-[1.5rem] border border-border p-6 sm:p-7 lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hạng mục bàn giao</p>
            <h3 class="mt-2 text-xl font-bold text-ink">Những gì doanh nghiệp nhận được</h3>
            <ul class="mt-5 space-y-3.5 border-t border-border pt-5">
                            <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Lập kế hoạch bộ từ khóa và lịch biên tập bài viết theo tháng</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Viết bài chuẩn SEO (100% nội dung mới, có kiểm duyệt chất lượng)</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Thiết kế hình ảnh minh họa đồng bộ nhận diện thương hiệu</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Đăng tải, tối ưu thẻ meta, liên kết nội bộ và gửi lập chỉ mục Google</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Kiểm tra sức khỏe SEO kỹ thuật trên Google Search Console định kỳ</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Báo cáo thứ hạng từ khóa và lưu lượng truy cập tự nhiên hàng tháng</span></li>
            </ul>
            <div class="mt-6 border-t border-border pt-5">
              <button type="button" data-open-consult data-consult-service="content-marketing" class="flex min-h-11 w-full items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer">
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
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Nội dung sản phẩm & tin ngành xuất khẩu</span>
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
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Tối ưu danh mục nội thất chuẩn SEO</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Đại Thành Furniture</h3>
              </div>
            </NuxtLink>
          </article>
          <article class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg">
            <NuxtLink to="/du-an/golden-life-travel" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/goldenlife.png" alt="Dự án Golden Life Travel" width="900" height="900" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Cẩm nang du lịch Quy Nhơn chuẩn SEO</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Golden Life Travel</h3>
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
            <h2 id="srv-faq-heading" class="mt-2 text-[clamp(1.6rem,2.3vw,2.1rem)] font-bold text-ink">Câu hỏi thường gặp về Content Marketing & SEO</h2>
            <p class="mt-3 text-sm leading-relaxed text-ink-muted">Cần trao đổi chi tiết hơn về giải pháp hoặc tích hợp nhiều dịch vụ cùng lúc? Gọi trực tiếp <a href="tel:0902599444" class="tabular-nums font-semibold text-brand-deep hover:underline">0902 599 444</a>.</p>
            <div class="mt-7">
              <p class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Khám phá dịch vụ khác tại QNSOFT</p>
              <div class="mt-3 flex flex-wrap gap-2">
                            <NuxtLink to="/thiet-ke-website" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Thiết kế Website &rarr;</NuxtLink>
            <NuxtLink to="/lap-trinh-web-app" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Lập trình Web App &rarr;</NuxtLink>
            <NuxtLink to="/quang-cao-online" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Quảng cáo Online &rarr;</NuxtLink>
            <NuxtLink to="/cham-soc-website" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Chăm sóc Website &rarr;</NuxtLink>
            <NuxtLink to="/hosting-ten-mien" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Hosting & Tên miền &rarr;</NuxtLink>
              </div>
            </div>
          </div>
          <div class="grid gap-3.5 lg:col-span-7">
                      <details class="faq-item" name="srv-faq" open>
            <summary><span>Bao lâu thì bài viết chuẩn SEO bắt đầu có lưu lượng từ Google?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Các từ khóa ngách địa phương thường ghi nhận hiển thị sau 4–8 tuần; với nhóm từ khóa cạnh tranh cao cần duy trì đều đặn từ 3–6 tháng để đạt thứ hạng ổn định.</div>
          </details>
          <details class="faq-item" name="srv-faq">
            <summary><span>QNSOFT có nhận viết bài cho website đã thiết kế sẵn không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Có. Chúng tôi kiểm tra tổng thể cấu trúc kỹ thuật website hiện tại và triển khai kế hoạch biên tập nội dung ngay trên hệ thống của bạn.</div>
          </details>
          <details class="faq-item" name="srv-faq">
            <summary><span>Doanh nghiệp có được duyệt bài trước khi đăng không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Mọi bài viết đều gửi duyệt nội dung chuyên môn và thông điệp thương hiệu trước khi xuất bản chính thức.</div>
          </details>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
