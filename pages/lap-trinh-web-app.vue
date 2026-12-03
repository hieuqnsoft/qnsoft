<script setup lang="ts">
import { ref } from 'vue'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

usePageSeo({
  title: 'Lập trình Web App & Phần mềm quản lý doanh nghiệp | QNSOFT',
  description: 'Phát triển ứng dụng Web App, CRM, ERP bám sát quy trình vận hành thực tế của doanh nghiệp, tối ưu tự động hóa và chi phí dài hạn. Hotline 0902 599 444.',
  image: '/assets/projects/tuyphuoc1.png',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Dịch vụ', path: '/dich-vu' }, { name: 'Lập trình Web App', path: '/lap-trinh-web-app' }])
useServiceSchema({ name: 'Dịch vụ Lập trình Web App & Phần mềm quản lý', description: 'Phát triển ứng dụng Web App, CRM, ERP bám sát quy trình vận hành thực tế của doanh nghiệp, tối ưu tự động hóa và chi phí dài hạn. Hotline 0902 599 444.' })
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
            <li aria-current="page" class="font-semibold text-ink">Lập trình Web App</li>
          </ol>
        </nav>
        
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Phát triển phần mềm theo yêu cầu</p>
            <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Lập trình Web App &amp; <span class="text-brand-deep">hệ thống quản trị riêng.</span></h1>
            <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Phát triển ứng dụng trên nền tảng web bám sát quy trình vận hành thực tế của doanh nghiệp, giảm thao tác thủ công và tiết kiệm chi phí quản lý dài hạn.</p>
            
          <div class="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" data-open-consult data-consult-service="lap-trinh-web-app" class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer">
              Nhận báo giá Lập trình Web App
            </button>
            <NuxtLink to="/bang-gia" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
              Xem bảng giá chi tiết
            </NuxtLink>
          </div>
          </div>
          <div class="lg:col-span-5">
          <div class="qn-bento-card-dark rounded-[1.5rem] border border-white/10 p-6 text-white">
            <p class="text-xs font-semibold uppercase tracking-wider text-brand">Tóm tắt hạng mục 02</p>
            <dl class="mt-4 space-y-3.5 border-t border-white/15 pt-4 text-sm">
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Chi phí tham khảo</dt>
                <dd class="tabular-nums font-bold text-brand">Báo giá theo phân hệ</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-white/65">Thời gian triển khai</dt>
                <dd class="font-semibold text-white">Triển khai theo từng giai đoạn</dd>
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
              Điểm khác biệt khi triển khai Lập trình Web App tại QNSOFT.
            </h2>
            <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">May đo đúng quy trình nội bộ</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Xây dựng các luồng duyệt, phân quyền nhân sự và báo cáo đúng cách doanh nghiệp đang vận hành.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Truy cập mọi lúc trên trình duyệt</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Không cần cài đặt phức tạp; hoạt động đồng bộ trên máy tính văn phòng và thiết bị di động.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">Kết nối API đa hệ thống</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Dễ dàng tích hợp Zalo OA, hóa đơn điện tử, đơn vị vận chuyển, website bán hàng hoặc phần mềm kế toán.</p>
          </article>
          <article class="qn-bento-card-light rounded-2xl border border-border p-6">
            <h3 class="text-lg font-bold text-ink">An toàn dữ liệu & mở rộng</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Phân quyền chi tiết theo vai trò, ghi log thao tác và kiến trúc sẵn sàng mở rộng tính năng về sau.</p>
          </article>
            </div>
          </div>

          <div class="qn-glass-card rounded-[1.5rem] border border-border p-6 sm:p-7 lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hạng mục bàn giao</p>
            <h3 class="mt-2 text-xl font-bold text-ink">Những gì doanh nghiệp nhận được</h3>
            <ul class="mt-5 space-y-3.5 border-t border-border pt-5">
                            <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Khảo sát nghiệp vụ & tài liệu đặc tả chức năng (SRS / Wireframe)</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Phân hệ CRM quản lý khách hàng, lịch sử chăm sóc & hợp đồng</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Phân hệ quản lý đơn hàng, tồn kho, công nợ và tiến độ công việc</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Báo cáo thống kê doanh thu, hiệu suất nhân sự theo thời gian thực</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Kiểm thử bảo mật, sao lưu tự động cơ sở dữ liệu định kỳ</span></li>
              <li class="flex items-start gap-3 text-sm text-ink"><span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span><span>Đào tạo sử dụng cho nhân sự & cam kết bảo trì kỹ thuật dài hạn</span></li>
            </ul>
            <div class="mt-6 border-t border-border pt-5">
              <button type="button" data-open-consult data-consult-service="lap-trinh-web-app" class="flex min-h-11 w-full items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer">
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
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Cổng thông tin & Quản lý tài liệu</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Trường THPT số 1 Tuy Phước</h3>
              </div>
            </NuxtLink>
          </article>
          <article class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg">
            <NuxtLink to="/du-an/csi-garden" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/csigarden.png" alt="Dự án Website CSI Garden" width="900" height="900" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Quản lý danh mục & Đăng ký dự án</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Website CSI Garden</h3>
              </div>
            </NuxtLink>
          </article>
          <article class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg">
            <NuxtLink to="/du-an/ga-phu-quy" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-surface">
                <img src="/assets/projects/ga-phu-quy.png" alt="Dự án Gà Phú Quý Đà Nẵng" width="1024" height="1024" loading="lazy" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">Đặt món & Quản lý chi nhánh F&B</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">Gà Phú Quý Đà Nẵng</h3>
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
            <h2 id="srv-faq-heading" class="mt-2 text-[clamp(1.6rem,2.3vw,2.1rem)] font-bold text-ink">Câu hỏi thường gặp về Lập trình Web App</h2>
            <p class="mt-3 text-sm leading-relaxed text-ink-muted">Cần trao đổi chi tiết hơn về giải pháp hoặc tích hợp nhiều dịch vụ cùng lúc? Gọi trực tiếp <a href="tel:0902599444" class="tabular-nums font-semibold text-brand-deep hover:underline">0902 599 444</a>.</p>
            <div class="mt-7">
              <p class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Khám phá dịch vụ khác tại QNSOFT</p>
              <div class="mt-3 flex flex-wrap gap-2">
                            <NuxtLink to="/thiet-ke-website" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Thiết kế Website &rarr;</NuxtLink>
            <NuxtLink to="/quang-cao-online" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Quảng cáo Online &rarr;</NuxtLink>
            <NuxtLink to="/content-marketing" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Content Marketing & SEO &rarr;</NuxtLink>
            <NuxtLink to="/cham-soc-website" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Chăm sóc Website &rarr;</NuxtLink>
            <NuxtLink to="/hosting-ten-mien" class="qn-glass-card rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep">Hosting & Tên miền &rarr;</NuxtLink>
              </div>
            </div>
          </div>
          <div class="grid gap-3.5 lg:col-span-7">
                      <details class="faq-item" name="srv-faq" open>
            <summary><span>Doanh nghiệp nhỏ có nên lập trình Web App riêng không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Nếu phần mềm đóng gói khiến nhân sự phải nhập liệu lặp lại nhiều lần hoặc thiếu báo cáo đặc thù, một Web App tinh gọn theo đúng nghiệp vụ sẽ tiết kiệm rất nhiều thời gian và chi phí thuê bao hàng năm.</div>
          </details>
          <details class="faq-item" name="srv-faq">
            <summary><span>Dữ liệu doanh nghiệp được lưu trữ ở đâu?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Dữ liệu có thể đặt trên máy chủ Cloud riêng đứng tên doanh nghiệp, có cơ chế mã hóa kết nối SSL và sao lưu tự động mỗi ngày.</div>
          </details>
          <details class="faq-item" name="srv-faq">
            <summary><span>QNSOFT có bảo trì khi doanh nghiệp thay đổi quy trình không?</span><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer">Có. Chúng tôi hỗ trợ bảo hành và nâng cấp mô-đun mới theo giai đoạn phát triển của doanh nghiệp.</div>
          </details>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
