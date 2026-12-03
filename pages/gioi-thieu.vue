<script setup lang="ts">
import { ref } from 'vue'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

usePageSeo({
  title: 'Giới thiệu Công ty TNHH Công nghệ QNSOFT',
  description: 'Tìm hiểu Công ty TNHH Công nghệ QNSOFT (MST 4101597485) tại Quy Nhơn — hơn 300+ dự án website chuẩn SEO, Web App và giải pháp số cho doanh nghiệp.',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Giới thiệu', path: '/gioi-thieu' }])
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
            <li aria-current="page" class="font-semibold text-ink">Giới thiệu</li>
          </ol>
        </nav>
        
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Về Công ty TNHH Công nghệ QNSOFT</p>
            <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Đối tác công nghệ đồng hành cùng <span class="text-brand-deep">doanh nghiệp số.</span></h1>
            <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Đặt trụ sở tại TP. Quy Nhơn, Bình Định, QNSOFT chuyên thiết kế website chuẩn SEO, lập trình Web App theo yêu cầu và triển khai giải pháp tăng trưởng trực tuyến cho hơn 300+ doanh nghiệp trên toàn quốc.</p>
            
      <div class="mt-7 flex flex-wrap items-center gap-3">
        <button type="button" data-open-consult class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer">
          Đặt lịch tư vấn trực tiếp
        </button>
        <NuxtLink to="/ho-so-nang-luc" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
          Xem Hồ sơ năng lực Online &rarr;
        </NuxtLink>
        <NuxtLink to="/du-an" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
          Xem dự án đã thực hiện
        </NuxtLink>
      </div>
          </div>
          <div class="lg:col-span-5">
      <div class="qn-glass-card rounded-[1.5rem] border border-white/90 p-6">
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Thông tin pháp lý</p>
        <h2 class="mt-2 text-lg font-bold text-ink">CÔNG TY TNHH CÔNG NGHỆ QNSOFT</h2>
        <dl class="mt-4 space-y-3 border-t border-border pt-4 text-sm">
          <div class="flex justify-between gap-4">
            <dt class="text-ink-muted">Mã số thuế</dt>
            <dd class="tabular-nums font-semibold text-ink">4101597485</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-ink-muted">Trụ sở</dt>
            <dd class="text-right font-medium text-ink">182 Hai Bà Trưng, TP. Quy Nhơn, Bình Định</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-ink-muted">Hotline / Zalo</dt>
            <dd class="tabular-nums font-semibold text-brand-deep"><a href="tel:0902599444" class="hover:underline">0902 599 444</a></dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-ink-muted">Email</dt>
            <dd class="font-medium text-ink"><a href="mailto:info@thietkewebquynhon.com" class="hover:text-brand-deep hover:underline">info@thietkewebquynhon.com</a></dd>
          </div>
        </dl>
      </div></div>
        </div>
      </div>
    </section>
    <!-- Verified Milestones & Core Values -->
    <section class="qn-bento-section py-16 sm:py-20" aria-labelledby="about-values-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div class="lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Định hướng phát triển</p>
            <h2 id="about-values-heading" class="mt-2.5 text-[clamp(1.75rem,2.7vw,2.4rem)] font-bold leading-tight tracking-[-0.025em] text-ink">
              Kết nối tương lai số bằng nền tảng kỹ thuật bền vững.
            </h2>
            <p class="mt-4 text-base leading-relaxed text-ink-muted">
              Với khẩu hiệu <strong>Connecting The Future</strong>, QNSOFT không chỉ bàn giao một giao diện đẹp mà tập trung giải quyết bài toán kinh doanh thực tế: tốc độ truy cập, khả năng xuất hiện trên Google, quy trình quản trị gọn nhẹ và sự đồng hành dài lâu.
            </p>
            <dl class="mt-8 grid grid-cols-2 gap-4">
              <div class="qn-glass-card rounded-2xl border border-border p-5">
                <dt class="text-xs text-ink-muted">Dự án đã bàn giao</dt>
                <dd class="mt-1.5 tabular-nums text-3xl font-extrabold text-ink">300<span class="text-brand-deep">+</span></dd>
              </div>
              <div class="qn-glass-card rounded-2xl border border-border p-5">
                <dt class="text-xs text-ink-muted">Kênh hỗ trợ kỹ thuật</dt>
                <dd class="mt-1.5 tabular-nums text-3xl font-extrabold text-ink">24<span class="text-brand-deep">/7</span></dd>
              </div>
            </dl>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <article class="qn-bento-card-light rounded-2xl border border-border p-6">
              <span class="tabular-nums text-xs font-semibold text-brand-deep">01 · THIẾT KẾ ĐỘC QUYỀN</span>
              <h3 class="mt-2.5 text-lg font-bold text-ink">Chuẩn nhận diện thương hiệu</h3>
              <p class="mt-2 text-sm leading-relaxed text-ink-muted">Mỗi dự án được tư vấn bố cục, màu sắc và cấu trúc nội dung riêng theo đặc thù ngành nghề, tránh rập khuôn.</p>
            </article>
            <article class="qn-bento-card-light rounded-2xl border border-border p-6">
              <span class="tabular-nums text-xs font-semibold text-brand-deep">02 · KỸ THUẬT CHUẨN SEO</span>
              <h3 class="mt-2.5 text-lg font-bold text-ink">Tối ưu tốc độ &amp; Core Web Vitals</h3>
              <p class="mt-2 text-sm leading-relaxed text-ink-muted">Mã nguồn gọn nhẹ, cấu trúc thẻ ngữ nghĩa chuẩn Google, hiển thị mượt trên di động, máy tính bảng và desktop.</p>
            </article>
            <article class="qn-bento-card-light rounded-2xl border border-border p-6">
              <span class="tabular-nums text-xs font-semibold text-brand-deep">03 · MỞ RỘNG LINH HOẠT</span>
              <h3 class="mt-2.5 text-lg font-bold text-ink">Sẵn sàng nâng cấp Web App</h3>
              <p class="mt-2 text-sm leading-relaxed text-ink-muted">Hệ thống dễ dàng mở rộng thêm phân hệ quản lý bán hàng, CRM, đặt lịch hoặc tích hợp đa kênh khi doanh nghiệp lớn mạnh.</p>
            </article>
            <article class="qn-bento-card-dark rounded-2xl border border-white/10 p-6 text-white">
              <span class="tabular-nums text-xs font-semibold text-brand">04 · ĐỒNG HÀNH DÀI LÂU</span>
              <h3 class="mt-2.5 text-lg font-bold text-white">Hỗ trợ nhanh 24/7 sau bàn giao</h3>
              <p class="mt-2 text-sm leading-relaxed text-white/75">Đội ngũ kỹ thuật tại Quy Nhơn luôn sẵn sàng hướng dẫn quản trị, sao lưu dữ liệu và xử lý phát sinh kịp thời.</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- 5-Step Corporate Delivery Workflow -->
    <section class="qn-directory-bg border-y border-border py-16 sm:py-20" aria-labelledby="process-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Quy trình làm việc</p>
          <h2 id="process-heading" class="mt-2.5 text-[clamp(1.75rem,2.7vw,2.35rem)] font-bold tracking-[-0.025em] text-ink">
            5 bước triển khai rõ ràng, minh bạch tiến độ.
          </h2>
        </div>

        <ol class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <li class="qn-glass-card rounded-2xl border border-white/90 p-5">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft tabular-nums text-sm font-bold text-brand-deep">01</span>
            <h3 class="mt-4 text-base font-bold text-ink">Khảo sát &amp; Tư vấn</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Tiếp nhận mục tiêu kinh doanh, phân tích ngành hàng và đề xuất giải pháp kèm báo giá chi tiết.</p>
          </li>
          <li class="qn-glass-card rounded-2xl border border-white/90 p-5">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft tabular-nums text-sm font-bold text-brand-deep">02</span>
            <h3 class="mt-4 text-base font-bold text-ink">Kiến trúc &amp; Giao diện</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Xây dựng sơ đồ trang multipage, thiết kế giao diện mẫu trực quan để khách hàng duyệt trước khi lập trình.</p>
          </li>
          <li class="qn-glass-card rounded-2xl border border-white/90 p-5">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft tabular-nums text-sm font-bold text-brand-deep">03</span>
            <h3 class="mt-4 text-base font-bold text-ink">Lập trình &amp; Tối ưu SEO</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Phát triển tính năng, tích hợp trang quản trị dễ dùng, tối ưu tốc độ tải và chuẩn hóa cấu trúc SEO on-page.</p>
          </li>
          <li class="qn-glass-card rounded-2xl border border-white/90 p-5">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft tabular-nums text-sm font-bold text-brand-deep">04</span>
            <h3 class="mt-4 text-base font-bold text-ink">Kiểm thử &amp; Bàn giao</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Kiểm tra hiển thị trên đa thiết bị, cấu hình tên miền, bảo mật SSL và hướng dẫn nhân sự vận hành.</p>
          </li>
          <li class="qn-glass-card rounded-2xl border border-white/90 p-5">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft tabular-nums text-sm font-bold text-brand-deep">05</span>
            <h3 class="mt-4 text-base font-bold text-ink">Bảo hành &amp; Tăng trưởng</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">Bảo trì định kỳ, đồng hành triển khai Content SEO và quảng cáo trực tuyến khi doanh nghiệp cần mở rộng.</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Verified Testimonials -->
    <section class="qn-reviews-bg py-16 sm:py-20" aria-labelledby="about-reviews-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Khách hàng nói về QNSOFT</p>
            <h2 id="about-reviews-heading" class="mt-2 text-[clamp(1.65rem,2.5vw,2.25rem)] font-bold tracking-[-0.025em] text-ink">
              Uy tín được khẳng định qua từng dự án thực tế.
            </h2>
          </div>
          <NuxtLink to="/chinh-sach/quy-trinh-trien-khai" class="text-sm font-semibold text-brand-deep hover:underline">Xem chi tiết quy trình bàn giao &rarr;</NuxtLink>
        </div>
        <div class="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <figure class="qn-glass-card flex flex-col justify-between rounded-2xl border border-border p-6">
            <blockquote class="text-sm leading-relaxed text-ink"><p>&ldquo;Chúng tôi sử dụng dịch vụ thiết kế website trọn gói bên QNSOFT và rất hài lòng với website mình sở hữu. Giao diện dễ dùng, đội ngũ hỗ trợ rất nhanh khi cần cập nhật.&rdquo;</p></blockquote>
            <figcaption class="mt-5 border-t border-border pt-4 text-sm font-bold text-ink">CEO Alo Travel <span class="block text-xs font-normal text-ink-muted">Thiết kế Website trọn gói</span></figcaption>
          </figure>
          <figure class="qn-glass-card flex flex-col justify-between rounded-2xl border border-border p-6">
            <blockquote class="text-sm leading-relaxed text-ink"><p>&ldquo;Các mẫu web bên QNSOFT rất đẹp và chuyên nghiệp. Từ khâu lên ý tưởng đến lúc hoàn thiện đều rõ ràng, tôi cảm thấy cực kỳ hài lòng với dịch vụ của QNSOFT.&rdquo;</p></blockquote>
            <figcaption class="mt-5 border-t border-border pt-4 text-sm font-bold text-ink">Giám đốc Lâm Phát Land <span class="block text-xs font-normal text-ink-muted">Website Bất động sản</span></figcaption>
          </figure>
          <figure class="qn-glass-card flex flex-col justify-between rounded-2xl border border-border p-6">
            <blockquote class="text-sm leading-relaxed text-ink"><p>&ldquo;Tôi đã so sánh với nhiều ứng dụng khác nhưng giải pháp do QNSOFT phát triển đáp ứng rất nhiều yêu cầu thực tế, hoạt động nhanh và nhân sự dễ dàng sử dụng.&rdquo;</p></blockquote>
            <figcaption class="mt-5 border-t border-border pt-4 text-sm font-bold text-ink">Trưởng phòng Marketing KTA <span class="block text-xs font-normal text-ink-muted">Lập trình Web App</span></figcaption>
          </figure>
        </div>
      </div>
    </section>
  </div>
</template>
