<script setup lang="ts">
import { useConfigStore } from '~/stores/config'
import { useWpApi } from '~/composables/useWpApi'

const store = useConfigStore()
const api = useWpApi()

// Inject global Organization / LocalBusiness + WebSite JSON-LD
useSiteSchema()

// Fetch site configuration and menu on SSR & Client
const { data: siteData } = await useAsyncData('site-initial-config', async () => {
  try {
    const [cfg, menu] = await Promise.all([
      api.getConfig(),
      api.getMenu('primary_menu')
    ])
    return { cfg, menu }
  } catch (err) {
    console.error('Failed to load initial site config:', err)
    return null
  }
})

if (siteData.value) {
  store.config = siteData.value.cfg
  store.primaryMenu = siteData.value.menu
}

// Inject Dynamic Favicon into <head>
useHead(() => {
  const favicon = store.config.branding?.favicon
  const links: Array<Record<string, any>> = []

  if (favicon) {
    const isSvg = favicon.endsWith('.svg')
    const isPng = favicon.endsWith('.png')
    links.push({
      key: 'favicon',
      rel: 'icon',
      href: favicon,
      type: isSvg ? 'image/svg+xml' : (isPng ? 'image/png' : 'image/x-icon')
    })
    links.push({
      key: 'apple-touch-icon',
      rel: 'apple-touch-icon',
      href: favicon
    })
  } else {
    links.push({
      key: 'favicon',
      rel: 'icon',
      href: '/favicon.svg',
      type: 'image/svg+xml'
    })
    links.push({
      key: 'apple-touch-icon',
      rel: 'apple-touch-icon',
      href: '/favicon.svg'
    })
  }

  return {
    link: links
  }
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

