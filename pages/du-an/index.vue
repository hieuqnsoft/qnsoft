<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWpApi } from '~/composables/useWpApi'
import { useConfigStore } from '~/stores/config'
import type { ProjectItem } from '~/types/api'

const api = useWpApi()
const store = useConfigStore()

const { data: projectsData } = await useAsyncData('all-projects-page', () => api.getProjects())

const searchQuery = ref('')
const activeTab = ref<'all' | 'corp' | 'service' | 'edu'>('all')

const resolveGroup = (p: ProjectItem): 'corp' | 'service' | 'edu' => {
  const catType = (p.scf?.category_type || '').toLowerCase()
  if (catType === 'corp' || catType === 'service' || catType === 'edu') return catType
  const termSlug = p.categories_detail?.[0]?.slug?.toLowerCase() || ''
  if (termSlug.includes('du-lich') || termSlug.includes('fb')) return 'service'
  if (termSlug.includes('bat-dong-san') || termSlug.includes('giao-duc')) return 'edu'
  return 'corp'
}

const normalizedProjects = computed(() => {
  return (projectsData.value || []).map((p: any) => ({
    id: p.id,
    slug: p.slug,
    titleText: toPlainText(p.title),
    titleHtml: toInlineHtml(p.title),
    categoryText: toPlainText(p.scf?.industry_label || p.categories_detail?.[0]?.name || 'Dự án QNSOFT'),
    categoryHtml: toInlineHtml(p.scf?.industry_label || p.categories_detail?.[0]?.name || 'Dự án QNSOFT'),
    group: resolveGroup(p),
    image: p.featured_image?.full || '/assets/projects/awafood.png',
    descText: toPlainText(p.excerpt),
    descHtml: toInlineHtml(p.excerpt),
    tech: p.scf?.tech_stack || '',
    client: p.scf?.client_name || '',
  }))
})

const tabs = computed(() => [
  { id: 'all' as const, label: `Tất cả (${normalizedProjects.value.length})` },
  { id: 'corp' as const, label: 'Doanh nghiệp & Xuất khẩu' },
  { id: 'service' as const, label: 'Du lịch & F&B' },
  { id: 'edu' as const, label: 'Bất động sản & Giáo dục' },
])

const filteredProjects = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return normalizedProjects.value.filter((item) => {
    const matchTab = activeTab.value === 'all' || item.group === activeTab.value
    if (!matchTab) return false
    if (!q) return true
    const haystack = `${item.titleText} ${item.categoryText} ${item.descText} ${item.tech} ${item.client}`.toLowerCase()
    return haystack.includes(q)
  })
})

usePageSeo({
  title: 'Kho 300+ Dự án Website & Web App tiêu biểu | QNSOFT',
  description: 'Khám phá các dự án thiết kế website doanh nghiệp, du lịch, thương mại điện tử và Web App thực tế do Công ty TNHH Công nghệ QNSOFT triển khai.',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Dự án', path: '/du-an' }])
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="qn-page-hero border-b border-border pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div class="qn-atmosphere" aria-hidden="true">
        <div class="qn-glow qn-glow-a" />
        <div class="qn-glow qn-glow-b" />
        <div class="qn-ribbon qn-ribbon-a" />
        <div class="qn-ribbon qn-ribbon-b" />
      </div>
      <div class="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" class="mb-6">
          <ol class="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <li><NuxtLink to="/" class="hover:text-brand-deep transition-colors">Trang chủ</NuxtLink></li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li aria-current="page" class="font-semibold text-ink">Dự án</li>
          </ol>
        </nav>

        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Hồ sơ năng lực thực tế</p>
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
            Dự án đã triển khai cho <span class="text-brand-deep">300+ khách hàng.</span>
          </h1>
          <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
            Mỗi dự án là một giải pháp thiết kế riêng theo nhận diện thương hiệu và đặc thù vận hành của từng doanh nghiệp tại Bình Định và trên toàn quốc.
          </p>

          <div role="search" class="mt-7 max-w-md">
            <label for="project-search" class="sr-only">Tìm kiếm dự án theo ngành nghề hoặc tên khách hàng</label>
            <div class="relative">
              <input
                id="project-search"
                v-model="searchQuery"
                type="search"
                placeholder="Tìm dự án: du lịch, nội thất, nông sản..."
                class="w-full rounded-full border border-border bg-white/90 py-3 pr-5 pl-11 text-sm text-ink shadow-2xs backdrop-blur-md placeholder:text-ink-muted/70"
              >
              <svg class="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" stroke-linecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Dynamic Portfolio Grid -->
    <section class="qn-portfolio-bg py-14 sm:py-20" aria-labelledby="portfolio-catalog-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <h2 id="portfolio-catalog-heading" class="sr-only">Danh sách dự án QNSOFT</h2>

        <div class="portfolio-tablist" role="tablist" aria-label="Phân loại dự án QNSOFT">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            role="tab"
            class="portfolio-tab"
            :aria-selected="activeTab === tab.id ? 'true' : 'false'"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>

        <div v-if="filteredProjects.length > 0" class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="project in filteredProjects"
            :key="project.id"
            class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg"
          >
            <NuxtLink :to="`/du-an/${project.slug}`" class="block">
              <div class="aspect-[16/9] overflow-hidden bg-surface">
                <NuxtImg
                  :src="project.image"
                  :alt="`Website ${project.titleText}`"
                  width="1672"
                  height="941"
                  sizes="sm:100vw md:50vw lg:400px"
                  format="webp"
                  quality="75"
                  loading="lazy"
                  decoding="async"
                  class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div class="p-5">
                <span
                  class="tabular-nums text-[11px] font-medium uppercase tracking-wider text-brand-deep"
                  v-html="project.categoryHtml"
                />
                <h3
                  class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep"
                  v-html="project.titleHtml"
                />
                <div
                  class="mt-1.5 text-sm text-ink-muted line-clamp-2"
                  v-html="project.descHtml"
                />
              </div>
            </NuxtLink>
          </article>
        </div>

        <div
          v-else
          class="mt-8 rounded-2xl border border-border bg-canvas p-10 text-center"
        >
          <p class="text-base font-semibold text-ink">Không tìm thấy dự án phù hợp với từ khóa "{{ searchQuery }}".</p>
          <button
            type="button"
            class="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-brand-deep px-5 text-sm font-semibold text-white cursor-pointer"
            @click="searchQuery = ''; activeTab = 'all'"
          >
            Xem lại tất cả dự án
          </button>
        </div>

        <!-- Bottom CTA -->
        <div class="mt-14 qn-pricing-bar rounded-[1.5rem] border border-brand-deep/15 p-6 sm:p-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Bắt đầu dự án của bạn</p>
            <h3 class="mt-1.5 text-xl font-bold text-ink sm:text-2xl">Bạn cần thiết kế website riêng theo ngành nghề?</h3>
            <p class="mt-1.5 text-sm text-ink-muted">Liên hệ QNSOFT để xem thêm demo theo lĩnh vực và nhận báo giá chi tiết miễn phí.</p>
          </div>
          <button
            type="button"
            class="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer"
            @click="store.openLeadModal('Thiết kế Website chuẩn SEO')"
          >
            Yêu cầu tư vấn miễn phí &rarr;
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
