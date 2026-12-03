<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const is404 = computed(() => props.error?.statusCode === 404)

useSeoMeta({
  title: () => (is404.value ? '404 — Không tìm thấy trang | QNSOFT' : `Lỗi ${props.error?.statusCode || 500} | QNSOFT`),
  description: 'Đường dẫn bạn truy cập không tồn tại hoặc đã được chuyển sang chuyên mục mới tại Công ty TNHH Công nghệ QNSOFT.',
  robots: 'noindex, nofollow',
})

const handleGoHome = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout>
    <section class="qn-page-hero border-b border-border py-20 sm:py-28">
      <div class="qn-atmosphere" aria-hidden="true">
        <div class="qn-glow qn-glow-a" />
        <div class="qn-glow qn-glow-b" />
        <div class="qn-ribbon qn-ribbon-a" />
        <div class="qn-ribbon qn-ribbon-b" />
      </div>

      <div class="relative z-10 mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-brand-deep">
          Mã lỗi {{ error?.statusCode || 404 }}
        </p>
        <h1 class="mt-3 text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
          {{ is404 ? 'Không tìm thấy trang bạn yêu cầu.' : 'Đã xảy ra sự cố tạm thời.' }}
        </h1>
        <p class="mt-4 text-base leading-relaxed text-ink-muted">
          {{ is404
            ? 'Đường dẫn có thể đã thay đổi hoặc nội dung không còn tồn tại. Bạn có thể quay về trang chủ hoặc khám phá hệ sinh thái dịch vụ QNSOFT bên dưới.'
            : (error?.statusMessage || 'Vui lòng thử tải lại trang hoặc quay về trang chủ QNSOFT.') }}
        </p>

        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover cursor-pointer"
            @click="handleGoHome"
          >
            Về trang chủ QNSOFT
          </button>
          <NuxtLink
            to="/dich-vu"
            class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-canvas px-6 text-sm font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep"
          >
            Xem dịch vụ
          </NuxtLink>
          <NuxtLink
            to="/lien-he"
            class="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-canvas px-6 text-sm font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep"
          >
            Liên hệ hỗ trợ
          </NuxtLink>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>
