<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWpApi } from '~/composables/useWpApi'
import { useYoastSeo } from '~/composables/useYoastSeo'
import { useConfigStore } from '~/stores/config'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'

export interface ServiceDefaults {
  slug: string
  orderNum: string
  breadcrumbLabel: string
  badge: string
  titlePrefix: string
  titleHighlight: string
  subtitle: string
  startingPrice: string
  deliveryTime: string
  ctaLabel: string
  seoTitle: string
  seoDescription: string
  seoImage: string
  lowPrice?: string
  highPrice?: string
  highlights: Array<{ title: string; description: string }>
  deliverables: string[]
}

const props = defineProps<{
  defaults: ServiceDefaults
}>()

const api = useWpApi()
const store = useConfigStore()
const pageRoot = ref<HTMLElement | null>(null)
useQnsoftInteractions(pageRoot)

const [{ data: page }, { data: projectsData }] = await Promise.all([
  useAsyncData(`service-page-${props.defaults.slug}`, () =>
    api.getSingle(props.defaults.slug, 'page')
  ),
  useAsyncData('service-related-projects', () => api.getProjects()),
])

const scf = computed<Record<string, any>>(() => (page.value?.scf as any) || {})

const badgeText = computed(() => scf.value.badge_text || props.defaults.badge)
const titlePrefix = computed(() => scf.value.title_prefix || props.defaults.titlePrefix)
const titleHighlight = computed(() => scf.value.title_highlight || props.defaults.titleHighlight)
const subtitle = computed(
  () =>
    scf.value.solution ||
    scf.value.pain_point ||
    toPlainText(page.value?.excerpt) ||
    props.defaults.subtitle
)
const startingPrice = computed(() => scf.value.starting_price || props.defaults.startingPrice)
const ctaLabel = computed(() => scf.value.cta_text || props.defaults.ctaLabel)
const hotline = computed(() => store.config?.contact?.hotline || '0902 599 444')

const highlights = computed(() => {
  if (Array.isArray(scf.value.commitments_list) && scf.value.commitments_list.length > 0) {
    return scf.value.commitments_list.map((c: any) => ({
      title: c.title || '',
      description: c.description || '',
    }))
  }
  return props.defaults.highlights
})

const deliverables = computed(() => {
  if (Array.isArray(scf.value.features_list) && scf.value.features_list.length > 0) {
    return scf.value.features_list
      .map((f: any) => (typeof f === 'string' ? f : f?.feature_text || ''))
      .filter(Boolean)
  }
  return props.defaults.deliverables
})

const faqs = computed(() => {
  if (Array.isArray(scf.value.service_faqs) && scf.value.service_faqs.length > 0) {
    return scf.value.service_faqs.filter((f: any) => f.question && f.answer)
  }
  return []
})

const wpExtraContent = computed(() => {
  const html = optimizeWpHtml(extractRawHtml(page.value?.content))
  return toPlainText(html).length > 0 ? html : ''
})

const relatedProjects = computed(() => {
  const list = projectsData.value || []
  if (list.length > 0) {
    return list.slice(0, 3).map((p: any) => ({
      slug: p.slug,
      title: toPlainText(p.title),
      category: toPlainText(p.scf?.industry_label || p.categories_detail?.[0]?.name || 'Dự án QNSOFT'),
      image: p.featured_image?.full || '/assets/projects/awafood.png',
    }))
  }
  return [
    { slug: 'awafood-jsc', title: 'Awafood JSC', category: 'Nông sản & Xuất khẩu', image: '/assets/projects/awafood.png' },
    { slug: 'golden-life-travel', title: 'Golden Life Travel', category: 'Du lịch & Lữ hành', image: '/assets/projects/goldenlife.png' },
    { slug: 'dai-thanh-furniture', title: 'Đại Thành Furniture', category: 'Nội thất xuất khẩu', image: '/assets/projects/daithanh.png' },
  ]
})

useYoastSeo(
  () => page.value?.yoast_head_json,
  () => ({
    title: props.defaults.seoTitle,
    description: props.defaults.seoDescription,
    image: props.defaults.seoImage,
  })
)

useBreadcrumbSchema([
  { name: 'Trang chủ', path: '/' },
  { name: 'Dịch vụ', path: '/dich-vu' },
  { name: props.defaults.breadcrumbLabel, path: `/${props.defaults.slug}` },
])

useServiceSchema({
  name: `Dịch vụ ${props.defaults.breadcrumbLabel}`,
  description: props.defaults.seoDescription,
  lowPrice: props.defaults.lowPrice,
  highPrice: props.defaults.highPrice,
})

useFaqSchema(() => faqs.value)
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
            <li><NuxtLink to="/dich-vu" class="hover:text-brand-deep transition-colors">Dịch vụ</NuxtLink></li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li aria-current="page" class="font-semibold text-ink">{{ defaults.breadcrumbLabel }}</li>
          </ol>
        </nav>

        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep" v-html="toInlineHtml(badgeText)" />
            <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
              <span v-html="toInlineHtml(titlePrefix)" />
              <span class="text-brand-deep"> <span v-html="toInlineHtml(titleHighlight)" /></span>
            </h1>
            <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]" v-html="toInlineHtml(subtitle)" />

            <div class="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-consult
                :data-consult-service="defaults.slug"
                class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer"
              >
                {{ ctaLabel }}
              </button>
              <NuxtLink to="/bang-gia" class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface">
                Xem bảng giá chi tiết
              </NuxtLink>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="qn-bento-card-dark rounded-[1.5rem] border border-white/10 p-6 text-white">
              <p class="text-xs font-semibold uppercase tracking-wider text-brand">Tóm tắt hạng mục {{ defaults.orderNum }}</p>
              <dl class="mt-4 space-y-3.5 border-t border-white/15 pt-4 text-sm">
                <div class="flex justify-between gap-4">
                  <dt class="text-white/65">Chi phí tham khảo</dt>
                  <dd class="tabular-nums font-bold text-brand">{{ startingPrice }}</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-white/65">Thời gian triển khai</dt>
                  <dd class="font-semibold text-white">{{ defaults.deliveryTime }}</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-white/65">Hỗ trợ kỹ thuật</dt>
                  <dd class="tabular-nums font-semibold text-white">24/7 · {{ hotline }}</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-white/65">Phạm vi phục vụ</dt>
                  <dd class="font-semibold text-white">Quy Nhơn &amp; Toàn quốc</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Advantages & Deliverables -->
    <section class="qn-bento-section py-16 sm:py-20" aria-labelledby="srv-highlights-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Giá trị cốt lõi</p>
            <h2 id="srv-highlights-heading" class="mt-2 text-[clamp(1.65rem,2.5vw,2.25rem)] font-bold tracking-[-0.025em] text-ink">
              Điểm khác biệt khi triển khai {{ defaults.breadcrumbLabel }} tại QNSOFT.
            </h2>
            <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <article
                v-for="(item, idx) in highlights"
                :key="idx"
                class="qn-bento-card-light rounded-2xl border border-border p-6"
              >
                <h3 class="text-lg font-bold text-ink" v-html="toInlineHtml(item.title)" />
                <p class="mt-2 text-sm leading-relaxed text-ink-muted" v-html="toInlineHtml(item.description)" />
              </article>
            </div>
          </div>

          <div class="qn-glass-card rounded-[1.5rem] border border-border p-6 sm:p-7 lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hạng mục bàn giao</p>
            <h3 class="mt-2 text-xl font-bold text-ink">Những gì doanh nghiệp nhận được</h3>
            <ul class="mt-5 space-y-3.5 border-t border-border pt-5">
              <li
                v-for="(feat, fIdx) in deliverables"
                :key="fIdx"
                class="flex items-start gap-3 text-sm text-ink"
              >
                <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span>
                <span v-html="toInlineHtml(feat)" />
              </li>
            </ul>
            <div class="mt-6 border-t border-border pt-5">
              <button
                type="button"
                data-open-consult
                :data-consult-service="defaults.slug"
                class="flex min-h-11 w-full items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer"
              >
                Yêu cầu tư vấn hạng mục này &rarr;
              </button>
            </div>
          </div>
        </div>

        <!-- Optional WordPress Editor Content -->
        <div v-if="wpExtraContent" class="mt-12 rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-10">
          <div class="wp-content" v-html="wpExtraContent" />
        </div>
      </div>
    </section>

    <!-- Dynamic Service FAQs (if entered in SCF) -->
    <section v-if="faqs.length" class="qn-editorial-bg border-t border-border py-14 sm:py-16">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Giải đáp câu hỏi</p>
        <h2 class="mt-2 text-[clamp(1.5rem,2.4vw,2rem)] font-bold text-ink">Câu hỏi thường gặp về {{ defaults.breadcrumbLabel }}</h2>
        <div class="mt-7 grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:items-start">
          <details
            v-for="(faq, idx) in faqs"
            :key="idx"
            class="faq-item"
            :open="idx === 0"
          >
            <summary><span v-html="toInlineHtml(faq.question)" /><span class="faq-plus" aria-hidden="true">+</span></summary>
            <div class="faq-answer" v-html="toInlineHtml(faq.answer)" />
          </details>
        </div>
      </div>
    </section>

    <!-- Related Real QNSOFT Projects -->
    <section class="qn-directory-bg border-y border-border py-16 sm:py-20" aria-labelledby="srv-projects-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Dự án liên quan</p>
            <h2 id="srv-projects-heading" class="mt-2 text-[clamp(1.65rem,2.4vw,2.15rem)] font-bold text-ink">Các dự án tiêu biểu đã triển khai</h2>
          </div>
          <NuxtLink to="/du-an" class="text-sm font-semibold text-brand-deep hover:underline">Xem toàn bộ 300+ dự án &rarr;</NuxtLink>
        </div>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-3 qn-mobile-snap">
          <article
            v-for="prj in relatedProjects"
            :key="prj.slug"
            class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg"
          >
            <NuxtLink :to="`/du-an/${prj.slug}`" class="block">
              <div class="aspect-[16/9] overflow-hidden bg-surface">
                <NuxtImg
                  :src="prj.image"
                  :alt="`Dự án ${prj.title}`"
                  width="1672"
                  height="941"
                  sizes="sm:85vw md:45vw lg:400px"
                  format="webp"
                  quality="75"
                  loading="lazy"
                  decoding="async"
                  class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div class="p-5">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep">{{ prj.category }}</span>
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep">{{ prj.title }}</h3>
              </div>
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
