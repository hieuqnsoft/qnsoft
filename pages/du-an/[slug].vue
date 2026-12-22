<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useWpApi } from '~/composables/useWpApi'
import { useYoastSeo } from '~/composables/useYoastSeo'
import { useConfigStore } from '~/stores/config'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const api = useWpApi()
const store = useConfigStore()

const [{ data: project }, { data: allProjects }] = await Promise.all([
  useAsyncData(`project-detail-${slug.value}`, async () => {
    const single = await api.getSingle(slug.value, 'projects')
    if (single) return single
    const list = await api.getProjects()
    return list.find((p) => p.slug === slug.value) || null
  }),
  useAsyncData('projects-related-pool', () => api.getProjects()),
])

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Không tìm thấy dự án',
    fatal: true,
  })
}

const titleText = computed(() => toPlainText(project.value?.title) || 'Dự án QNSOFT')
const titleHtml = computed(() => toInlineHtml(project.value?.title) || 'Dự án QNSOFT')
const excerptText = computed(() => toPlainText(project.value?.excerpt))
const excerptHtml = computed(() => toInlineHtml(project.value?.excerpt))
const contentHtml = computed(() => optimizeWpHtml(extractRawHtml(project.value?.content)))
const scf = computed<Record<string, any>>(() => (project.value?.scf as any) || {})
const industryText = computed(() =>
  toPlainText(scf.value.industry_label || project.value?.categories_detail?.[0]?.name || 'Dự án số')
)
const industryHtml = computed(() =>
  toInlineHtml(scf.value.industry_label || project.value?.categories_detail?.[0]?.name || 'Dự án số')
)
const domainDisplay = computed(() => scf.value.domain_display || `${slug.value}.vn`)
const imageUrl = computed(() => project.value?.featured_image?.full || '/assets/projects/awafood.png')

const relatedProjects = computed(() => {
  return (allProjects.value || [])
    .filter((p) => p.slug !== slug.value)
    .slice(0, 3)
    .map((p: any) => ({
      slug: p.slug,
      titleText: toPlainText(p.title),
      titleHtml: toInlineHtml(p.title),
      categoryHtml: toInlineHtml(p.scf?.industry_label || p.categories_detail?.[0]?.name || 'Dự án QNSOFT'),
      image: p.featured_image?.full || '/assets/projects/awafood.png',
    }))
})

useYoastSeo(
  () => project.value?.yoast_head_json,
  () => ({
    title: `Dự án ${titleText.value} — ${industryText.value} | QNSOFT`,
    description: excerptText.value || `Hồ sơ dự án ${titleText.value} do Công ty TNHH Công nghệ QNSOFT triển khai.`,
    image: imageUrl.value,
    type: 'article',
    publishedTime: project.value?.date,
  })
)

useBreadcrumbSchema(() => [
  { name: 'Trang chủ', path: '/' },
  { name: 'Dự án', path: '/du-an' },
  { name: titleText.value, path: `/du-an/${slug.value}` },
])

useArticleSchema(() =>
  project.value
    ? {
        headline: `Dự án website ${titleText.value}`,
        description: excerptText.value || `Hồ sơ dự án ${titleText.value} do Công ty TNHH Công nghệ QNSOFT triển khai.`,
        image: imageUrl.value,
        datePublished: project.value.date,
        path: `/du-an/${slug.value}`,
      }
    : null
)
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
            <li><NuxtLink to="/du-an" class="hover:text-brand-deep transition-colors">Dự án</NuxtLink></li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li aria-current="page" class="font-semibold text-ink" v-html="titleHtml" />
          </ol>
        </nav>

        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">
            Hồ sơ dự án · <span v-html="industryHtml" />
          </p>
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
            Dự án website <span class="text-brand-deep" v-html="titleHtml" />.
          </h1>
          <div
            v-if="excerptHtml"
            class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]"
            v-html="excerptHtml"
          />

          <div class="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer"
              @click="store.openLeadModal(`Thiết kế website tương tự ${titleText}`)"
            >
              Thiết kế website tương tự
            </button>
            <NuxtLink
              to="/du-an"
              class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface"
            >
              &larr; Quay lại kho dự án
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Case Study Body -->
    <section class="qn-portfolio-bg py-14 sm:py-20">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <!-- Main Visual Frame -->
          <div class="lg:col-span-7">
            <div class="qn-glass-card rounded-[1.75rem] border border-border p-3 sm:p-5">
              <div class="overflow-hidden rounded-2xl border border-border bg-canvas shadow-sm">
                <div class="flex items-center justify-between border-b border-border bg-surface/60 px-4 py-2.5 text-xs text-ink-muted">
                  <span>{{ domainDisplay }} · Thiết kế bởi QNSOFT</span>
                  <span class="font-semibold text-brand-deep">Đã bàn giao</span>
                </div>
                <div class="aspect-[16/9] w-full overflow-hidden bg-surface">
                  <NuxtImg
                    :src="imageUrl"
                    :alt="`Ảnh giao diện dự án ${titleText} do QNSOFT thực hiện`"
                    width="1672"
                    height="941"
                    sizes="sm:100vw lg:820px"
                    format="webp"
                    quality="75"
                    preload
                    fetchpriority="high"
                    class="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Project Metadata & Details -->
          <div class="space-y-6 lg:col-span-5">
            <div class="qn-glass-card rounded-2xl border border-border p-6">
              <h2 class="text-base font-bold uppercase tracking-wider text-brand-deep">Thông tin dự án</h2>
              <dl class="mt-4 space-y-3 border-t border-border pt-4 text-sm">
                <div class="flex justify-between gap-4">
                  <dt class="text-ink-muted">Khách hàng</dt>
                  <dd class="text-right font-semibold text-ink" v-html="toInlineHtml(scf.client_name) || titleHtml" />
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-ink-muted">Lĩnh vực</dt>
                  <dd class="text-right font-medium text-ink" v-html="industryHtml" />
                </div>
                <div v-if="scf.tech_stack" class="flex justify-between gap-4">
                  <dt class="text-ink-muted">Hạng mục</dt>
                  <dd class="text-right font-medium text-ink" v-html="toInlineHtml(scf.tech_stack)" />
                </div>
                <div v-if="scf.delivery_time" class="flex justify-between gap-4">
                  <dt class="text-ink-muted">Thời gian</dt>
                  <dd class="text-right font-medium text-ink">{{ scf.delivery_time }}</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-ink-muted">Đơn vị thực hiện</dt>
                  <dd class="font-semibold text-brand-deep">QNSOFT Quy Nhơn</dd>
                </div>
              </dl>
            </div>

            <div class="rounded-2xl border border-border bg-canvas p-6">
              <div v-if="scf.challenge" class="mb-5">
                <h2 class="text-lg font-bold text-ink">Bài toán &amp; Mục tiêu</h2>
                <div class="mt-2 text-sm leading-relaxed text-ink-muted" v-html="toInlineHtml(scf.challenge)" />
              </div>
              <div v-if="scf.solution" class="mb-5">
                <h3 class="text-lg font-bold text-ink">Giải pháp QNSOFT triển khai</h3>
                <div class="mt-2 text-sm leading-relaxed text-ink-muted" v-html="toInlineHtml(scf.solution)" />
              </div>
              <div
                v-if="contentHtml"
                class="wp-content text-sm leading-relaxed text-ink-muted"
                v-html="contentHtml"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Projects -->
    <section v-if="relatedProjects.length > 0" class="qn-directory-bg border-t border-border py-16" aria-labelledby="more-projects-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="mb-8 flex items-end justify-between gap-4">
          <h2 id="more-projects-heading" class="text-2xl font-bold text-ink">Dự án tiêu biểu khác</h2>
          <NuxtLink to="/du-an" class="text-sm font-semibold text-brand-deep hover:underline">Xem tất cả &rarr;</NuxtLink>
        </div>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
          <article
            v-for="rel in relatedProjects"
            :key="rel.slug"
            class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg"
          >
            <NuxtLink :to="`/du-an/${rel.slug}`" class="block">
              <div class="aspect-[16/9] overflow-hidden bg-surface">
                <NuxtImg
                  :src="rel.image"
                  :alt="`Website ${rel.titleText}`"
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
                <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep" v-html="rel.categoryHtml" />
                <h3 class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep" v-html="rel.titleHtml" />
              </div>
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
