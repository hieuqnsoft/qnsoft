<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWpApi } from '~/composables/useWpApi'

const api = useWpApi()

const { data: postsData } = await useAsyncData('all-posts-page', () => api.getPosts({ perPage: 20 }))

const searchQuery = ref('')

const formatDate = (raw?: string) => {
  if (!raw) return '12/05/2026'
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(raw)) return raw
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return raw
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

const normalizedPosts = computed(() => {
  return (postsData.value || []).map((p) => ({
    id: p.id,
    slug: p.slug,
    titleText: toPlainText(p.title),
    titleHtml: toInlineHtml(p.title),
    excerptText: toPlainText(p.excerpt),
    excerptHtml: toInlineHtml(p.excerpt),
    categoryText: toPlainText(p.categories_detail?.[0]?.name || 'Kiến thức Web'),
    categoryHtml: toInlineHtml(p.categories_detail?.[0]?.name || 'Kiến thức Web'),
    date: formatDate(p.date),
    datetime: p.date || '2026-05-12',
    image: p.featured_image?.full || '/assets/projects/awafood.png',
  }))
})

const filteredPosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return normalizedPosts.value
  return normalizedPosts.value.filter((post) => {
    const haystack = `${post.titleText} ${post.excerptText} ${post.categoryText}`.toLowerCase()
    return haystack.includes(q)
  })
})

const featuredPost = computed(() => (!searchQuery.value.trim() ? filteredPosts.value[0] || null : null))

usePageSeo({
  title: 'Tin tức & Kiến thức Thiết kế Website, SEO | QNSOFT',
  description: 'Chia sẻ kiến thức chuyên môn về thiết kế website chuẩn SEO, quản trị Fanpage, quảng cáo trực tuyến và tối ưu hiệu năng Core Web Vitals từ QNSOFT.',
})
useBreadcrumbSchema([{ name: 'Trang chủ', path: '/' }, { name: 'Tin tức', path: '/tin-tuc' }])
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
            <li aria-current="page" class="font-semibold text-ink">Tin tức &amp; Kiến thức</li>
          </ol>
        </nav>

        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Chuyên mục biên tập</p>
          <h1 class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
            Kiến thức thiết kế web, <span class="text-brand-deep">SEO &amp; chuyển đổi số.</span>
          </h1>
          <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
            Góc chia sẻ kinh nghiệm thực chiến từ đội ngũ kỹ thuật và digital marketing tại QNSOFT giúp doanh nghiệp vận hành website hiệu quả hơn mỗi ngày.
          </p>

          <div role="search" class="mt-7 max-w-md">
            <label for="blog-search" class="sr-only">Tìm kiếm bài viết theo từ khóa</label>
            <div class="relative">
              <input
                id="blog-search"
                v-model="searchQuery"
                type="search"
                placeholder="Tìm bài viết: SEO, Fanpage, Quy Nhơn..."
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

    <!-- Dynamic Editorial List -->
    <section class="qn-editorial-bg py-14 sm:py-20" aria-labelledby="blog-list-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <h2 id="blog-list-heading" class="sr-only">Danh sách bài viết mới nhất</h2>

        <!-- Featured Editorial Highlight -->
        <article
          v-if="featuredPost"
          class="qn-glass-card group mb-10 grid grid-cols-1 overflow-hidden rounded-[1.75rem] border border-border lg:grid-cols-12"
        >
          <div class="aspect-[16/10] bg-surface lg:col-span-5 lg:aspect-auto">
            <img
              :src="featuredPost.image"
              :alt="featuredPost.titleText"
              width="1024"
              height="1024"
              fetchpriority="high"
              class="h-full w-full object-cover object-center"
            >
          </div>
          <div class="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div class="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                <span class="rounded-full bg-brand-soft px-3 py-0.5 font-semibold text-brand-deep">Bài nổi bật</span>
                <span class="font-semibold text-brand-deep" v-html="featuredPost.categoryHtml" />
                <span aria-hidden="true">&middot;</span>
                <time :datetime="featuredPost.datetime" class="tabular-nums">{{ featuredPost.date }}</time>
              </div>
              <h3 class="mt-3 text-2xl font-bold leading-snug text-ink group-hover:text-brand-deep">
                <NuxtLink :to="`/tin-tuc/${featuredPost.slug}`">
                  <span v-html="featuredPost.titleHtml" />
                </NuxtLink>
              </h3>
              <div
                class="mt-3 text-base leading-relaxed text-ink-muted line-clamp-3"
                v-html="featuredPost.excerptHtml"
              />
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-border pt-4">
              <span class="text-xs text-ink-muted">Thời gian đọc: 5 phút</span>
              <NuxtLink :to="`/tin-tuc/${featuredPost.slug}`" class="text-sm font-semibold text-brand-deep hover:underline">
                Đọc bài viết đầy đủ &rarr;
              </NuxtLink>
            </div>
          </div>
        </article>

        <!-- Article Grid -->
        <div v-if="filteredPosts.length > 0" class="grid grid-cols-1 gap-6 md:grid-cols-3">
          <article
            v-for="post in filteredPosts"
            :key="post.id"
            class="qn-glass-card group flex flex-col justify-between rounded-2xl border border-border p-6 transition-colors hover:border-brand-deep/40"
          >
            <div>
              <div class="flex items-center gap-2 text-xs text-ink-muted">
                <span class="font-semibold text-brand-deep" v-html="post.categoryHtml" />
                <span aria-hidden="true">&middot;</span>
                <time :datetime="post.datetime" class="tabular-nums">{{ post.date }}</time>
              </div>
              <h3 class="mt-3 text-lg font-bold leading-snug text-ink group-hover:text-brand-deep">
                <NuxtLink :to="`/tin-tuc/${post.slug}`">
                  <span v-html="post.titleHtml" />
                </NuxtLink>
              </h3>
              <div
                class="mt-2.5 text-sm leading-relaxed text-ink-muted line-clamp-3"
                v-html="post.excerptHtml"
              />
            </div>
            <div class="mt-5 border-t border-border pt-4">
              <NuxtLink :to="`/tin-tuc/${post.slug}`" class="text-sm font-semibold text-brand-deep hover:underline">
                Đọc bài viết &rarr;
              </NuxtLink>
            </div>
          </article>
        </div>

        <div
          v-else
          class="rounded-2xl border border-border bg-canvas p-10 text-center"
        >
          <p class="text-base font-semibold text-ink">Không tìm thấy bài viết phù hợp với từ khóa "{{ searchQuery }}".</p>
          <button
            type="button"
            class="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-brand-deep px-5 text-sm font-semibold text-white cursor-pointer"
            @click="searchQuery = ''"
          >
            Xem lại tất cả bài viết
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
