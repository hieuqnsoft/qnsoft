<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWpApi } from '~/composables/useWpApi'
import { useYoastSeo } from '~/composables/useYoastSeo'
import { useConfigStore } from '~/stores/config'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

const props = defineProps<{
  slug: string
  path: string
  defaultTitle: string
  defaultExcerpt: string
  seoTitle: string
  seoDescription: string
}>()

const api = useWpApi()
const store = useConfigStore()
const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

const { data: page } = await useAsyncData(`policy-${props.slug}`, () =>
  api.getSingle(props.slug, 'page')
)

const titleHtml = computed(() => toInlineHtml(page.value?.title) || props.defaultTitle)
const titleText = computed(() => toPlainText(page.value?.title) || props.defaultTitle)
const excerptHtml = computed(() => toInlineHtml(page.value?.excerpt) || props.defaultExcerpt)
const wpContentHtml = computed(() => {
  const html = optimizeWpHtml(extractRawHtml(page.value?.content))
  return toPlainText(html).length > 0 ? html : ''
})

const hotline = computed(() => store.config?.contact?.hotline || '0902 599 444')
const hotlineDigits = computed(() => hotline.value.replace(/\s+/g, ''))
const email = computed(() => store.config?.contact?.email || 'info@thietkewebquynhon.com')

const policyLinks = [
  { to: '/chinh-sach/quy-trinh-trien-khai', label: 'Quy trình thiết kế & bàn giao' },
  { to: '/chinh-sach/bao-hanh-bao-tri', label: 'Chính sách bảo hành & bảo trì' },
  { to: '/chinh-sach/bao-mat-thong-tin', label: 'Chính sách bảo mật thông tin' },
  { to: '/chinh-sach/phuong-thuc-thanh-toan', label: 'Phương thức thanh toán' },
]

useYoastSeo(
  () => page.value?.yoast_head_json,
  () => ({
    title: props.seoTitle,
    description: props.seoDescription,
  })
)

useBreadcrumbSchema([
  { name: 'Trang chủ', path: '/' },
  { name: titleText.value, path: props.path },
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
            <li class="font-semibold text-ink">Chính sách &amp; Hỗ trợ</li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li aria-current="page" class="font-semibold text-ink" v-html="titleHtml" />
          </ol>
        </nav>

        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hỗ trợ &amp; Chính sách · QNSOFT</p>
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink" v-html="titleHtml" />
          <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]" v-html="excerptHtml" />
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
                <li v-for="item in policyLinks" :key="item.to">
                  <NuxtLink
                    :to="item.to"
                    :aria-current="item.to === path ? 'page' : undefined"
                    class="block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors"
                    :class="item.to === path ? 'bg-brand-soft font-semibold text-brand-deep' : 'text-ink-muted hover:bg-surface hover:text-ink'"
                  >
                    {{ item.label }}
                  </NuxtLink>
                </li>
              </ul>
            </nav>
          </aside>

          <article class="rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-10 lg:col-span-8">
            <div v-if="wpContentHtml" class="wp-content" v-html="wpContentHtml" />
            <div v-else class="divide-y divide-border/70 space-y-6">
              <slot />
            </div>

            <div class="mt-10 border-t border-border pt-6 text-sm text-ink-muted">
              Mọi thắc mắc liên quan đến chính sách, vui lòng liên hệ <strong>Công ty TNHH Công nghệ QNSOFT</strong> — Hotline/Zalo:
              <a :href="`tel:${hotlineDigits}`" class="tabular-nums font-semibold text-brand-deep hover:underline">{{ hotline }}</a>
              hoặc Email:
              <a :href="`mailto:${email}`" class="font-semibold text-brand-deep hover:underline">{{ email }}</a>.
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
