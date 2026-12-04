<script setup lang="ts">
import { computed } from 'vue'
import type { ServiceItem } from '~/types/api'
import { useConfigStore } from '~/stores/config'

const props = defineProps<{
  services?: ServiceItem[]
  fields?: Record<string, any> | null
}>()

const store = useConfigStore()

const ecosystemEyebrow = computed(() => props.fields?.ecosystem_eyebrow || 'Hệ sinh thái dịch vụ QNSOFT')
const ecosystemTitle = computed(
  () => props.fields?.ecosystem_title || 'Giải pháp công nghệ & tăng trưởng số toàn diện.'
)
const ecosystemSubtitle = computed(
  () =>
    props.fields?.directory_subtitle ||
    'Lựa chọn đúng giải pháp phù hợp với mục tiêu kinh doanh và giai đoạn chuyển đổi số của doanh nghiệp bạn.'
)

interface UnifiedServiceCard {
  slug: string
  to: string
  num: string
  title: string
  desc: string
  meta: string
  price: string
  icon: 'monitor' | 'code' | 'chart' | 'doc' | 'shield' | 'server'
  dark?: boolean
}

const defaultCards: UnifiedServiceCard[] = [
  {
    slug: 'thiet-ke-website',
    to: '/thiet-ke-website',
    num: '01',
    title: 'Thiết kế Website chuẩn SEO',
    desc: 'Giao diện độc quyền theo ngành, tối ưu tốc độ Core Web Vitals, chuẩn SEO Google và dễ quản trị.',
    meta: 'Responsive · SEO · SSL',
    price: 'Từ 6 triệu',
    icon: 'monitor',
  },
  {
    slug: 'lap-trinh-web-app',
    to: '/lap-trinh-web-app',
    num: '02',
    title: 'Lập trình Web App & CRM',
    desc: 'Phần mềm quản lý đơn hàng, kho vận, đặt lịch và hệ thống nội bộ bám sát quy trình doanh nghiệp.',
    meta: 'CRM · API · Phân quyền',
    price: 'Theo yêu cầu',
    icon: 'code',
    dark: true,
  },
  {
    slug: 'quang-cao-online',
    to: '/quang-cao-online',
    num: '03',
    title: 'Quảng cáo Online đa kênh',
    desc: 'Chiến dịch Google Ads, Facebook & TikTok Ads tiếp cận đúng khách hàng mục tiêu, đo chuyển đổi rõ.',
    meta: 'Google · Meta · TikTok',
    price: 'Tối ưu ROI',
    icon: 'chart',
  },
  {
    slug: 'content-marketing',
    to: '/content-marketing',
    num: '04',
    title: 'Content Marketing & SEO',
    desc: 'Biên tập bài viết chuẩn SEO chuyên sâu, phủ từ khóa ngành giúp tăng trưởng lưu lượng tự nhiên bền vững.',
    meta: 'E-E-A-T · On-page SEO',
    price: 'Từ 3,5tr/tháng',
    icon: 'doc',
  },
  {
    slug: 'cham-soc-website',
    to: '/cham-soc-website',
    num: '05',
    title: 'Chăm sóc & Bảo trì Web',
    desc: 'Giám sát uptime 24/7, sao lưu dữ liệu định kỳ, quét mã độc và hỗ trợ cập nhật nội dung nhanh chóng.',
    meta: 'Backup · Bảo mật 24/7',
    price: 'Từ 900k/tháng',
    icon: 'shield',
  },
  {
    slug: 'hosting-ten-mien',
    to: '/hosting-ten-mien',
    num: '06',
    title: 'Hosting NVMe & Tên miền',
    desc: 'Lưu trữ SSD NVMe tốc độ cao, tặng SSL miễn phí, đăng ký tên miền chính chủ và Email doanh nghiệp.',
    meta: 'NVMe · VNNIC · Email',
    price: 'Từ 46k/năm',
    icon: 'server',
  },
]

const serviceCards = computed<UnifiedServiceCard[]>(() => {
  const wpList = props.services || []
  return defaultCards.map((card) => {
    const match = wpList.find((s) => s.slug === card.slug)
    if (!match) return card
    const scf = (match.scf || {}) as Record<string, any>
    return {
      ...card,
      title: toPlainText(match.title) || card.title,
      desc: scf.short_desc || toPlainText(match.excerpt) || card.desc,
      meta: scf.tag || card.meta,
      price: scf.starting_price || card.price,
    }
  })
})
</script>

<template>
  <section
    id="services"
    class="qn-bento-section border-b border-border py-12 sm:py-16 lg:py-20"
    aria-labelledby="ecosystem-heading"
  >
    <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <!-- Compact Editorial Header -->
      <div class="mb-7 sm:mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div class="max-w-2xl">
          <p
            class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep"
            v-html="toInlineHtml(ecosystemEyebrow)"
          />
          <h2
            id="ecosystem-heading"
            class="mt-2 text-[1.5rem] sm:text-[clamp(1.75rem,2.6vw,2.35rem)] font-bold leading-tight tracking-[-0.025em] text-ink"
            v-html="toInlineHtml(ecosystemTitle)"
          />
          <p
            class="mt-2 text-sm sm:text-base text-ink-muted"
            v-html="toInlineHtml(ecosystemSubtitle)"
          />
        </div>

        <div class="flex items-center justify-between md:justify-end gap-3 shrink-0">
          <span class="text-[11px] font-medium text-ink-muted md:hidden">Vuốt ngang xem 6 dịch vụ &rarr;</span>
          <NuxtLink
            to="/dich-vu"
            class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-deep hover:underline"
          >
            <span>Xem tất cả dịch vụ</span>
            <span aria-hidden="true">&rarr;</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Unified 3x2 Service Grid (Horizontal Scroll-Snap Deck on Mobile) -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 qn-mobile-snap">
        <article
          v-for="item in serviceCards"
          :key="item.slug"
          class="group relative flex flex-col justify-between rounded-[1.35rem] p-5 sm:p-6 transition-all hover:-translate-y-0.5 hover:shadow-md"
          :class="
            item.dark
              ? 'qn-bento-card-dark border border-white/10 text-white'
              : 'qn-bento-card-light border border-border/90 hover:border-brand-deep/40'
          "
        >
          <div>
            <!-- Top Icon & Price Pill -->
            <div class="flex items-center justify-between gap-3">
              <span
                class="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
                :class="
                  item.dark
                    ? 'border-white/15 bg-white/10 text-brand'
                    : 'border-border bg-brand-soft/70 text-brand-deep'
                "
              >
                <svg v-if="item.icon === 'monitor'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 20h8M12 18v2" /></svg>
                <svg v-else-if="item.icon === 'code'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m8 9-3 3 3 3M16 9l3 3-3 3M13.5 6l-3 12" /></svg>
                <svg v-else-if="item.icon === 'chart'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 17l6-6 4 4 7-7" /><path d="M14 8h6v6" /></svg>
                <svg v-else-if="item.icon === 'doc'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6M8 13h8M8 17h5" /></svg>
                <svg v-else-if="item.icon === 'shield'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                <svg v-else width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="18" height="6" rx="1.5" /><path d="M7 7h.01M7 17h.01" /></svg>
              </span>

              <span
                class="rounded-full px-2.5 py-1 text-[11px] font-semibold tabular-nums"
                :class="
                  item.dark
                    ? 'bg-brand/20 text-brand'
                    : 'bg-surface text-ink-muted'
                "
              >
                {{ item.price }}
              </span>
            </div>

            <!-- Title & Concise Copy -->
            <h3
              class="mt-4 text-lg font-bold tracking-tight transition-colors"
              :class="item.dark ? 'text-white' : 'text-ink group-hover:text-brand-deep'"
            >
              {{ item.title }}
            </h3>
            <p
              class="mt-2 text-sm leading-relaxed line-clamp-2"
              :class="item.dark ? 'text-white/75' : 'text-ink-muted'"
            >
              {{ item.desc }}
            </p>
          </div>

          <!-- Footer Row -->
          <div
            class="mt-5 flex items-center justify-between border-t pt-3.5"
            :class="item.dark ? 'border-white/12' : 'border-border/80'"
          >
            <span
              class="text-xs font-medium"
              :class="item.dark ? 'text-white/60' : 'text-ink-muted'"
            >
              {{ item.meta }}
            </span>
            <NuxtLink
              :to="item.to"
              class="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold after:absolute after:inset-0 group-hover:underline"
              :class="item.dark ? 'text-brand' : 'text-brand-deep'"
            >
              <span>Chi tiết</span>
              <span aria-hidden="true">&rarr;</span>
            </NuxtLink>
          </div>
        </article>
      </div>

      <!-- Compact Local SEO & Quick Consultation Strip -->
      <div class="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-white/80 p-3.5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div class="flex flex-wrap items-center gap-2 text-xs">
          <span class="font-semibold uppercase tracking-wider text-ink-muted">Chuyên trang khu vực:</span>
          <NuxtLink
            to="/thiet-ke-website-quy-nhon"
            class="inline-flex items-center gap-1 rounded-full border border-brand-deep/30 bg-brand-soft/70 px-3 py-1 font-semibold text-brand-deep transition-colors hover:bg-brand-deep hover:text-white"
          >
            <span>Thiết kế Website Quy Nhơn</span>
            <span aria-hidden="true">&rarr;</span>
          </NuxtLink>
          <NuxtLink
            to="/thiet-ke-website-gia-lai"
            class="inline-flex items-center gap-1 rounded-full border border-brand-deep/30 bg-brand-soft/70 px-3 py-1 font-semibold text-brand-deep transition-colors hover:bg-brand-deep hover:text-white"
          >
            <span>Thiết kế Website Gia Lai</span>
            <span aria-hidden="true">&rarr;</span>
          </NuxtLink>
        </div>

        <button
          type="button"
          class="inline-flex min-h-9 shrink-0 items-center justify-center rounded-full bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer"
          @click="store.openLeadModal('Tư vấn giải pháp dịch vụ QNSOFT')"
        >
          Chưa biết chọn gói nào? Tư vấn miễn phí
        </button>
      </div>
    </div>
  </section>
</template>
