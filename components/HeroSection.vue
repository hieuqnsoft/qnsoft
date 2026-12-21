<script setup lang="ts">
import { ref, computed } from 'vue'
import { useConfigStore } from '~/stores/config'

const props = defineProps<{
  fields?: Record<string, any>
}>()

const store = useConfigStore()

const defaultDemos = [
  {
    name: 'Awafood JSC',
    url: 'awafood.com · Thiết kế bởi QNSOFT',
    link: '/du-an/awafood-jsc',
    desktopImg: '/assets/projects/awafood.png',
    desktopAlt: 'Giao diện website doanh nghiệp Awafood JSC do QNSOFT thiết kế',
    title: 'Awafood JSC — Website Doanh nghiệp Xuất khẩu',
    meta: 'Thiết kế giao diện độc quyền · Đa ngôn ngữ · Tối ưu Core Web Vitals',
  },
  {
    name: 'Golden Life Travel',
    url: 'goldenlifetravel.vn · Thiết kế bởi QNSOFT',
    link: '/du-an/golden-life-travel',
    desktopImg: '/assets/projects/goldenlife.png',
    desktopAlt: 'Giao diện website Công ty du lịch Golden Life Travel do QNSOFT thiết kế',
    title: 'Golden Life Travel — Cổng đặt tour du lịch Quy Nhơn',
    meta: 'Hệ thống quản lý lịch trình tour · Chuẩn SEO du lịch · Đặt tour trực tuyến',
  },
  {
    name: 'Đại Thành Furniture',
    url: 'daithanhfurniture.vn · Thiết kế bởi QNSOFT',
    link: '/du-an/dai-thanh-furniture',
    desktopImg: '/assets/projects/daithanh.png',
    desktopAlt: 'Giao diện website Công ty gỗ Đại Thành Furniture do QNSOFT thiết kế',
    title: 'Đại Thành Furniture — Nội thất gỗ xuất khẩu Bình Định',
    meta: 'Danh mục sản phẩm trực quan · Tối ưu hình ảnh sắc nét · Liên hệ báo giá nhanh',
  },
]

const heroBadge = computed(() => props.fields?.hero_badge || 'QNSOFT · QUY NHƠN, BÌNH ĐỊNH')
const heroTitle = computed(() => props.fields?.hero_title || 'Thiết kế website & giải pháp số')
const heroTitleHighlight = computed(() => props.fields?.hero_title_highlight || 'chuyên nghiệp.')
const heroSubtitle = computed(
  () =>
    props.fields?.hero_subtitle ||
    'Công ty TNHH Công nghệ QNSOFT đồng hành cùng doanh nghiệp xây dựng website chuẩn SEO, lập trình Web App quản trị và triển khai tăng trưởng trực tuyến bền vững.'
)
const heroCtaPrimary = computed(() => props.fields?.hero_cta_primary || 'Yêu cầu tư vấn miễn phí')
const heroCtaSecondary = computed(() => props.fields?.hero_cta_secondary || 'Xem 300+ dự án')
const heroPillars = computed(() => {
  if (Array.isArray(props.fields?.hero_pillars) && props.fields.hero_pillars.length > 0) {
    return props.fields.hero_pillars
  }
  return [
    { label: 'Thiết kế riêng', value: 'Chuẩn nhận diện' },
    { label: 'Hiệu năng', value: 'Chuẩn SEO & Mobile' },
    { label: 'Đồng hành', value: 'Hỗ trợ 24/7' },
  ]
})

const heroDemos = computed(() => {
  if (Array.isArray(props.fields?.hero_demos) && props.fields.hero_demos.length > 0) {
    return props.fields.hero_demos.map((d: any) => ({
      name: d.name || 'Dự án QNSOFT',
      url: d.url || 'thietkewebquynhon.com · Thiết kế bởi QNSOFT',
      link: d.link || '/du-an',
      desktopImg: typeof d.image === 'string' ? d.image : d.image?.url || '/assets/projects/awafood.png',
      desktopAlt: d.title || 'Dự án do QNSOFT thiết kế',
      title: d.title || 'Dự án QNSOFT',
      meta: d.meta || 'Thiết kế giao diện độc quyền · Chuẩn SEO',
    }))
  }
  return defaultDemos
})

const activeIndex = ref(0)
const activeDemo = computed(() => heroDemos.value[activeIndex.value] || heroDemos.value[0])
</script>

<template>
  <section class="qn-hero-stage border-b border-border pt-6 pb-10 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
    <div class="qn-atmosphere" aria-hidden="true">
      <div class="qn-glow qn-glow-a" />
      <div class="qn-glow qn-glow-b" />
      <div class="qn-glow qn-glow-c" />
      <div class="qn-ribbon qn-ribbon-a" />
      <div class="qn-ribbon qn-ribbon-b" />
    </div>

    <div class="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        <!-- Left editorial column -->
        <div class="lg:col-span-5">
          <div class="mb-3.5 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-ink-muted shadow-2xs backdrop-blur-md">
            <span class="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
            <span class="font-semibold tracking-wide text-ink">{{ heroBadge }}</span>
          </div>

          <h1 class="text-[1.875rem] sm:text-[clamp(2.25rem,4.1vw,3.5rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
            <span v-html="toInlineHtml(heroTitle)" /> <span class="text-brand-deep" v-html="toInlineHtml(heroTitleHighlight)" />
          </h1>

          <div
            class="mt-3.5 sm:mt-5 max-w-xl text-[0.9375rem] sm:text-[1.0625rem] leading-relaxed text-ink-muted"
            v-html="toInlineHtml(heroSubtitle)"
          />

          <!-- Multipage primary actions -->
          <div class="mt-6 sm:mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <button
              type="button"
              class="inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-brand-deep px-4 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer"
              @click="store.openLeadModal('Thiết kế Website chuẩn SEO')"
            >
              <span>{{ heroCtaPrimary }}</span>
              <svg class="hidden sm:block" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <NuxtLink
              to="/du-an"
              class="inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-canvas px-4 sm:px-6 text-xs sm:text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-surface"
            >
              {{ heroCtaSecondary }}
            </NuxtLink>
          </div>

          <!-- Concise capability pillars -->
          <dl class="mt-6 sm:mt-9 grid grid-cols-3 gap-2 sm:gap-4 sm:border-t sm:border-border sm:pt-6">
            <div
              v-for="(pillar, idx) in heroPillars"
              :key="idx"
              class="rounded-xl border border-border/80 bg-white/75 p-2.5 text-center backdrop-blur-xs sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-left"
            >
              <dt class="tabular-nums text-[10px] sm:text-xs text-ink-muted">{{ pillar.label }}</dt>
              <dd class="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold sm:font-semibold text-ink">{{ pillar.value }}</dd>
            </div>
          </dl>
        </div>

        <!-- Right interactive browser showcase -->
        <div class="lg:col-span-7">
          <div class="qn-glass-card rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/90 p-2.5 sm:p-5">
            <!-- Top bar: interactive project switcher -->
            <div class="mb-2.5 sm:mb-3 flex items-center justify-between gap-2 px-1">
              <div class="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                <span class="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span class="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span class="h-2.5 w-2.5 rounded-full bg-slate-300" />
              </div>
              <div class="flex flex-nowrap items-center gap-1.5 overflow-x-auto qn-no-scrollbar w-full sm:w-auto" role="group" aria-label="Xem nhanh dự án QNSOFT">
                <button
                  v-for="(demo, idx) in heroDemos"
                  :key="demo.link"
                  type="button"
                  :aria-pressed="activeIndex === idx"
                  :class="
                    activeIndex === idx
                      ? 'rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white transition-colors cursor-pointer'
                      : 'rounded-full bg-canvas px-3 py-1 text-xs font-medium text-ink-muted transition-colors hover:text-ink cursor-pointer'
                  "
                  @click="activeIndex = idx"
                >
                  {{ demo.name }}
                </button>
              </div>
            </div>

            <!-- Browser Showcase Frame -->
            <div class="overflow-hidden rounded-2xl border border-border bg-canvas shadow-sm">
              <div class="flex items-center justify-between gap-2 border-b border-border bg-surface/60 px-3.5 py-2">
                <span class="truncate tabular-nums text-[11px] text-ink-muted">{{ activeDemo.url }}</span>
                <NuxtLink :to="activeDemo.link" class="shrink-0 tabular-nums text-[11px] font-medium text-brand-deep hover:underline">
                  Chi tiết &nearr;
                </NuxtLink>
              </div>
              <div class="aspect-[16/10] w-full overflow-hidden bg-surface">
                <NuxtImg
                  :src="activeDemo.desktopImg"
                  :alt="activeDemo.desktopAlt"
                  width="1024"
                  height="1024"
                  sizes="sm:100vw md:640px lg:720px"
                  format="webp"
                  quality="75"
                  preload
                  fetchpriority="high"
                  class="h-full w-full object-cover object-center transition-opacity duration-300"
                />
              </div>
            </div>

            <!-- Active project caption strip -->
            <div class="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-canvas px-4 py-2.5 border border-border/80">
              <div>
                <p class="text-sm font-semibold text-ink">{{ activeDemo.title }}</p>
                <p class="text-xs text-ink-muted">{{ activeDemo.meta }}</p>
              </div>
              <NuxtLink to="/thiet-ke-website" class="text-xs font-semibold text-brand-deep hover:underline whitespace-nowrap">
                Xem giải pháp Website &rarr;
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
