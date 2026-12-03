<script setup lang="ts">
import { ref } from 'vue'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

usePageSeo({
  title: 'Bảng giá Thiết kế Website & Web App Trọn Gói | QNSOFT',
  description: 'Bảng giá thiết kế website minh bạch tại QNSOFT: Gói Cơ Bản 6 triệu, Web Chuyên Nghiệp 9 triệu và Web App theo yêu cầu. Bảo hành 24/7, xuất VAT.',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Bảng giá', path: '/bang-gia' }])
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
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Chi phí triển khai minh bạch</p>
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Chọn gói website <span class="text-brand-deep">phù hợp quy mô</span> doanh nghiệp.</h1>
          <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Báo giá rõ ràng theo từng hạng mục, không phát sinh chi phí ẩn. Mọi gói đều bảo đảm chuẩn SEO on-page, hiển thị tốt trên mọi thiết bị và hỗ trợ kỹ thuật 24/7.</p>
          
        </div>
      </div>
    </section>
    <!-- 3 Verified Pricing Packages -->
    <section class="qn-bento-section py-14 sm:py-20" aria-labelledby="pricing-tiers-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <h2 id="pricing-tiers-heading" class="sr-only">Các gói thiết kế website QNSOFT</h2>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          <!-- Tier 1: Cơ bản -->
          <article class="qn-bento-card-light flex flex-col justify-between rounded-[1.5rem] border border-border p-7">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Khởi đầu tinh gọn</p>
              <h3 class="mt-2 text-xl font-bold text-ink">Gói Website Cơ Bản</h3>
              <p class="mt-1.5 text-sm text-ink-muted">Phù hợp với công ty nhỏ, cửa hàng và startup mới thành lập.</p>
              <p class="mt-6 flex items-baseline gap-1.5">
                <span class="tabular-nums text-4xl font-extrabold tracking-tight text-ink">6 triệu</span>
                <span class="text-sm text-ink-muted">/ trọn gói</span>
              </p>
              <ul class="mt-6 space-y-3 border-t border-border pt-6 text-sm text-ink">
                <li>Giao diện hiện đại tùy chỉnh màu sắc theo thương hiệu</li>
                <li>Tương thích chuẩn trên điện thoại, máy tính bảng &amp; PC</li>
                <li>Tối ưu cấu trúc SEO on-page cơ bản &amp; tốc độ tải</li>
                <li>Trang quản trị tiếng Việt dễ cập nhật tin tức, sản phẩm</li>
                <li>Tích hợp nút gọi nhanh, Zalo, Messenger &amp; bản đồ</li>
                <li>Bảo hành kỹ thuật và hỗ trợ 24/7 qua Hotline/Zalo</li>
              </ul>
            </div>
            <div class="mt-8">
              <button type="button" data-open-consult data-consult-service="thiet-ke-website" class="flex min-h-12 w-full items-center justify-center rounded-full border border-ink bg-canvas px-6 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white cursor-pointer">
                Đăng ký Gói Cơ Bản
              </button>
            </div>
          </article>

          <!-- Tier 2: Chuyên nghiệp (Recommended) -->
          <article class="qn-bento-card-dark relative flex flex-col justify-between rounded-[1.5rem] border border-brand/40 p-7 text-white">
            <div>
              <div class="flex items-center justify-between gap-2">
                <p class="text-xs font-semibold uppercase tracking-wider text-brand">Được lựa chọn nhiều nhất</p>
                <span class="rounded-full bg-brand/20 px-2.5 py-0.5 text-[11px] font-semibold text-brand">Phổ biến</span>
              </div>
              <h3 class="mt-2 text-xl font-bold text-white">Web Chuyên Nghiệp</h3>
              <p class="mt-1.5 text-sm text-white/75">Phù hợp với doanh nghiệp quy mô vừa, cần tối ưu thương hiệu và SEO.</p>
              <p class="mt-6 flex items-baseline gap-1.5">
                <span class="tabular-nums text-4xl font-extrabold tracking-tight text-white">9 triệu</span>
                <span class="text-sm text-white/70">/ trọn gói</span>
              </p>
              <ul class="mt-6 space-y-3 border-t border-white/15 pt-6 text-sm text-white/90">
                <li>Thiết kế bố cục riêng theo nhận diện &amp; hành trình khách hàng</li>
                <li>Tối ưu chuyên sâu SEO kỹ thuật, Schema &amp; Core Web Vitals</li>
                <li>Hỗ trợ giỏ hàng / đặt lịch / gửi yêu cầu báo giá tự động</li>
                <li>Tích hợp Google Analytics 4, Search Console &amp; pixel Ads</li>
                <li>Cấu hình bảo mật SSL, chống spam form &amp; sao lưu tự động</li>
                <li>Hướng dẫn quản trị 1-1 và hỗ trợ vận hành 24/7</li>
              </ul>
            </div>
            <div class="mt-8">
              <button type="button" data-open-consult data-consult-service="thiet-ke-website" class="flex min-h-12 w-full items-center justify-center rounded-full bg-brand px-6 text-sm font-bold text-ink transition-colors hover:bg-white cursor-pointer">
                Chọn Gói Chuyên Nghiệp
              </button>
            </div>
          </article>

          <!-- Tier 3: Theo yêu cầu -->
          <article class="qn-bento-card-light flex flex-col justify-between rounded-[1.5rem] border border-border p-7">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-brand-deep">Giải pháp riêng biệt</p>
              <h3 class="mt-2 text-xl font-bold text-ink">Website &amp; Web App Yêu Cầu</h3>
              <p class="mt-1.5 text-sm text-ink-muted">Phù hợp doanh nghiệp có quy trình đặc thù, đa ngôn ngữ hoặc hệ thống quản trị.</p>
              <p class="mt-6 flex items-baseline gap-1.5">
                <span class="text-4xl font-extrabold tracking-tight text-ink">Liên hệ</span>
                <span class="text-sm text-ink-muted">/ theo hạng mục</span>
              </p>
              <ul class="mt-6 space-y-3 border-t border-border pt-6 text-sm text-ink">
                <li>Khảo sát nghiệp vụ &amp; thiết kế UI/UX độc quyền từ đầu</li>
                <li>Lập trình phân hệ CRM, quản lý đơn hàng, kho &amp; nhân sự</li>
                <li>Tích hợp API thanh toán, vận chuyển, ERP hoặc đa ngôn ngữ</li>
                <li>Hạ tầng máy chủ riêng tối ưu cho lượng truy cập lớn</li>
                <li>Bàn giao đầy đủ tài liệu kỹ thuật &amp; phân quyền hệ thống</li>
                <li>Cam kết SLA bảo trì &amp; nâng cấp dài hạn theo lộ trình</li>
              </ul>
            </div>
            <div class="mt-8">
              <button type="button" data-open-consult data-consult-service="lap-trinh-web-app" class="flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer">
                Nhận báo giá theo yêu cầu
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Accessible Responsive Comparison Table (@container + sticky headers) -->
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
              <tr>
                <th scope="row">Thiết kế giao diện UI/UX</th>
                <td>Tùy chỉnh từ cấu trúc chuẩn</td>
                <td class="font-semibold text-ink">Thiết kế riêng theo nhận diện</td>
                <td>Thiết kế độc quyền + Prototype</td>
              </tr>
              <tr>
                <th scope="row">Tương thích Responsive</th>
                <td>Mobile, Tablet &amp; Desktop</td>
                <td class="font-semibold text-ink">Tối ưu UX riêng cho Mobile</td>
                <td>Đa thiết bị &amp; PWA nếu cần</td>
              </tr>
              <tr>
                <th scope="row">Tối ưu SEO On-page</th>
                <td>Chuẩn thẻ Meta, Sitemap</td>
                <td class="font-semibold text-ink">SEO chuyên sâu + Schema JSON-LD</td>
                <td>Kiến trúc SEO đa ngôn ngữ</td>
              </tr>
              <tr>
                <th scope="row">Tốc độ &amp; Bảo mật SSL</th>
                <td>SSL miễn phí + tối ưu ảnh</td>
                <td class="font-semibold text-ink">Tối ưu Core Web Vitals + SSL</td>
                <td>Hạ tầng riêng + WAF / CDN</td>
              </tr>
              <tr>
                <th scope="row">Quản trị nội dung</th>
                <td>Trang quản trị tiếng Việt</td>
                <td class="font-semibold text-ink">Quản trị linh hoạt + phân quyền</td>
                <td>Dashboard nghiệp vụ chuyên biệt</td>
              </tr>
              <tr>
                <th scope="row">Tích hợp kênh bán &amp; đo lường</th>
                <td>Zalo, Hotline, Messenger</td>
                <td class="font-semibold text-ink">GA4, Search Console, Pixel Ads</td>
                <td>API thanh toán, vận chuyển, CRM</td>
              </tr>
              <tr>
                <th scope="row">Thời gian bàn giao dự kiến</th>
                <td class="tabular-nums">7 – 10 ngày làm việc</td>
                <td class="tabular-nums font-semibold text-ink">10 – 15 ngày làm việc</td>
                <td>Theo lộ trình từng giai đoạn</td>
              </tr>
              <tr>
                <th scope="row">Bảo hành &amp; Hỗ trợ kỹ thuật</th>
                <td>Hỗ trợ 24/7, bảo hành 12 tháng</td>
                <td class="font-semibold text-ink">Bảo trì định kỳ + hỗ trợ 24/7</td>
                <td>Cam kết SLA dài hạn</td>
              </tr>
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
