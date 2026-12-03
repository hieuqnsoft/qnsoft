<script setup lang="ts">
import { onMounted } from 'vue'
import { useConfigStore } from '~/stores/config'
import TheNavbar from '~/components/TheNavbar.vue'
import TheFooter from '~/components/TheFooter.vue'
import LeadModal from '~/components/LeadModal.vue'
import FloatingContact from '~/components/FloatingContact.vue'

const store = useConfigStore()

onMounted(async () => {
  if (!store.config?.branding?.site_name || store.config.branding.site_name === 'QNSOFT') {
    await store.fetchInitialData()
  }
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-canvas text-ink antialiased selection:bg-brand-soft selection:text-brand-deep">
    <!-- Skip to main content link -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
    >
      Chuyển đến nội dung chính
    </a>

    <!-- Main Top Navbar -->
    <TheNavbar />

    <!-- Main Page Content -->
    <main id="main-content" class="flex-1">
      <slot />
    </main>

    <!-- Global Footer -->
    <TheFooter />

    <!-- Floating Contact Channels (Hotline & Zalo) -->
    <FloatingContact />

    <!-- Global Native Consultation Dialog -->
    <LeadModal />
  </div>
</template>
