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

// Server-Side Data Fetching
const { data: page } = await useAsyncData(`page-${slug.value}`, () =>
  api.getSingle(slug.value, 'page')
)

// Prevent Soft-404 on SSR when WP page does not exist
if (!page.value) {
  const event = useRequestEvent()
  if (event) {
    setResponseStatus(event, 404, 'Page Not Found')
  }
}

const titleText = computed(() => toPlainText(page.value?.title) || 'Trang không tìm thấy')
const titleHtml = computed(() => toInlineHtml(page.value?.title) || 'Trang không tìm thấy')
const excerptText = computed(() => toPlainText(page.value?.excerpt))
const excerptHtml = computed(() => toInlineHtml(page.value?.excerpt))
const contentHtml = computed(() => optimizeWpHtml(extractRawHtml(page.value?.content)))
const featuredImage = computed(() => page.value?.featured_image?.full || '')
const hotlineDisplay = computed(() => store.config?.contact?.hotline || '0902 599 444')
const hotlineDigits = computed(() => hotlineDisplay.value.replace(/\s+/g, ''))

const quickLinks = [
  { to: '/dich-vu', label: 'Hệ sinh thái Dịch vụ QNSOFT' },
  { to: '/du-an', label: 'Kho 300+ Dự án đã bàn giao' },
  { to: '/bang-gia', label: 'Bảng giá thiết kế Website & App' },
  { to: '/ho-so-nang-luc', label: 'Hồ sơ năng lực Online' },
  { to: '/thanh-toan', label: 'Thông tin thanh toán (Vietcombank)' },
  { to: '/lien-he', label: 'Liên hệ tư vấn trực tiếp' },
]

// Yoast SEO SSR Injection (with noindex for 404)
useYoastSeo(
  () => page.value?.yoast_head_json,
  () => ({
    title: page.value ? `${titleText.value} | QNSOFT` : 'Không tìm thấy trang | QNSOFT',
    description: excerptText.value || 'Thông tin giới thiệu, dịch vụ và chính sách từ Công ty TNHH Công nghệ QNSOFT.',
    image: featuredImage.value || undefined,
    type: 'website',
    noindex: !page.value,
  })
)

useBreadcrumbSchema(() =>
  page.value
    ? [
        { name: 'Trang chủ', path: '/' },
        { name: titleText.value, path: `/${slug.value}` },
      ]
    : []
)
</script>

<template>
  <div>
    <!-- Editorial Hero Stage -->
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
            <li>
              <NuxtLink to="/" class="hover:text-brand-deep transition-colors">Trang chủ</NuxtLink>
            </li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li aria-current="page" class="font-semibold text-ink" v-html="titleHtml" />
          </ol>
        </nav>

        <div class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">
            {{ page ? 'Thông tin chính thức · QNSOFT' : 'Lỗi 404 · Không tìm thấy nội dung' }}
          </p>
          <h1
            class="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink"
            v-html="titleHtml"
          />
          <div
            v-if="excerptHtml"
            class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]"
            v-html="excerptHtml"
          />
          <p v-else-if="!page" class="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
            Đường dẫn bạn truy cập không tồn tại hoặc nội dung đã được chuyển sang chuyên mục mới.
          </p>
        </div>
      </div>
    </section>

    <!-- Main Content Section -->
    <section class="qn-editorial-bg py-12 sm:py-16">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <!-- Found Page -->
        <div v-if="page" class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <!-- Main Editorial Card -->
          <article class="rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-10 lg:col-span-8">
            <figure
              v-if="featuredImage"
              class="mb-8 overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <NuxtImg
                :src="featuredImage"
                :alt="titleText"
                width="1200"
                height="675"
                sizes="sm:100vw lg:820px"
                format="webp"
                quality="75"
                preload
                fetchpriority="high"
                decoding="async"
                class="aspect-[16/9] w-full object-cover object-center"
              />
            </figure>

            <div
              class="wp-content text-base leading-relaxed text-ink-muted"
              v-html="contentHtml || '<p>Nội dung đang được cập nhật từ hệ thống QNSOFT.</p>'"
            />

            <!-- Bottom Consultation CTA -->
            <div class="mt-10 rounded-2xl border border-brand-deep/20 bg-brand-soft/65 p-6">
              <h2 class="text-lg font-bold text-ink">
                Cần tư vấn chi tiết hơn từ đội ngũ QNSOFT?
              </h2>
              <p class="mt-2 text-sm text-ink-muted">
                Chuyên viên kỹ thuật tại TP. Quy Nhơn luôn sẵn sàng hỗ trợ giải đáp, khảo sát yêu cầu và gửi báo giá miễn phí.
              </p>
              <div class="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  class="inline-flex min-h-10 items-center justify-center rounded-full bg-brand-deep px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer"
                  @click="store.openLeadModal(titleText)"
                >
                  Yêu cầu tư vấn miễn phí
                </button>
                <NuxtLink
                  to="/"
                  class="inline-flex min-h-10 items-center justify-center rounded-full border border-border bg-canvas px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
                >
                  &larr; Quay lại trang chủ
                </NuxtLink>
              </div>
            </div>
          </article>

          <!-- Sticky Corporate Sidebar -->
          <aside class="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            <div class="qn-glass-card rounded-2xl border border-border p-6">
              <p class="text-xs font-semibold uppercase tracking-wider text-brand-deep">Hỗ trợ nhanh 24/7</p>
              <h2 class="mt-2 text-lg font-bold text-ink">CÔNG TY TNHH CÔNG NGHỆ QNSOFT</h2>
              <p class="mt-2 text-sm leading-relaxed text-ink-muted">
                182 Hai Bà Trưng, TP. Quy Nhơn, Tỉnh Bình Định · MST: <span class="tabular-nums font-medium text-ink">4101597485</span>
              </p>
              <div class="mt-5 flex flex-col gap-2.5">
                <a
                  :href="`tel:${hotlineDigits}`"
                  class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover tabular-nums"
                >
                  Gọi Hotline: {{ hotlineDisplay }}
                </a>
                <a
                  :href="`https://zalo.me/${hotlineDigits}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-canvas px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
                >
                  Chat Zalo trực tuyến
                </a>
              </div>
            </div>

            <nav aria-label="Liên kết nhanh QNSOFT" class="qn-glass-card rounded-2xl border border-border p-6">
              <p class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Chuyên mục liên quan</p>
              <ul class="mt-3 space-y-1">
                <li v-for="item in quickLinks" :key="item.to">
                  <NuxtLink
                    :to="item.to"
                    class="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface hover:text-brand-deep"
                  >
                    <span>{{ item.label }}</span>
                    <span aria-hidden="true" class="text-ink-muted">&rarr;</span>
                  </NuxtLink>
                </li>
              </ul>
            </nav>
          </aside>
        </div>

        <!-- Clean 404 Not Found State -->
        <div v-else class="mx-auto max-w-2xl rounded-[1.5rem] border border-border bg-canvas p-8 text-center sm:p-12">
          <span class="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-xl font-extrabold text-brand-deep tabular-nums">
            404
          </span>
          <h2 class="mt-5 text-2xl font-bold text-ink">Không tìm thấy trang yêu cầu</h2>
          <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">
            Bạn có thể quay về Trang chủ, khám phá hệ sinh thái dịch vụ hoặc liên hệ trực tiếp Hotline <strong class="tabular-nums text-ink">{{ hotlineDisplay }}</strong> để được hỗ trợ ngay.
          </p>
          <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
            <NuxtLink
              to="/"
              class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Về trang chủ
            </NuxtLink>
            <NuxtLink
              to="/dich-vu"
              class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-canvas px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface"
            >
              Xem dịch vụ
            </NuxtLink>
            <NuxtLink
              to="/lien-he"
              class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-canvas px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface"
            >
              Liên hệ tư vấn
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
