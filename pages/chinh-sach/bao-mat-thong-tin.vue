<script setup lang="ts">
import { ref } from 'vue'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

usePageSeo({
  title: 'Chính sách bảo mật thông tin khách hàng | QNSOFT',
  description: 'Công ty TNHH Công nghệ QNSOFT cam kết bảo vệ tuyệt đối dữ liệu cá nhân, thông tin doanh nghiệp và mã nguồn của khách hàng trong suốt quá trình hợp tác.',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Chính sách bảo mật thông tin', path: '/chinh-sach/bao-mat-thong-tin' }])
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
            <li aria-current="page" class="font-semibold text-ink">Chính sách bảo mật thông tin</li>
          </ol>
        </nav>
        
        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hỗ trợ & Chính sách · QNSOFT</p>
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">Chính sách bảo mật thông tin</h1>
          <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">Công ty TNHH Công nghệ QNSOFT cam kết bảo vệ tuyệt đối dữ liệu cá nhân, thông tin doanh nghiệp và tài sản kỹ thuật của khách hàng trong suốt quá trình hợp tác.</p>
          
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
              <li><NuxtLink to="/chinh-sach/bao-hanh-bao-tri" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors text-ink-muted hover:bg-surface hover:text-ink">Chính sách bảo hành & bảo trì</NuxtLink></li>
              <li><NuxtLink to="/chinh-sach/bao-mat-thong-tin" aria-current="page" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors bg-brand-soft font-semibold text-brand-deep">Chính sách bảo mật thông tin</NuxtLink></li>
              <li><NuxtLink to="/chinh-sach/phuong-thuc-thanh-toan" class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors text-ink-muted hover:bg-surface hover:text-ink">Phương thức thanh toán</NuxtLink></li>
              </ul>
            </nav>
          </aside>

          <article class="rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-10 lg:col-span-8">
            <div class="divide-y divide-border/70 space-y-6">
                          <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">1. Mục đích thu thập thông tin</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Thông tin liên hệ (họ tên, số điện thoại, email, tên doanh nghiệp và mô tả dự án) chỉ được sử dụng để tư vấn giải pháp, gửi báo giá, ký hợp đồng và hỗ trợ kỹ thuật.</p>
            </section>
            <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">2. Cam kết không chia sẻ cho bên thứ ba</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">QNSOFT tuyệt đối không mua bán, trao đổi hoặc tiết lộ thông tin khách hàng và dữ liệu kinh doanh nội bộ trên website/Web App cho bất kỳ bên thứ ba nào nếu không có sự đồng ý bằng văn bản.</p>
            </section>
            <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">3. Bảo mật tài khoản quản trị & mã nguồn</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Toàn bộ thông tin đăng nhập máy chủ, tên miền, cơ sở dữ liệu và tài khoản quảng cáo được bàn giao đầy đủ cho khách hàng sau khi hoàn tất dự án và khuyến nghị đổi mật khẩu định kỳ.</p>
            </section>
            <section class="pt-6 first:pt-0">
              <h2 class="text-xl font-bold text-ink">4. Yêu cầu chỉnh sửa hoặc xóa dữ liệu</h2>
              <p class="mt-2.5 text-base leading-relaxed text-ink-muted">Khách hàng có thể liên hệ trực tiếp qua email info@thietkewebquynhon.com hoặc Hotline 0902 599 444 để cập nhật hoặc yêu cầu xóa thông tin liên hệ bất cứ lúc nào.</p>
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
