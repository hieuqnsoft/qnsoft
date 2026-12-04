<script setup lang="ts">
import { computed } from 'vue'
import { useConfigStore } from '~/stores/config'

const store = useConfigStore()
const hotlineDisplay = computed(() => store.config?.contact?.hotline || '0902 599 444')
const hotlineDigits = computed(() => hotlineDisplay.value.replace(/\s+/g, ''))
const email = computed(() => store.config?.contact?.email || 'info@thietkewebquynhon.com')
const address = computed(() => store.config?.contact?.address || '182 Hai Bà Trưng, TP. Quy Nhơn, Tỉnh Bình Định')
</script>

<template>
  <footer class="qn-footer-bg text-white no-print">
    <div class="qn-footer-ribbon" aria-hidden="true" />
    <div class="relative z-10 mx-auto max-w-[1280px] px-4 pt-10 pb-24 sm:px-6 sm:pt-14 md:pb-10 lg:px-8">
      <!-- Top CTA Band inside corporate footer -->
      <div class="mb-8 sm:mb-12 flex flex-col justify-between gap-5 sm:gap-6 rounded-2xl border border-footer-border bg-footer-surface p-5 backdrop-blur-md sm:p-8 lg:flex-row lg:items-center">
        <div class="max-w-xl">
          <p class="tabular-nums text-xs font-medium uppercase tracking-widest text-brand">Bắt đầu dự án cùng QNSOFT</p>
          <h2 class="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-white">
            Sẵn sàng nâng cấp hiện diện số cho doanh nghiệp của bạn?
          </h2>
        </div>
        <div class="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <button
            type="button"
            class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-4 sm:px-6 text-xs sm:text-sm font-bold text-ink transition-colors hover:bg-white cursor-pointer"
            @click="store.openLeadModal('Tư vấn giải pháp tổng thể')"
          >
            Đăng ký tư vấn
          </button>
          <NuxtLink
            to="/lien-he"
            class="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-4 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
          >
            Trang liên hệ
          </NuxtLink>
        </div>
      </div>

      <!-- 4-column Corporate Sitemap (2-col compact links on mobile) -->
      <div class="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-footer-border pb-10 sm:gap-10 sm:pb-12 lg:grid-cols-12">
        <!-- Brand & Legal info -->
        <div class="col-span-2 lg:col-span-4">
          <NuxtLink to="/" class="inline-block" aria-label="QNSOFT — Trang chủ">
            <img
              src="/assets/logo-qnsoft-white.svg"
              alt="QNSOFT — Connecting The Future"
              width="156"
              height="34"
              loading="lazy"
              class="h-8 w-auto"
            >
          </NuxtLink>
          <p class="mt-4 text-sm font-semibold text-white">CÔNG TY TNHH CÔNG NGHỆ QNSOFT</p>
          <ul class="mt-3 space-y-2 text-sm text-white/70">
            <li>MST: <span class="tabular-nums text-white/90">4101597485</span></li>
            <li>Địa chỉ: {{ address }}</li>
            <li>
              Hotline / Zalo 24/7:
              <a :href="`tel:${hotlineDigits}`" class="tabular-nums font-semibold text-brand hover:underline">{{ hotlineDisplay }}</a>
            </li>
            <li>
              Email:
              <a :href="`mailto:${email}`" class="text-white/90 hover:text-brand hover:underline">{{ email }}</a>
            </li>
          </ul>
          <div class="mt-4 flex flex-wrap items-center gap-2">
            <a
              :href="`tel:${hotlineDigits}`"
              class="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-brand px-3.5 text-xs font-bold text-ink transition-colors hover:bg-white"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              <span class="tabular-nums">Gọi {{ hotlineDisplay }}</span>
            </a>
            <a
              :href="`https://zalo.me/${hotlineDigits}`"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#0068ff] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#0054d1]"
            >
              <span>Chat Zalo ngay</span>
            </a>
          </div>
        </div>

        <!-- Column 2: Về QNSOFT -->
        <div class="lg:col-span-2">
          <h3 class="text-sm font-bold uppercase tracking-wider text-white">Về QNSOFT</h3>
          <ul class="mt-4 space-y-2.5 text-sm text-white/70">
            <li><NuxtLink to="/gioi-thieu" class="hover:text-brand transition-colors">Giới thiệu công ty</NuxtLink></li>
            <li><NuxtLink to="/ho-so-nang-luc" class="hover:text-brand transition-colors">Hồ sơ năng lực Online</NuxtLink></li>
            <li><NuxtLink to="/du-an" class="hover:text-brand transition-colors">Dự án đã thực hiện</NuxtLink></li>
            <li><NuxtLink to="/bang-gia" class="hover:text-brand transition-colors">Bảng giá dịch vụ</NuxtLink></li>
            <li><NuxtLink to="/tin-tuc" class="hover:text-brand transition-colors">Tin tức &amp; Kiến thức</NuxtLink></li>
            <li><NuxtLink to="/lien-he" class="hover:text-brand transition-colors">Liên hệ tư vấn</NuxtLink></li>
          </ul>
        </div>

        <!-- Column 3: Dịch vụ -->
        <div class="lg:col-span-3">
          <h3 class="text-sm font-bold uppercase tracking-wider text-white">Dịch vụ chính</h3>
          <ul class="mt-4 space-y-2.5 text-sm text-white/70">
            <li><NuxtLink to="/thiet-ke-website" class="hover:text-brand transition-colors">Thiết kế Website chuẩn SEO</NuxtLink></li>
            <li><NuxtLink to="/lap-trinh-web-app" class="hover:text-brand transition-colors">Lập trình Web App &amp; CRM</NuxtLink></li>
            <li><NuxtLink to="/quang-cao-online" class="hover:text-brand transition-colors">Quảng cáo Google, Facebook, TikTok</NuxtLink></li>
            <li><NuxtLink to="/content-marketing" class="hover:text-brand transition-colors">Content Marketing &amp; SEO tổng thể</NuxtLink></li>
            <li><NuxtLink to="/cham-soc-website" class="hover:text-brand transition-colors">Chăm sóc &amp; bảo trì website</NuxtLink></li>
            <li><NuxtLink to="/hosting-ten-mien" class="hover:text-brand transition-colors">Hosting &amp; Tên miền</NuxtLink></li>
          </ul>
        </div>

        <!-- Column 4: Chính sách & Hỗ trợ -->
        <div class="col-span-2 lg:col-span-3">
          <h3 class="text-sm font-bold uppercase tracking-wider text-white">Hỗ trợ &amp; Chính sách</h3>
          <ul class="mt-4 space-y-2.5 text-sm text-white/70">
            <li><NuxtLink to="/chinh-sach/quy-trinh-trien-khai" class="hover:text-brand transition-colors">Quy trình thiết kế &amp; bàn giao</NuxtLink></li>
            <li><NuxtLink to="/chinh-sach/bao-hanh-bao-tri" class="hover:text-brand transition-colors">Chính sách bảo hành &amp; bảo trì</NuxtLink></li>
            <li><NuxtLink to="/chinh-sach/bao-mat-thong-tin" class="hover:text-brand transition-colors">Chính sách bảo mật thông tin</NuxtLink></li>
            <li><NuxtLink to="/thanh-toan" class="hover:text-brand transition-colors">Thông tin thanh toán (Vietcombank)</NuxtLink></li>
            <li><NuxtLink to="/chinh-sach/phuong-thuc-thanh-toan" class="hover:text-brand transition-colors">Phương thức thanh toán</NuxtLink></li>
          </ul>
        </div>
      </div>

      <!-- Bottom copyright row -->
      <div class="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-white/55 sm:flex-row">
        <p>&copy; 2026 Công ty TNHH Công nghệ QNSOFT. Bảo lưu mọi quyền.</p>
        <p class="tracking-wide">thietkewebquynhon.com · Connecting The Future</p>
      </div>
    </div>
  </footer>
</template>
