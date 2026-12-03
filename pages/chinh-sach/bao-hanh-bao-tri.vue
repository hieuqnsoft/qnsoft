<script setup lang="ts">
import { ref } from 'vue'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

usePageSeo({
  title: 'Chính sách bảo hành & bảo trì Website | QNSOFT',
  description: 'Cam kết bảo hành kỹ thuật minh bạch 24/7 và đồng hành vận hành dài lâu cho mọi dự án website, Web App do Công ty TNHH Công nghệ QNSOFT bàn giao.',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Chính sách bảo hành & bảo trì', path: '/chinh-sach/bao-hanh-bao-tri' }])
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
            <li aria-current="page" class="font-semibold text-ink">Chính sách bảo hành & bảo trì</li>
          </ol>
        </nav>
        
        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hỗ trợ & Chính sách · QNSOFT</p>
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Chính sách bảo hành & bảo trì</h1>
          <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Cam kết bảo hành kỹ thuật minh bạch và đồng hành vận hành dài lâu cho mọi dự án website và Web App do Công ty TNHH Công nghệ QNSOFT bàn giao.</p>
          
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
                              <li><NuxtLink to="/chinh-sach/quy-trinh-trien-khai" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors text-ink-muted hover:bg-surface hover:text-ink">Quy trình thiết kế & bàn giao</NuxtLink></li>
              <li><NuxtLink to="/chinh-sach/bao-hanh-bao-tri" aria-current="page" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors bg-brand-soft font-semibold text-brand-deep">Chính sách bảo hành & bảo trì</NuxtLink></li>
              <li><NuxtLink to="/chinh-sach/bao-mat-thong-tin" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors text-ink-muted hover:bg-surface hover:text-ink">Chính sách bảo mật thông tin</NuxtLink></li>
              <li><NuxtLink to="/chinh-sach/phuong-thuc-thanh-toan" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors text-ink-muted hover:bg-surface hover:text-ink">Phương thức thanh toán</NuxtLink></li>
              </ul>
            </nav>
          </aside>

          <article class="rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-10 lg:col-span-8">
            <div class="divide-y divide-border/70 space-y-6">
                          <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">1. Phạm vi bảo hành kỹ thuật miễn phí</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">QNSOFT bảo hành miễn phí mọi lỗi phát sinh từ mã nguồn, lỗi hiển thị giao diện trên các trình duyệt chuẩn hoặc lỗi chức năng đã ký kết trong hợp đồng.</p>
            </section>
            <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">2. Thời hạn bảo hành</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Các gói thiết kế website tiêu chuẩn được bảo hành kỹ thuật tối thiểu 12 tháng kể từ ngày nghiệm thu bàn giao (và hỗ trợ trọn đời đối với các hệ thống sử dụng hạ tầng do QNSOFT quản trị).</p>
            </section>
            <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">3. Thời gian tiếp nhận & xử lý sự cố</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Kênh Hotline/Zalo 0902 599 444 tiếp nhận yêu cầu 24/7. Các sự cố ảnh hưởng trực tiếp tới khả năng truy cập được ưu tiên kiểm tra và khắc phục trong thời gian sớm nhất.</p>
            </section>
            <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">4. Nâng cấp & Mở rộng tính năng</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Các nhu cầu bổ sung tính năng mới ngoài phạm vi hợp đồng ban đầu sẽ được khảo sát, báo giá riêng hợp lý và triển khai không làm gián đoạn website đang chạy.</p>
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
