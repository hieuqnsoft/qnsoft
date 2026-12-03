<script setup lang="ts">
import { ref } from 'vue'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

usePageSeo({
  title: 'Quảng cáo Online đa kênh Google & Facebook Ads | QNSOFT',
  description: 'Triển khai quảng cáo Google Ads, Facebook Ads tiếp cận đúng khách hàng mục tiêu, tối ưu chi phí theo dữ liệu chuyển đổi thực tế. Hotline 0902 599 444.',
  image: '/assets/projects/awafood.png',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Dịch vụ', path: '/dich-vu' }, { name: 'Quảng cáo Online', path: '/quang-cao-online' }])
useServiceSchema({ name: 'Dịch vụ Quảng cáo Online đa kênh', description: 'Triển khai quảng cáo Google Ads, Facebook Ads tiếp cận đúng khách hàng mục tiêu, tối ưu chi phí theo dữ liệu chuyển đổi thực tế. Hotline 0902 599 444.' })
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
            <li aria-current="page" class="font-semibold text-ink">Quảng cáo Online</li>
          </ol>
        </nav>
        
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Tăng trưởng khách hàng mục tiêu</p>
            <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Quảng cáo Google, Facebook &amp; <span class="text-brand-deep">TikTok Ads hiệu quả.</span></h1>
            <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Tiếp cận đúng khách hàng đang có nhu cầu tìm kiếm sản phẩm và dịch vụ của bạn, tối ưu ngân sách quảng cáo dựa trên dữ liệu chuyển đổi thực tế.</p>
            
          <div class="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" data-open-consult data-consult-service="quang-cao-online" class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer">
              Nhận báo giá Quảng cáo Online
            </button>
            <NuxtLink to="/bang-gia" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
              Xem bảng giá chi tiết
            </NuxtLink>
          </div>
          </div>
          <div class="lg:col-span-5">
          <div class="qn-bento-card-dark rounded-[1.5rem] border border-white/10 p-6 text-white">
            <p class="text-xs font-semibold uppercase tracking-wider text-brand">Tóm tắt hạng mục 03</p>
            <dl class="mt-4 space-y-3.5 border-t border-white/15 pt-4 text-sm">
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Chi phí tham khảo</dt>
                <dd class="tabular-nums font-bold text-brand">Linh hoạt theo ngân sách</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Thời gian triển khai</dt>
                <dd class="font-semibold text-white">Khởi chạy trong 24 – 48 giờ</dd>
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
              Điểm khác biệt khi triển khai Quảng cáo Online tại QNSOFT.
            </h2>
            <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Google Search & Display Ads</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Xuất hiện ngay khi khách hàng chủ động tìm kiếm dịch vụ, tối ưu điểm chất lượng từ khóa và trang đích.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Facebook & TikTok Ads</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Xây dựng nội dung hình ảnh/video thu hút, tiếp cận đúng tệp khách hàng theo khu vực và sở thích.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Đo lường chuyển đổi chuẩn xác</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Gắn mã theo dõi cuộc gọi, Zalo, form đăng ký và đơn hàng để biết chính xác kênh nào mang lại doanh thu.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Báo cáo định kỳ minh bạch</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Cập nhật số liệu hiển thị, lượt nhấp, chi phí mỗi khách hàng tiềm năng và đề xuất tối ưu liên tục.</p>
          </article>
            </div>
          </div>

          <div class="qn-glass-card rounded-[1.5rem] border border-border p-6 sm:p-7 lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hạng mục bàn giao</p>
            <h3 class="mt-2 text-xl font-bold text-ink">Những gì doanh nghiệp nhận được</h3>
            <ul class="mt-5 space-y-3.5 border-t border-border pt-5">
                            <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Nghiên cứu bộ từ khóa mua hàng & phân tích đối thủ cạnh tranh</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Tối ưu trang đích website để tăng tỷ lệ khách để lại thông tin</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Thiết lập tài khoản, chiến dịch và cấu trúc nhóm quảng cáo chuẩn</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Cài đặt Conversion Tracking (GA4, Google Ads, Meta Pixel, TikTok Pixel)</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Theo dõi, loại trừ từ khóa rác và tối ưu giá thầu hàng tuần</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Báo cáo hiệu quả chiến dịch định kỳ minh bạch, dễ đối chiếu</span></li>
            </ul>
            <div class="mt-6 border-t border-border pt-5">
              <button type="button" data-open-consult data-consult-service="quang-cao-online" class="flex min-h-11 w-full items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer">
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
            <NuxtLink to="/du-an/golden-life-travel" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/goldenlife.png" alt="Dự án Golden Life Travel" width="900" height="900" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Quảng cáo tìm kiếm tour du lịch</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Golden Life Travel</h3>
              </div>
            </NuxtLink>
          </article>
          <article class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg">
            <NuxtLink to="/du-an/ga-phu-quy" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/ga-phu-quy.png" alt="Dự án Gà Phú Quý Đà Nẵng" width="1024" height="1024" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Quảng cáo địa phương ngành F&B</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Gà Phú Quý Đà Nẵng</h3>
              </div>
            </NuxtLink>
          </article>
          <article class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg">
            <NuxtLink to="/du-an/csi-garden" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/csigarden.png" alt="Dự án Website CSI Garden" width="900" height="900" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Thu hút khách đăng ký dự án</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Website CSI Garden</h3>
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
            <h2 id="srv-faq-heading" class="mt-2 text-[clamp(1.6rem,2.3vw,2.1rem)] font-bold text-ink">Câu hỏi thường gặp về Quảng cáo Online</h2>
            <p class="mt-3 text-sm leading-relaxed text-ink-muted">Cần trao đổi chi tiết hơn về giải pháp hoặc tích hợp nhiều dịch vụ cùng lúc? Gọi trực tiếp <a href="tel:0902599444" class="tabular-nums font-semibold text-brand-deep hover:underline">0902 599 444</a>.</p>
            <div class="mt-7">
              <p class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Khám phá dịch vụ khác tại QNSOFT</p>
              <div class="mt-3 flex flex-wrap gap-2">
                            <NuxtLink to="/thiet-ke-website" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Thiết kế Website &rarr;</NuxtLink>
            <NuxtLink to="/lap-trinh-web-app" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Lập trình Web App &rarr;</NuxtLink>
            <NuxtLink to="/content-marketing" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Content Marketing & SEO &rarr;</NuxtLink>
            <NuxtLink to="/cham-soc-website" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Chăm sóc Website &rarr;</NuxtLink>
            <NuxtLink to="/hosting-ten-mien" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Hosting & Tên miền &rarr;</NuxtLink>
              </div>
            </div>
          </div>
          <div class="grid gap-3.5 lg:col-span-7">
                      <details class="faq-item" name="srv-faq" open>
            <summary><span>Ngân sách tối thiểu để chạy quảng cáo là bao nhiêu?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Ngân sách phụ thuộc ngành hàng và khu vực mục tiêu. QNSOFT sẽ phân tích lượng tìm kiếm thực tế và tư vấn mức ngân sách thử nghiệm hợp lý trước khi mở rộng.</div>
          </details>
          <details class="faq-item" name="srv-faq">
            <summary><span>Tôi có thể xem trực tiếp số liệu chi tiêu quảng cáo không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Có. Mọi số liệu chi phí và chuyển đổi đều minh bạch, báo cáo định kỳ rõ ràng theo tuần hoặc tháng.</div>
          </details>
          <details class="faq-item" name="srv-faq">
            <summary><span>Chạy quảng cáo có cần website trước không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Với Google Search Ads, sở hữu một website tốc độ nhanh và nội dung rõ ràng sẽ giúp tăng tỷ lệ chốt đơn và giảm chi phí mỗi lượt nhấp đáng kể.</div>
          </details>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
