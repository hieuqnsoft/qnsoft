<script setup lang="ts">
import { ref } from 'vue'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

usePageSeo({
  title: 'Quy trình thiết kế & bàn giao Website 5 bước | QNSOFT',
  description: 'Quy trình làm việc chuẩn 5 giai đoạn tại Công ty TNHH Công nghệ QNSOFT giúp doanh nghiệp kiểm soát chặt chẽ tiến độ, chất lượng và nghiệm thu.',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Quy trình triển khai', path: '/chinh-sach/quy-trinh-trien-khai' }])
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
            <li aria-current="page" class="font-semibold text-ink">Chính sách & Hỗ trợ</li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li aria-current="page" class="font-semibold text-ink">Quy trình thiết kế & bàn giao</li>
          </ol>
        </nav>
        
        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hỗ trợ & Chính sách · QNSOFT</p>
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Quy trình thiết kế & bàn giao</h1>
          <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Quy trình làm việc chuẩn 5 giai đoạn tại Công ty TNHH Công nghệ QNSOFT giúp doanh nghiệp kiểm soát chặt chẽ tiến độ, chất lượng giao diện và kết quả nghiệm thu.</p>
          
        </div>
      </div>
    </section>
    <section class="qn-editorial-bg py-12 sm:py-16">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <aside class="lg:sticky lg:top-24 lg:col-span-4">
            <nav aria-label="Danh mục chính sách QNSOFT" class="qn-glass-card rounded-2xl border border-border p-4">
              <p class="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-brand-deep">Tài liệu chính sách</p>
              <ul class="space-y-1">
                              <li><NuxtLink to="/chinh-sach/quy-trinh-trien-khai" aria-current="page" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors bg-brand-soft font-semibold text-brand-deep">Quy trình thiết kế & bàn giao</NuxtLink></li>
              <li><NuxtLink to="/chinh-sach/bao-hanh-bao-tri" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors text-ink-muted hover:bg-surface hover:text-ink">Chính sách bảo hành & bảo trì</NuxtLink></li>
              <li><NuxtLink to="/chinh-sach/bao-mat-thong-tin" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors text-ink-muted hover:bg-surface hover:text-ink">Chính sách bảo mật thông tin</NuxtLink></li>
              <li><NuxtLink to="/chinh-sach/phuong-thuc-thanh-toan" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors text-ink-muted hover:bg-surface hover:text-ink">Phương thức thanh toán</NuxtLink></li>
              </ul>
            </nav>
          </aside>

          <article class="rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-10 lg:col-span-8">
            <div class="divide-y divide-border/70 space-y-6">
                          <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">Giai đoạn 1 — Tiếp nhận yêu cầu & Báo giá</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Trao đổi trực tiếp tại văn phòng Quy Nhơn hoặc trực tuyến về ngành nghề, mục tiêu kinh doanh, danh sách trang và tính năng mong muốn. QNSOFT gửi đề xuất giải pháp và báo giá chi tiết từng hạng mục.</p>
            </section>
            <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">Giai đoạn 2 — Ký hợp đồng & Thiết kế giao diện</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Hai bên ký kết hợp đồng và thống nhất sơ đồ trang (sitemap). Đội ngũ thiết kế trình bày giao diện mẫu bám sát bộ nhận diện thương hiệu để khách hàng góp ý và phê duyệt.</p>
            </section>
            <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">Giai đoạn 3 — Lập trình & Tối ưu kỹ thuật</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Chuyển hóa giao diện thành mã nguồn hoàn chỉnh, tích hợp trang quản trị, tối ưu chuẩn SEO on-page, tốc độ tải trang và tương thích đa thiết bị.</p>
            </section>
            <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">Giai đoạn 4 — Kiểm thử, cấu hình & Bàn giao</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Đưa website lên môi trường thử nghiệm để khách hàng kiểm tra toàn bộ nội dung và chức năng. Sau khi nghiệm thu, QNSOFT cấu hình tên miền chính thức, chứng chỉ SSL và hướng dẫn quản trị.</p>
            </section>
            <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">Giai đoạn 5 — Bảo hành & Hỗ trợ 24/7</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Website chính thức vận hành cùng chính sách bảo hành kỹ thuật, sao lưu dữ liệu và hỗ trợ trực tiếp qua Hotline/Zalo 0902 599 444.</p>
            </section>
            </div>
            <div class="mt-10 border-t border-border pt-6 text-sm text-ink-muted">
              Mọi thắc mắc liên quan đến chính sách, vui lòng liên hệ <strong>Công ty TNHH Công nghệ QNSOFT</strong> — Hotline/Zalo: <a href="tel:0902599444" class="tabular-nums font-semibold text-brand-deep hover:underline">0902 599 444</a> hoặc Email: <a href="mailto:info@thietkewebquynhon.com" class="font-semibold text-brand-deep hover:underline">info@thietkewebquynhon.com</a>.
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
