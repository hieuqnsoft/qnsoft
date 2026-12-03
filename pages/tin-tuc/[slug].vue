<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useWpApi } from "~/composables/useWpApi";
import { useYoastSeo } from "~/composables/useYoastSeo";
import { useConfigStore } from "~/stores/config";

const route = useRoute();
const slug = computed(() => String(route.params.slug || ""));
const api = useWpApi();
const store = useConfigStore();

const [{ data: post }, { data: allPosts }] = await Promise.all([
  useAsyncData(`post-detail-${slug.value}`, async () => {
    const single = await api.getSingle(slug.value, "post");
    if (single) return single;
    const list = await api.getPosts({ perPage: 50 });
    return list.find((p) => p.slug === slug.value) || null;
  }),
  useAsyncData("posts-related-pool", () => api.getPosts({ perPage: 10 })),
]);

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Không tìm thấy bài viết",
    fatal: true,
  });
}

const formatDate = (raw?: string) => {
  if (!raw) return "12/05/2026";
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(raw)) return raw;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const titleText = computed(
  () => toPlainText(post.value?.title) || "Bài viết QNSOFT",
);
const titleHtml = computed(
  () => toInlineHtml(post.value?.title) || "Bài viết QNSOFT",
);
const excerptText = computed(() => toPlainText(post.value?.excerpt));
const excerptHtml = computed(() => toInlineHtml(post.value?.excerpt));
const contentHtml = computed(() => extractRawHtml(post.value?.content));
const categoryHtml = computed(() =>
  toInlineHtml(post.value?.categories_detail?.[0]?.name || "Kiến thức Web"),
);
const formattedDate = computed(() => formatDate(post.value?.date));
const imageUrl = computed(
  () => post.value?.featured_image?.full || "/assets/projects/awafood.png",
);

const relatedPosts = computed(() => {
  return (allPosts.value || [])
    .filter((p) => p.slug !== slug.value)
    .slice(0, 4)
    .map((p) => ({
      slug: p.slug,
      titleHtml: toInlineHtml(p.title),
      categoryHtml: toInlineHtml(
        p.categories_detail?.[0]?.name || "Kiến thức Web",
      ),
      date: formatDate(p.date),
    }));
});

useYoastSeo(
  () => post.value?.yoast_head_json,
  () => ({
    title: `${titleText.value} | Tin tức QNSOFT`,
    description:
      excerptText.value ||
      `Chia sẻ chuyên môn từ đội ngũ QNSOFT: ${titleText.value}`,
    image: imageUrl.value,
    type: "article",
    publishedTime: post.value?.date,
    modifiedTime: post.value?.date,
    author: "Công ty TNHH Công nghệ QNSOFT",
  }),
);

useBreadcrumbSchema(() => [
  { name: "Trang chủ", path: "/" },
  { name: "Tin tức", path: "/tin-tuc" },
  { name: titleText.value, path: `/tin-tuc/${slug.value}` },
]);

useArticleSchema(() =>
  post.value
    ? {
        headline: titleText.value,
        description:
          excerptText.value ||
          `Chia sẻ chuyên môn từ đội ngũ QNSOFT: ${titleText.value}`,
        image: imageUrl.value,
        datePublished: post.value.date,
        path: `/tin-tuc/${slug.value}`,
      }
    : null,
);
</script>

<template>
  <div>
    <!-- Hero -->
    <section
      class="qn-page-hero border-b border-border pt-8 pb-12 sm:pt-12 sm:pb-16"
    >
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
              <NuxtLink to="/" class="hover:text-brand-deep transition-colors"
                >Trang chủ</NuxtLink
              >
            </li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li>
              <NuxtLink
                to="/tin-tuc"
                class="hover:text-brand-deep transition-colors"
                >Tin tức</NuxtLink
              >
            </li>
            <li aria-hidden="true" class="text-ink-muted/60">/</li>
            <li
              aria-current="page"
              class="font-semibold text-ink"
              v-html="categoryHtml"
            />
          </ol>
        </nav>

        <div class="max-w-3xl">
          <p
            class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep"
          >
            <span v-html="categoryHtml" /> · {{ formattedDate }} · 5 phút đọc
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
        </div>
      </div>
    </section>

    <!-- Main Article & Sidebar -->
    <section class="qn-editorial-bg py-12 sm:py-16">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <!-- Main Article -->
          <article
            class="rounded-[1.5rem] border border-border bg-canvas p-6 sm:p-10 lg:col-span-8"
          >
            <figure
              class="mb-8 overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <img
                :src="imageUrl"
                :alt="titleText"
                width="1024"
                height="1024"
                fetchpriority="high"
                class="aspect-[16/9] w-full object-cover object-center"
              />
            </figure>

            <div
              class="wp-content text-base leading-relaxed text-ink-muted"
              v-html="contentHtml"
            />

            <!-- Article CTA Box -->
            <div
              class="mt-10 rounded-2xl border border-brand-deep/20 bg-brand-soft/65 p-6"
            >
              <h2 class="text-lg font-bold text-ink">
                Cần tư vấn trực tiếp cho website doanh nghiệp của bạn?
              </h2>
              <p class="mt-2 text-sm text-ink-muted">
                Đội ngũ QNSOFT tại TP. Quy Nhơn sẵn sàng kiểm tra miễn phí
                website hiện tại hoặc đề xuất lộ trình thiết kế mới chuẩn SEO.
              </p>
              <div class="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  class="inline-flex min-h-10 items-center justify-center rounded-full bg-brand-deep px-5 text-sm font-semibold text-white hover:bg-brand-hover cursor-pointer"
                  @click="store.openLeadModal('Thiết kế Website chuẩn SEO')"
                >
                  Đặt lịch tư vấn miễn phí
                </button>
                <NuxtLink
                  to="/thiet-ke-website"
                  class="inline-flex min-h-10 items-center justify-center rounded-full border border-border bg-canvas px-5 text-sm font-semibold text-ink hover:bg-surface"
                >
                  Xem dịch vụ Thiết kế Web
                </NuxtLink>
              </div>
            </div>
          </article>

          <!-- Sticky Sidebar -->
          <aside class="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            <div class="qn-glass-card rounded-2xl border border-border p-5">
              <p
                class="text-xs font-semibold uppercase tracking-wider text-brand-deep"
              >
                Hỗ trợ nhanh 24/7
              </p>
              <p class="mt-2 text-sm leading-relaxed text-ink-muted">
                Cần tư vấn chuyên sâu về thiết kế website, SEO tổng thể hoặc Web
                App? Liên hệ trực tiếp QNSOFT Quy Nhơn.
              </p>
              <div class="mt-4 flex flex-col gap-2">
                <a
                  href="tel:0902599444"
                  class="inline-flex min-h-10 items-center justify-center rounded-full bg-brand-deep px-4 text-sm font-semibold text-white hover:bg-brand-hover tabular-nums"
                >
                  Hotline: 0902 599 444
                </a>
                <NuxtLink
                  to="/tin-tuc"
                  class="inline-flex min-h-10 items-center justify-center rounded-full border border-border bg-canvas px-4 text-sm font-semibold text-ink hover:bg-surface"
                >
                  &larr; Quay lại mục Tin tức
                </NuxtLink>
              </div>
            </div>

            <div v-if="relatedPosts.length > 0" class="space-y-3">
              <p
                class="text-xs font-semibold uppercase tracking-wider text-ink-muted"
              >
                Bài viết liên quan
              </p>
              <article
                v-for="rel in relatedPosts"
                :key="rel.slug"
                class="qn-glass-card rounded-2xl border border-border p-5 transition-colors hover:border-brand-deep/40"
              >
                <p class="text-xs font-semibold text-brand-deep">
                  <span v-html="rel.categoryHtml" /> &middot;
                  <span class="tabular-nums font-normal text-ink-muted">{{
                    rel.date
                  }}</span>
                </p>
                <h3
                  class="mt-2 text-base font-bold text-ink hover:text-brand-deep"
                >
                  <NuxtLink :to="`/tin-tuc/${rel.slug}`">
                    <span v-html="rel.titleHtml" />
                  </NuxtLink>
                </h3>
              </article>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>
