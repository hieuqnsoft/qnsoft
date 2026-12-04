<script setup lang="ts">
import { computed } from 'vue'
import { useConfigStore } from '~/stores/config'

const store = useConfigStore()
const hotlineDisplay = computed(() => store.config?.contact?.hotline || '0902 599 444')
const hotlineDigits = computed(() => hotlineDisplay.value.replace(/\s+/g, ''))
</script>

<template>
  <!-- Desktop Floating Right-Edge Contact Pills (>= 768px) -->
  <aside class="qn-float-contact no-print" aria-label="Liên hệ nhanh Hotline và Chat Zalo">
    <a
      :href="`https://zalo.me/${hotlineDigits}`"
      target="_blank"
      rel="noopener noreferrer"
      class="qn-float-btn qn-float-zalo"
      :aria-label="`Chat Zalo QNSOFT ${hotlineDisplay}`"
    >
      <span class="qn-float-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 3C6.8 3 2.5 6.8 2.5 11.4c0 2.5 1.2 4.7 3.2 6.2-.1 1.2-.5 2.4-1.2 3.3 1.5-.1 3-.6 4.2-1.4 1 .3 2.1.5 3.3.5 5.2 0 9.5-3.8 9.5-8.6C21.5 6.8 17.2 3 12 3Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M8.2 9.4h4.4l-4.4 5.2h4.6M15.4 9.4v5.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span class="qn-float-meta">
        <span class="qn-float-sub">Tư vấn trực tuyến</span>
        <span>Chat Zalo</span>
      </span>
    </a>

    <a
      :href="`tel:${hotlineDigits}`"
      class="qn-float-btn qn-float-hotline"
      :aria-label="`Gọi Hotline QNSOFT 24/7: ${hotlineDisplay}`"
    >
      <span class="qn-float-icon" aria-hidden="true">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </span>
      <span class="qn-float-meta">
        <span class="qn-float-sub">Hotline 24/7</span>
        <span class="tabular-nums">{{ hotlineDisplay }}</span>
      </span>
    </a>
  </aside>

  <!-- Mobile Sticky Frosted-Glass Bottom Conversion Dock (< 768px) -->
  <nav class="qn-mobile-dock no-print" aria-label="Thanh liên hệ nhanh trên di động">
    <a
      :href="`tel:${hotlineDigits}`"
      class="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-brand-deep px-2.5 text-xs font-bold text-white active:scale-[0.98] transition-transform"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
      <span>Gọi ngay</span>
    </a>

    <a
      :href="`https://zalo.me/${hotlineDigits}`"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#0068ff] px-2.5 text-xs font-bold text-white active:scale-[0.98] transition-transform"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3C6.8 3 2.5 6.8 2.5 11.4c0 2.5 1.2 4.7 3.2 6.2-.1 1.2-.5 2.4-1.2 3.3 1.5-.1 3-.6 4.2-1.4 1 .3 2.1.5 3.3.5 5.2 0 9.5-3.8 9.5-8.6C21.5 6.8 17.2 3 12 3Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
        <path d="M8.2 9.4h4.4l-4.4 5.2h4.6M15.4 9.4v5.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span>Chat Zalo</span>
    </a>

    <button
      type="button"
      class="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-ink px-2.5 text-xs font-bold text-white active:scale-[0.98] transition-transform cursor-pointer"
      @click="store.openLeadModal('Yêu cầu tư vấn & báo giá')"
    >
      <span>Nhận báo giá</span>
    </button>
  </nav>
</template>
