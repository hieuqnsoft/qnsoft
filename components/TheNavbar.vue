<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useConfigStore } from '~/stores/config'

const route = useRoute()
const store = useConfigStore()

const isMobileMenuOpen = ref(false)
const isServicesOpen = ref(false)
const isHeaderHidden = ref(false)
let lastScrollY = 0
let hoverCloseTimer: ReturnType<typeof setTimeout> | null = null

const hotlineDisplay = computed(() => store.config?.contact?.hotline || '0902 599 444')
const hotlineHref = computed(() => `tel:${hotlineDisplay.value.replace(/\s+/g, '')}`)

const serviceItems = [
  {
    to: '/thiet-ke-website',
    title: 'Thiết kế Website',
    desc: 'Chuẩn SEO, giao diện độc quyền theo ngành nghề',
    highlight: true,
    icon: 'monitor',
  },
  {
    to: '/lap-trinh-web-app',
    title: 'Lập trình Web App',
    desc: 'Hệ thống quản trị CRM, bán hàng & vận hành riêng',
    highlight: false,
    icon: 'code',
  },
  {
    to: '/quang-cao-online',
    title: 'Quảng cáo Online',
    desc: 'Chiến dịch Google Ads, Facebook & TikTok Ads',
    highlight: false,
    icon: 'chart',
  },
  {
    to: '/content-marketing',
    title: 'Content Marketing & SEO',
    desc: 'Biên tập nội dung, tối ưu thứ hạng Google bền vững',
    highlight: false,
    icon: 'doc',
  },
  {
    to: '/cham-soc-website',
    title: 'Chăm sóc & Bảo trì Web',
    desc: 'Sao lưu định kỳ, bảo mật và cập nhật nội dung 24/7',
    highlight: false,
    icon: 'shield',
  },
  {
    to: '/hosting-ten-mien',
    title: 'Hosting & Tên miền',
    desc: 'Hạ tầng tốc độ cao, SSL miễn phí, hỗ trợ cấu hình',
    highlight: false,
    icon: 'server',
  },
  {
    to: '/thiet-ke-website-quy-nhon',
    title: 'Thiết kế Website Quy Nhơn',
    desc: 'Chuẩn SEO Local, tư vấn trực tiếp tại 182 Hai Bà Trưng',
    highlight: true,
    icon: 'pin',
  },
  {
    to: '/thiet-ke-website-gia-lai',
    title: 'Thiết kế Website Gia Lai',
    desc: 'Giải pháp web chuẩn SEO kết nối Quy Nhơn – Pleiku',
    highlight: true,
    icon: 'pin',
  },
]

const isPathActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}

const isServicesSectionActive = computed(() => {
  return [
    '/dich-vu',
    '/thiet-ke-website',
    '/thiet-ke-website-quy-nhon',
    '/thiet-ke-website-gia-lai',
    '/lap-trinh-web-app',
    '/quang-cao-online',
    '/content-marketing',
    '/cham-soc-website',
    '/hosting-ten-mien',
  ].includes(route.path)
})

const openConsult = () => {
  isMobileMenuOpen.value = false
  isServicesOpen.value = false
  store.openLeadModal('Thiết kế Website chuẩn SEO')
}

const onDesktopServicesEnter = () => {
  if (hoverCloseTimer) {
    clearTimeout(hoverCloseTimer)
    hoverCloseTimer = null
  }
  isServicesOpen.value = true
}

const onDesktopServicesLeave = () => {
  hoverCloseTimer = setTimeout(() => {
    isServicesOpen.value = false
  }, 140)
}

const handleScroll = () => {
  if (typeof window === 'undefined') return
  const y = Math.max(0, window.scrollY)
  if (isMobileMenuOpen.value || isServicesOpen.value) {
    isHeaderHidden.value = false
    lastScrollY = y
    return
  }
  if (Math.abs(y - lastScrollY) < 6) return
  isHeaderHidden.value = y > lastScrollY && y > 88
  lastScrollY = y
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    isMobileMenuOpen.value = false
    isServicesOpen.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    isMobileMenuOpen.value = false
    isServicesOpen.value = false
    isHeaderHidden.value = false
  }
)

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
  if (hoverCloseTimer) clearTimeout(hoverCloseTimer)
})
</script>

<template>
  <header
    id="site-header"
    class="site-header no-print"
    :class="{ 'is-hidden': isHeaderHidden }"
  >
    <div class="header-inner mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <!-- Official QNSOFT SVG Logo -->
      <NuxtLink
        to="/"
        class="inline-flex items-center py-2 shrink-0"
        aria-label="QNSOFT — Trang chủ"
      >
        <img
          src="/assets/logo-qnsoft.svg"
          alt="QNSOFT — Connecting The Future"
          width="156"
          height="34"
          class="h-8 w-auto sm:h-9"
          decoding="async"
        >
      </NuxtLink>

      <!-- Desktop Inline Navigation -->
      <nav class="hidden lg:flex items-center gap-1" aria-label="Điều hướng chính">
        <NuxtLink
          to="/"
          class="nav-link"
          :aria-current="isPathActive('/') ? 'page' : undefined"
        >
          Trang chủ
        </NuxtLink>
        <NuxtLink
          to="/gioi-thieu"
          class="nav-link"
          :aria-current="isPathActive('/gioi-thieu') || isPathActive('/about') ? 'page' : undefined"
        >
          Giới thiệu
        </NuxtLink>

        <!-- Mega-dropdown Dịch vụ -->
        <div
          class="relative"
          @mouseenter="onDesktopServicesEnter"
          @mouseleave="onDesktopServicesLeave"
        >
          <button
            type="button"
            class="nav-link cursor-pointer"
            :aria-expanded="isServicesOpen"
            :data-section-active="isServicesSectionActive ? 'true' : undefined"
            @click="isServicesOpen = !isServicesOpen"
          >
            <span>Dịch vụ</span>
            <svg
              class="dropdown-chevron h-4 w-4 text-ink-muted"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <path d="M5 7.5 10 12.5 15 7.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 -translate-y-1.5"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-120 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1.5"
          >
            <div
              v-if="isServicesOpen"
              class="absolute left-0 top-full z-50 mt-2.5 w-[min(92vw,39rem)] rounded-[1.25rem] border border-border bg-canvas p-4 shadow-[0_24px_56px_-14px_rgba(20,32,48,0.16)]"
            >
              <div class="mb-2.5 flex items-center justify-between border-b border-border pb-2.5">
                <span class="tabular-nums text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Hệ sinh thái dịch vụ QNSOFT
                </span>
                <NuxtLink
                  to="/dich-vu"
                  class="text-xs font-semibold text-brand-deep hover:underline"
                >
                  Xem tất cả dịch vụ &rarr;
                </NuxtLink>
              </div>
              <ul class="grid grid-cols-2 gap-1">
                <li v-for="item in serviceItems" :key="item.to">
                  <NuxtLink
                    :to="item.to"
                    class="group flex items-start gap-3 rounded-xl p-2.5 transition-colors"
                  >
                    <span
                      class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                      :class="item.highlight ? 'bg-brand-soft text-brand-deep' : 'bg-surface text-ink'"
                    >
                      <svg v-if="item.icon === 'monitor'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 20h8M12 18v2" /></svg>
                      <svg v-else-if="item.icon === 'code'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m8 9-3 3 3 3M16 9l3 3-3 3M13.5 6l-3 12" /></svg>
                      <svg v-else-if="item.icon === 'chart'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 17l6-6 4 4 7-7" /><path d="M14 8h6v6" /></svg>
                      <svg v-else-if="item.icon === 'doc'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6M8 13h8M8 17h5" /></svg>
                      <svg v-else-if="item.icon === 'shield'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                      <svg v-else-if="item.icon === 'pin'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                      <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="18" height="6" rx="1.5" /><path d="M7 7h.01M7 17h.01" /></svg>
                    </span>
                    <span class="min-w-0 whitespace-normal">
                      <span class="block text-sm font-semibold text-ink group-hover:text-brand-deep">{{ item.title }}</span>
                      <span class="block text-xs leading-relaxed text-ink-muted">{{ item.desc }}</span>
                    </span>
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </Transition>
        </div>

        <NuxtLink
          to="/du-an"
          class="nav-link"
          :aria-current="isPathActive('/du-an') || isPathActive('/projects') ? 'page' : undefined"
        >
          Dự án
        </NuxtLink>
        <NuxtLink
          to="/bang-gia"
          class="nav-link"
          :aria-current="isPathActive('/bang-gia') ? 'page' : undefined"
        >
          Bảng giá
        </NuxtLink>
        <NuxtLink
          to="/tin-tuc"
          class="nav-link"
          :aria-current="isPathActive('/tin-tuc') || isPathActive('/blog') ? 'page' : undefined"
        >
          Tin tức
        </NuxtLink>
        <NuxtLink
          to="/lien-he"
          class="nav-link"
          :aria-current="isPathActive('/lien-he') || isPathActive('/contact') ? 'page' : undefined"
        >
          Liên hệ
        </NuxtLink>
      </nav>

      <!-- Desktop corporate actions -->
      <div class="hidden items-center gap-3 lg:flex">
        <a
          :href="hotlineHref"
          class="inline-flex min-h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-ink transition-colors hover:text-brand-deep"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-brand-deep" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span class="tabular-nums tracking-tight">{{ hotlineDisplay }}</span>
        </a>
        <button
          type="button"
          class="inline-flex min-h-10 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer"
          @click="openConsult"
        >
          Yêu cầu tư vấn
        </button>
      </div>

      <!-- Mobile Menu Toggle -->
      <button
        type="button"
        class="lg:hidden inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm font-semibold text-ink hover:bg-surface cursor-pointer"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="mobile-site-menu"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <svg v-if="!isMobileMenuOpen" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
        <span>Menu</span>
      </button>
    </div>

    <!-- Mobile Dropdown Panel -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMobileMenuOpen"
        id="mobile-site-menu"
        class="lg:hidden fixed right-4 top-[4.75rem] z-50 w-[min(88vw,23rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[1.25rem] border border-border bg-canvas p-3 shadow-[0_20px_44px_-12px_rgba(20,32,48,0.16)]"
      >
        <ul class="grid gap-1">
          <li>
            <NuxtLink to="/" class="nav-link w-full justify-between" :aria-current="isPathActive('/') ? 'page' : undefined">
              Trang chủ
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/gioi-thieu" class="nav-link w-full justify-between" :aria-current="isPathActive('/gioi-thieu') ? 'page' : undefined">
              Giới thiệu
            </NuxtLink>
          </li>
          <li>
            <button
              type="button"
              class="nav-link w-full justify-between cursor-pointer"
              :aria-expanded="isServicesOpen"
              @click="isServicesOpen = !isServicesOpen"
            >
              <span>Dịch vụ</span>
              <svg class="dropdown-chevron h-4 w-4 text-ink-muted" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M5 7.5 10 12.5 15 7.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div v-if="isServicesOpen" class="mt-1 ml-3 border-l border-border pl-3 space-y-1 pb-1">
              <NuxtLink to="/dich-vu" class="block rounded-lg px-2.5 py-2 text-xs font-semibold text-brand-deep hover:underline">
                Xem tất cả dịch vụ &rarr;
              </NuxtLink>
              <NuxtLink
                v-for="item in serviceItems"
                :key="item.to"
                :to="item.to"
                class="block rounded-lg px-2.5 py-2 text-sm font-medium text-ink transition-colors hover:text-brand-deep"
              >
                {{ item.title }}
              </NuxtLink>
            </div>
          </li>
          <li>
            <NuxtLink to="/du-an" class="nav-link w-full justify-between" :aria-current="isPathActive('/du-an') ? 'page' : undefined">
              Dự án
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/bang-gia" class="nav-link w-full justify-between" :aria-current="isPathActive('/bang-gia') ? 'page' : undefined">
              Bảng giá
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/tin-tuc" class="nav-link w-full justify-between" :aria-current="isPathActive('/tin-tuc') ? 'page' : undefined">
              Tin tức
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/lien-he" class="nav-link w-full justify-between" :aria-current="isPathActive('/lien-he') ? 'page' : undefined">
              Liên hệ
            </NuxtLink>
          </li>
          <li class="mt-2 border-t border-border pt-3">
            <a
              :href="hotlineHref"
              class="mb-2 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold text-ink"
            >
              Hotline 24/7: {{ hotlineDisplay }}
            </a>
            <button
              type="button"
              class="flex min-h-11 w-full items-center justify-center rounded-xl bg-brand-deep px-4 text-sm font-semibold text-white cursor-pointer"
              @click="openConsult"
            >
              Yêu cầu tư vấn
            </button>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>
