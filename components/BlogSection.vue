<script setup lang="ts">
import { computed } from 'vue'
import type { PostItem } from '~/types/api'

const props = defineProps<{
  posts?: PostItem[]
}>()

const fallbackArticles = [
  {
    slug: 'tieu-chi-thiet-ke-website-chuan-seo-tai-quy-nhon',
    category: 'Thiết kế Web',
    date: '12/05/2026',
    datetime: '2026-05-12',
    titleHtml: 'Tiêu chí chọn đơn vị thiết kế website uy tín cho doanh nghiệp tại Quy Nhơn',
    excerptHtml: 'Đánh giá hạ tầng kỹ thuật, cấu trúc chuẩn SEO, tốc độ tải trang và cam kết đồng hành bảo trì trước khi ký hợp đồng.',
  },
  {
    slug: 'phan-quyen-quan-tri-fanpage-doanh-nghiep',
    category: 'Digital Marketing',
    date: '28/04/2026',
    datetime: '2026-04-28',
    titleHtml: 'Phân quyền quản trị Fanpage và phối hợp kênh quảng cáo hiệu quả',
    excerptHtml: 'Hướng dẫn thiết lập các cấp quyền quản trị an toàn, đồng bộ chuyển đổi giữa Website và chiến dịch Facebook, Google Ads.',
  },
  {
    slug: 'bo-cong-cu-seo-cot-loi-cho-website-doanh-nghiep',
    category: 'SEO &amp; Hiệu năng',
    date: '15/04/2026',
    datetime: '2026-04-15',
    titleHtml: 'Bộ công cụ theo dõi SEO &amp; Core Web Vitals cốt lõi sau khi ra mắt web',
    excerptHtml: 'Cách đo lường chỉ số LCP, INP, CLS và lập kế hoạch nội dung định kỳ giúp website duy trì lưu lượng tự nhiên ổn định.',
  },
]

const formatDate = (raw?: string) => {
  if (!raw) return '12/05/2026'
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(raw)) return raw
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return raw
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

const articles = computed(() => {
  if (props.posts && props.posts.length > 0) {
    return props.posts.slice(0, 3).map((p) => ({
      slug: p.slug,
      category: toInlineHtml(p.categories_detail?.[0]?.name || 'Kiến thức Web'),
      date: formatDate(p.date),
      datetime: p.date || '2026-05-12',
      titleHtml: toInlineHtml(p.title),
      excerptHtml: toInlineHtml(p.excerpt),
    }))
  }
  return fallbackArticles
})
</script>

<template>
  <section class="qn-editorial-bg border-t border-border py-16 sm:py-20" aria-labelledby="blog-heading">
    <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">Tin tức &amp; Kiến thức</p>
          <h2 id="blog-heading" class="mt-2 text-[clamp(1.75rem,2.7vw,2.35rem)] font-bold tracking-[-0.025em] text-ink">
            Chia sẻ chuyên môn từ đội ngũ QNSOFT.
          </h2>
        </div>
        <NuxtLink to="/tin-tuc" class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline">
          <span>Đọc thêm tại chuyên mục Tin tức</span>
          <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <article
          v-for="article in articles"
          :key="article.slug"
          class="group flex flex-col justify-between rounded-2xl border border-border bg-canvas p-6 transition-colors hover:border-brand-deep/40"
        >
          <div>
            <div class="flex items-center gap-2 tabular-nums text-xs text-ink-muted">
              <span class="text-brand-deep font-medium" v-html="article.category" />
              <span aria-hidden="true">&middot;</span>
              <time :datetime="article.datetime">{{ article.date }}</time>
            </div>
            <h3 class="mt-3 text-lg font-bold leading-snug text-ink group-hover:text-brand-deep">
              <NuxtLink :to="`/tin-tuc/${article.slug}`">
                <span v-html="article.titleHtml" />
              </NuxtLink>
            </h3>
            <div
              class="mt-2.5 text-sm leading-relaxed text-ink-muted line-clamp-3"
              v-html="article.excerptHtml"
            />
          </div>
          <div class="mt-5 pt-4 border-t border-border">
            <NuxtLink :to="`/tin-tuc/${article.slug}`" class="text-sm font-semibold text-brand-deep group-hover:underline">
              Đọc bài viết &rarr;
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
