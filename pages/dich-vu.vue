<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWpApi } from '~/composables/useWpApi'
import { useYoastSeo } from '~/composables/useYoastSeo'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const api = useWpApi()
const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

const { data: page } = await useAsyncData('page-dich-vu', () =>
  api.getSingle('dich-vu', 'page')
)

const heroExcerpt = computed(
  () =>
    toInlineHtml(page.value?.excerpt) ||
    'Từ thiết kế website chuẩn SEO, lập trình Web App quản trị đến quảng cáo trực tuyến, Content Marketing và hạ tầng vận hành — QNSOFT cung cấp giải pháp đồng bộ cho doanh nghiệp.'
)

useYoastSeo(
  () => page.value?.yoast_head_json,
  () => ({
    title: 'Hệ sinh thái Dịch vụ Website, Web App & Marketing | QNSOFT',
    description:
      'Tổng hợp 6 dịch vụ cốt lõi của QNSOFT: Thiết kế Website chuẩn SEO, Lập trình Web App, Quảng cáo Online, Content SEO, Chăm sóc Website & Hosting.',
  })
)
useBreadcrumbSchema([
  { name: 'Trang chủ', path: '/' },
  { name: 'Dịch vụ', path: '/dich-vu' },
])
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
            <li aria-current="page" class="font-semibold text-ink">Dịch vụ</li>
          </ol>
        </nav>
        
        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hệ sinh thái giải pháp số</p>
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Giải pháp công nghệ &amp; <span class="text-brand-deep">tăng trưởng toàn diện.</span></h1>
          <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Từ thiết kế website chuẩn SEO, lập trình Web App quản trị đến quảng cáo trực tuyến, Content Marketing và hạ tầng vận hành — QNSOFT cung cấp giải pháp đồng bộ cho doanh nghiệp.</p>
          
      <div class="mt-7 flex flex-wrap items-center gap-3">
        <button type="button" data-open-consult class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer">
          Nhận tư vấn giải pháp phù hợp
        </button>
        <NuxtLink to="/bang-gia" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
          Xem bảng giá dịch vụ
        </NuxtLink>
      </div>
        </div>
      </div>
    </section>
    <section class="qn-directory-bg py-14 sm:py-20" aria-labelledby="all-services-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <h2 id="all-services-heading" class="sr-only">Danh sách 6 dịch vụ tại QNSOFT</h2>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          
          <article class="qn-glass-card group relative flex flex-col justify-between rounded-[1.5rem] border border-white/90 p-6 transition-all hover:-translate-y-0.5 hover:border-brand-deep/40 hover:bg-canvas hover:shadow-lg sm:p-7">
            <div>
              <div class="flex items-center justify-between">
                <span class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-deep">01 · Thiết kế Website</span>
                <span class="tabular-nums text-xs font-medium text-ink-muted">Từ 6 triệu / trọn gói</span>
              </div>
              <h2 class="mt-4 text-xl font-bold tracking-tight text-ink group-hover:text-brand-deep">Thiết kế Website chuẩn SEO</h2>
              <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">Hỗ trợ lên ý tưởng, thiết kế giao diện hiện đại mang dấu ấn thương hiệu riêng, tối ưu tốc độ tải trang và trải nghiệm chuyển đổi trên mọi thiết bị.</p>
              <ul class="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-ink-muted">
                <li>&bull; Tư vấn sơ đồ trang multipage & trải nghiệm người dùng (UX)</li>
                <li>&bull; Thiết kế giao diện tương thích Mobile, Tablet và Desktop</li>
                <li>&bull; Tối ưu tốc độ tải trang, nén tài nguyên và bảo mật HTTPS/SSL</li>
              </ul>
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-border pt-4">
              <span class="text-xs text-ink-muted">7 – 15 ngày làm việc</span>
              <NuxtLink to="/thiet-ke-website" class="text-sm font-semibold text-brand-deep after:absolute after:inset-0 group-hover:underline">Xem chi tiết &rarr;</NuxtLink>
            </div>
          </article>
          <article class="qn-glass-card group relative flex flex-col justify-between rounded-[1.5rem] border border-white/90 p-6 transition-all hover:-translate-y-0.5 hover:border-brand-deep/40 hover:bg-canvas hover:shadow-lg sm:p-7">
            <div>
              <div class="flex items-center justify-between">
                <span class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-deep">02 · Lập trình Web App</span>
                <span class="tabular-nums text-xs font-medium text-ink-muted">Báo giá theo phân hệ</span>
              </div>
              <h2 class="mt-4 text-xl font-bold tracking-tight text-ink group-hover:text-brand-deep">Lập trình Web App & Phần mềm quản lý</h2>
              <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">Phát triển ứng dụng trên nền tảng web bám sát quy trình vận hành thực tế của doanh nghiệp, giảm thao tác thủ công và tiết kiệm chi phí quản lý dài hạn.</p>
              <ul class="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-ink-muted">
                <li>&bull; Khảo sát nghiệp vụ & tài liệu đặc tả chức năng (SRS / Wireframe)</li>
                <li>&bull; Phân hệ CRM quản lý khách hàng, lịch sử chăm sóc & hợp đồng</li>
                <li>&bull; Phân hệ quản lý đơn hàng, tồn kho, công nợ và tiến độ công việc</li>
              </ul>
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-border pt-4">
              <span class="text-xs text-ink-muted">Triển khai theo từng giai đoạn</span>
              <NuxtLink to="/lap-trinh-web-app" class="text-sm font-semibold text-brand-deep after:absolute after:inset-0 group-hover:underline">Xem chi tiết &rarr;</NuxtLink>
            </div>
          </article>
          <article class="qn-glass-card group relative flex flex-col justify-between rounded-[1.5rem] border border-white/90 p-6 transition-all hover:-translate-y-0.5 hover:border-brand-deep/40 hover:bg-canvas hover:shadow-lg sm:p-7">
            <div>
              <div class="flex items-center justify-between">
                <span class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-deep">03 · Quảng cáo Online</span>
                <span class="tabular-nums text-xs font-medium text-ink-muted">Linh hoạt theo ngân sách</span>
              </div>
              <h2 class="mt-4 text-xl font-bold tracking-tight text-ink group-hover:text-brand-deep">Quảng cáo Online đa kênh</h2>
              <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">Tiếp cận đúng khách hàng đang có nhu cầu tìm kiếm sản phẩm và dịch vụ của bạn, tối ưu ngân sách quảng cáo dựa trên dữ liệu chuyển đổi thực tế.</p>
              <ul class="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-ink-muted">
                <li>&bull; Nghiên cứu bộ từ khóa mua hàng & phân tích đối thủ cạnh tranh</li>
                <li>&bull; Tối ưu trang đích website để tăng tỷ lệ khách để lại thông tin</li>
                <li>&bull; Thiết lập tài khoản, chiến dịch và cấu trúc nhóm quảng cáo chuẩn</li>
              </ul>
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-border pt-4">
              <span class="text-xs text-ink-muted">Khởi chạy trong 24 – 48 giờ</span>
              <NuxtLink to="/quang-cao-online" class="text-sm font-semibold text-brand-deep after:absolute after:inset-0 group-hover:underline">Xem chi tiết &rarr;</NuxtLink>
            </div>
          </article>
          <article class="qn-glass-card group relative flex flex-col justify-between rounded-[1.5rem] border border-white/90 p-6 transition-all hover:-translate-y-0.5 hover:border-brand-deep/40 hover:bg-canvas hover:shadow-lg sm:p-7">
            <div>
              <div class="flex items-center justify-between">
                <span class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-deep">04 · Content Marketing & SEO</span>
                <span class="tabular-nums text-xs font-medium text-ink-muted">Gói tháng linh hoạt</span>
              </div>
              <h2 class="mt-4 text-xl font-bold tracking-tight text-ink group-hover:text-brand-deep">Content Marketing & SEO Tổng thể</h2>
              <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">Biên tập bài viết chuyên sâu, tối ưu cấu trúc nội dung và chăm sóc website định kỳ giúp thương hiệu thu hút lưu lượng tìm kiếm tự nhiên ổn định lâu dài.</p>
              <ul class="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-ink-muted">
                <li>&bull; Lập kế hoạch bộ từ khóa và lịch biên tập bài viết theo tháng</li>
                <li>&bull; Viết bài chuẩn SEO (100% nội dung mới, có kiểm duyệt chất lượng)</li>
                <li>&bull; Thiết kế hình ảnh minh họa đồng bộ nhận diện thương hiệu</li>
              </ul>
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-border pt-4">
              <span class="text-xs text-ink-muted">Triển khai đều đặn hàng tuần</span>
              <NuxtLink to="/content-marketing" class="text-sm font-semibold text-brand-deep after:absolute after:inset-0 group-hover:underline">Xem chi tiết &rarr;</NuxtLink>
            </div>
          </article>
          <article class="qn-glass-card group relative flex flex-col justify-between rounded-[1.5rem] border border-white/90 p-6 transition-all hover:-translate-y-0.5 hover:border-brand-deep/40 hover:bg-canvas hover:shadow-lg sm:p-7">
            <div>
              <div class="flex items-center justify-between">
                <span class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-deep">05 · Chăm sóc Website</span>
                <span class="tabular-nums text-xs font-medium text-ink-muted">Gói chăm sóc theo tháng / năm</span>
              </div>
              <h2 class="mt-4 text-xl font-bold tracking-tight text-ink group-hover:text-brand-deep">Chăm sóc & Bảo trì Website</h2>
              <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">Giải phóng đội ngũ của bạn khỏi nỗi lo kỹ thuật: QNSOFT giám sát hoạt động, sao lưu dữ liệu định kỳ, cập nhật nội dung và bảo vệ website khỏi mã độc.</p>
              <ul class="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-ink-muted">
                <li>&bull; Giám sát trạng thái hoạt động (Uptime Monitoring) liên tục</li>
                <li>&bull; Sao lưu dữ liệu định kỳ hàng tuần / hàng tháng lưu trữ an toàn</li>
                <li>&bull; Kiểm tra & gia hạn chứng chỉ bảo mật SSL, chống mã độc</li>
              </ul>
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-border pt-4">
              <span class="text-xs text-ink-muted">Giám sát liên tục 24/7</span>
              <NuxtLink to="/cham-soc-website" class="text-sm font-semibold text-brand-deep after:absolute after:inset-0 group-hover:underline">Xem chi tiết &rarr;</NuxtLink>
            </div>
          </article>
          <article class="qn-glass-card group relative flex flex-col justify-between rounded-[1.5rem] border border-white/90 p-6 transition-all hover:-translate-y-0.5 hover:border-brand-deep/40 hover:bg-canvas hover:shadow-lg sm:p-7">
            <div>
              <div class="flex items-center justify-between">
                <span class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-deep">06 · Hosting & Tên miền</span>
                <span class="tabular-nums text-xs font-medium text-ink-muted">Minh bạch theo dung lượng</span>
              </div>
              <h2 class="mt-4 text-xl font-bold tracking-tight text-ink group-hover:text-brand-deep">Hosting tốc độ cao & Tên miền</h2>
              <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">Hạ tầng lưu trữ NVMe tối ưu tốc độ phản hồi máy chủ, tích hợp SSL miễn phí và hỗ trợ kỹ thuật cấu hình DNS, Email doanh nghiệp trọn gói.</p>
              <ul class="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-ink-muted">
                <li>&bull; Tư vấn chọn tên miền phù hợp thương hiệu và mục tiêu SEO</li>
                <li>&bull; Khởi tạo gói Hosting NVMe dung lượng và băng thông phù hợp lưu lượng</li>
                <li>&bull; Cấu hình bản ghi DNS, chứng chỉ SSL và chuyển hướng chuẩn SEO</li>
              </ul>
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-border pt-4">
              <span class="text-xs text-ink-muted">Kích hoạt & cấu hình trong ngày</span>
              <NuxtLink to="/hosting-ten-mien" class="text-sm font-semibold text-brand-deep after:absolute after:inset-0 group-hover:underline">Xem chi tiết &rarr;</NuxtLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
