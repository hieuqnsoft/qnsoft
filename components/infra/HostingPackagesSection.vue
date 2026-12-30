<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  Cpu,
  HardDrive,
  MemoryStick,
  Globe,
  Check,
  Gift,
  SlidersHorizontal,
  ArrowRight,
  X,
  Server,
  ShieldCheck,
} from 'lucide-vue-next'
import type { HostingCategoryItem, HostingPlanItem } from '~/types/inet'

const props = defineProps<{
  categories: HostingCategoryItem[]
  totalPlans: number
  source: 'live' | 'fallback'
}>()

const emit = defineEmits<{
  (e: 'register-hosting', payload: { category: HostingCategoryItem; plan: HostingPlanItem; defaultMonths: number }): void
  (e: 'open-consult', note: string): void
}>()

const activeType = ref<string>(props.categories[0]?.type || 'cloud-hosting')
const selectedMonths = ref<number>(12)
const inspectingPlan = ref<{ category: HostingCategoryItem; plan: HostingPlanItem } | null>(null)
const specsDialogRef = ref<HTMLDialogElement | null>(null)
const cardsDeckRef = ref<HTMLElement | null>(null)

const billingTerms = [
  { months: 3, label: '3 tháng', shortLabel: '3T' },
  { months: 6, label: '6 tháng', shortLabel: '6T' },
  { months: 12, label: '12 tháng', shortLabel: '12T', note: 'Phổ biến' },
  { months: 24, label: '24 tháng', shortLabel: '24T' },
  { months: 36, label: '36 tháng', shortLabel: '36T' },
]

const selectCategory = (type: string, event?: MouseEvent) => {
  activeType.value = type
  if (cardsDeckRef.value) {
    cardsDeckRef.value.scrollTo({ left: 0, behavior: 'smooth' })
  }
  const el = event?.currentTarget as HTMLElement | null
  if (el && window.innerWidth < 768) {
    el.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' })
  }
}

watch(
  () => props.categories,
  (cats) => {
    if (cats.length && !cats.some(c => c.type === activeType.value)) {
      activeType.value = cats[0].type
    }
  },
  { immediate: true }
)

const activeCategory = computed<HostingCategoryItem | undefined>(() => {
  return props.categories.find(c => c.type === activeType.value) || props.categories[0]
})

const formatVnd = (amount: number) => {
  if (!amount) return 'Liên hệ'
  return new Intl.NumberFormat('vi-VN').format(Math.round(amount)) + 'đ'
}

const getCoreMetrics = (plan: HostingPlanItem) => {
  const h = plan.highlights || {}
  if (plan.type === 'seo-class-c') {
    return [
      { label: 'Địa chỉ IP', value: h.ipCount ? `${h.ipCount} IP` : 'Đa IP', icon: Globe },
      { label: 'Dải Class C', value: h.classCCount ? `${h.classCCount} dải C` : 'Nhiều dải', icon: Server },
      { label: 'Dung lượng', value: h.storage || 'SSD NVMe', icon: HardDrive },
      { label: 'Website', value: h.websites || 'Đa site', icon: Cpu },
    ]
  }
  if (plan.type === 'reseller') {
    return [
      { label: 'Dung lượng', value: h.storage || 'SSD', icon: HardDrive },
      { label: 'Tài khoản', value: h.accounts || 'Không giới hạn', icon: Globe },
      { label: 'Băng thông', value: h.bandwidth || 'Không giới hạn', icon: Server },
      { label: 'Quản trị', value: h.panel || 'cPanel / WHM', icon: Cpu },
    ]
  }

  return [
    { label: 'CPU', value: h.cpu || h.chip || 'Xeon / EPYC', icon: Cpu },
    { label: 'RAM', value: h.ram || 'Tối ưu cao', icon: MemoryStick },
    { label: 'Ổ cứng', value: h.storage || 'NVMe SSD', icon: HardDrive },
    { label: 'Website', value: h.websites || 'Không giới hạn', icon: Globe },
  ]
}

const getPerkLines = (plan: HostingPlanItem): string[] => {
  const h = plan.highlights || {}
  const lines: string[] = []
  if (h.chip) lines.push(`Vi xử lý: ${h.chip}`)
  if (h.bandwidth) lines.push(`Băng thông: ${h.bandwidth}`)
  if (h.ssl) lines.push(`Chứng chỉ SSL: ${h.ssl}`)
  if (h.backup) lines.push(`Sao lưu dữ liệu: ${h.backup}`)
  if (h.panel) lines.push(`Bảng điều khiển: ${h.panel}`)
  if (lines.length < 4) {
    lines.push('Hỗ trợ chuyển dữ liệu website miễn phí')
  }
  return lines.slice(0, 5)
}

const openSpecsModal = (category: HostingCategoryItem, plan: HostingPlanItem) => {
  inspectingPlan.value = { category, plan }
  const dialog = specsDialogRef.value
  if (dialog && !dialog.open) {
    try {
      dialog.showModal()
    } catch {
      dialog.setAttribute('open', '')
    }
  }
}

const closeSpecsModal = () => {
  inspectingPlan.value = null
  if (specsDialogRef.value?.open) {
    specsDialogRef.value.close()
  }
}

const onSpecsBackdropClick = (event: MouseEvent) => {
  if (event.target === specsDialogRef.value) {
    closeSpecsModal()
  }
}

const selectFromSpecsModal = () => {
  if (!inspectingPlan.value) return
  const payload = {
    category: inspectingPlan.value.category,
    plan: inspectingPlan.value.plan,
    defaultMonths: selectedMonths.value,
  }
  closeSpecsModal()
  emit('register-hosting', payload)
}
</script>

<template>
  <section id="goi-hosting" class="qn-bento-section py-12 sm:py-20" aria-labelledby="hosting-packages-heading">
    <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <!-- Section Heading -->
      <div class="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
        <div class="max-w-3xl">
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-deep sm:text-xs">
            Hạ tầng lưu trữ tốc độ cao · QNSOFT
          </p>
          <h2 id="hosting-packages-heading" class="mt-2 text-[clamp(1.55rem,2.7vw,2.45rem)] font-extrabold tracking-[-0.025em] text-ink">
            Các gói Hosting NVMe tại QNSOFT.
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-ink-muted sm:mt-2.5 sm:text-[0.96875rem]">
            Toàn bộ {{ totalPlans }} gói Hosting sử dụng hạ tầng Cloud NVMe tốc độ cao, tặng chứng chỉ SSL miễn phí, sao lưu định kỳ và đội ngũ kỹ sư QNSOFT hỗ trợ cài đặt trọn gói.
          </p>
        </div>

        <div class="hidden flex-wrap items-center gap-2 sm:flex lg:shrink-0">
          <span class="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-2xs">
            <ShieldCheck class="h-4 w-4 text-brand-deep" aria-hidden="true" />
            <span>Kích hoạt trong 15 phút · Hỗ trợ 24/7</span>
          </span>
        </div>
      </div>

      <!-- Category Tabs Bar (1-row horizontal scroll-snap on mobile, clean wrap on md+) -->
      <div class="mt-5 sm:mt-8">
        <div
          class="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 qn-no-scrollbar md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
          role="tablist"
          aria-label="Danh mục gói Hosting"
        >
          <button
            v-for="cat in categories"
            :key="cat.type"
            :id="`hosting-tab-${cat.type}`"
            type="button"
            role="tab"
            :aria-selected="activeCategory?.type === cat.type"
            class="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer sm:px-4 sm:py-2.5 sm:text-sm"
            :class="activeCategory?.type === cat.type
              ? 'border-ink bg-ink text-white shadow-sm'
              : 'border-border bg-white/95 text-ink hover:border-brand/60 hover:bg-brand-soft/40'"
            @click="selectCategory(cat.type, $event)"
          >
            <span>{{ cat.shortLabel }}</span>
            <span
              class="tabular-nums rounded-full px-2 py-0.5 text-[11px] font-bold"
              :class="activeCategory?.type === cat.type
                ? 'bg-white/15 text-brand'
                : 'bg-surface text-ink-muted'"
            >
              {{ cat.plans.length }}
            </span>
          </button>
        </div>
      </div>

      <!-- Active Category Summary + Billing Cycle Switcher -->
      <div
        v-if="activeCategory"
        class="mt-4 flex flex-col justify-between gap-3.5 rounded-2xl border border-border bg-surface/65 p-4 sm:mt-5 sm:gap-4 sm:p-5 lg:flex-row lg:items-center"
      >
        <div class="max-w-2xl">
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="text-base font-extrabold text-ink sm:text-lg">{{ activeCategory.label }}</h3>
            <span
              v-if="activeCategory.badge"
              class="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-bold text-brand-hover"
            >
              {{ activeCategory.badge }}
            </span>
            <span class="tabular-nums text-xs font-semibold text-ink-muted">
              Từ {{ activeCategory.formattedStartingPrice }}/tháng
            </span>
          </div>
          <p class="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
            {{ activeCategory.tagline }}
          </p>
        </div>

        <!-- Billing Cycle Switcher (balanced 5-col segmented bar on mobile) -->
        <div
          class="grid w-full grid-cols-5 gap-1 rounded-xl border border-border bg-white p-1 sm:inline-flex sm:w-auto sm:gap-1.5 sm:p-1.5 lg:shrink-0"
          role="group"
          aria-label="Chọn chu kỳ thanh toán"
        >
          <button
            v-for="term in billingTerms"
            :key="term.months"
            type="button"
            class="min-h-9 rounded-lg px-2 py-1.5 text-center text-xs font-bold whitespace-nowrap transition-colors cursor-pointer sm:px-3"
            :class="selectedMonths === term.months
              ? 'bg-brand-deep text-white shadow-2xs'
              : 'text-ink-muted hover:bg-surface hover:text-ink'"
            @click="selectedMonths = term.months"
          >
            <span class="sm:hidden">{{ term.shortLabel }}</span>
            <span class="hidden sm:inline">{{ term.label }}</span>
          </button>
        </div>
      </div>

      <!-- Mobile Swipe Cue -->
      <div
        v-if="activeCategory && activeCategory.plans.length > 1"
        class="mt-4 flex items-center justify-between text-xs text-ink-muted md:hidden"
      >
        <span>Vuốt ngang để so sánh <strong class="tabular-nums text-ink">{{ activeCategory.plans.length }}</strong> gói {{ activeCategory.shortLabel }}</span>
        <span class="font-semibold text-brand-deep">Vuốt &rarr;</span>
      </div>

      <!-- Hosting Plan Cards Grid (Horizontal snap deck on mobile, 2/3-col grid on md+/lg+) -->
      <div
        v-if="activeCategory"
        ref="cardsDeckRef"
        class="mt-3 grid grid-cols-1 gap-6 md:mt-7 md:grid-cols-2 lg:grid-cols-3 qn-mobile-snap"
      >
        <article
          v-for="plan in activeCategory.plans"
          :key="plan.planId"
          class="flex flex-col justify-between rounded-[1.35rem] p-5 transition-transform duration-200 hover:-translate-y-0.5 sm:rounded-[1.5rem] sm:p-7"
          :class="plan.recommended
            ? 'qn-bento-card-dark border border-brand/40 text-white'
            : 'qn-bento-card-light border border-border text-ink'"
        >
          <div>
            <!-- Plan Header -->
            <div class="flex items-start justify-between gap-3">
              <div>
                <p
                  class="text-[11px] font-bold uppercase tracking-[0.12em]"
                  :class="plan.recommended ? 'text-brand' : 'text-ink-muted'"
                >
                  {{ activeCategory.shortLabel }}
                </p>
                <h4
                  class="mt-1 text-2xl font-extrabold tracking-tight"
                  :class="plan.recommended ? 'text-white' : 'text-ink'"
                >
                  {{ plan.name }}
                </h4>
              </div>

              <div class="flex flex-col items-end gap-1.5">
                <span
                  v-if="plan.recommended"
                  class="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-extrabold text-ink"
                >
                  Khuyên dùng
                </span>
                <span
                  v-if="plan.discountPercent > 0"
                  class="tabular-nums rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                  :class="plan.recommended
                    ? 'bg-white/12 text-brand'
                    : 'bg-brand-soft text-brand-hover'"
                >
                  Tiết kiệm {{ plan.discountPercent }}%
                </span>
              </div>
            </div>

            <!-- Pricing Block -->
            <div
              class="mt-5 border-b pb-5"
              :class="plan.recommended ? 'border-white/15' : 'border-border'"
            >
              <div class="flex flex-wrap items-baseline gap-2">
                <span
                  class="tabular-nums text-3xl font-extrabold tracking-tight"
                  :class="plan.recommended ? 'text-white' : 'text-ink'"
                >
                  {{ plan.formattedMonthly }}
                </span>
                <span
                  class="text-xs font-medium"
                  :class="plan.recommended ? 'text-white/70' : 'text-ink-muted'"
                >
                  / tháng
                </span>
                <span
                  v-if="plan.originPrice > plan.monthlyPrice"
                  class="tabular-nums text-xs line-through"
                  :class="plan.recommended ? 'text-white/45' : 'text-ink-muted/70'"
                >
                  {{ plan.formattedOrigin }}
                </span>
              </div>

              <p
                class="mt-1.5 tabular-nums text-xs font-medium"
                :class="plan.recommended ? 'text-white/75' : 'text-ink-muted'"
              >
                Tổng {{ selectedMonths }} tháng:
                <strong :class="plan.recommended ? 'text-brand' : 'text-ink'">
                  {{ formatVnd(plan.monthlyPrice * selectedMonths) }}
                </strong>
                <span v-if="plan.vat === 0"> (chưa gồm VAT)</span>
              </p>
            </div>

            <!-- Core 4-Metric Spec Grid -->
            <dl class="mt-5 grid grid-cols-2 gap-2.5">
              <div
                v-for="metric in getCoreMetrics(plan)"
                :key="metric.label"
                class="rounded-xl border px-3 py-2.5"
                :class="plan.recommended
                  ? 'border-white/12 bg-white/[0.06]'
                  : 'border-border/80 bg-white/85'"
              >
                <dt
                  class="flex items-center gap-1.5 text-[11px] font-medium"
                  :class="plan.recommended ? 'text-white/65' : 'text-ink-muted'"
                >
                  <component
                    :is="metric.icon"
                    class="h-3.5 w-3.5 shrink-0"
                    :class="plan.recommended ? 'text-brand' : 'text-brand-deep'"
                    aria-hidden="true"
                  />
                  {{ metric.label }}
                </dt>
                <dd
                  class="mt-1 truncate text-sm font-bold"
                  :class="plan.recommended ? 'text-white' : 'text-ink'"
                  :title="metric.value"
                >
                  {{ metric.value }}
                </dd>
              </div>
            </dl>

            <!-- Feature Checklist -->
            <ul class="mt-5 space-y-2.5 text-xs sm:text-[13px]">
              <li
                v-for="(perk, idx) in getPerkLines(plan)"
                :key="idx"
                class="flex items-start gap-2.5"
                :class="plan.recommended ? 'text-white/85' : 'text-ink'"
              >
                <Check
                  class="mt-0.5 h-4 w-4 shrink-0"
                  :class="plan.recommended ? 'text-brand' : 'text-brand-deep'"
                  aria-hidden="true"
                />
                <span>{{ perk }}</span>
              </li>
            </ul>

            <!-- Gift Highlight -->
            <div
              v-if="plan.gifts.length"
              class="mt-4 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed"
              :class="plan.recommended
                ? 'border-brand/30 bg-brand/10 text-white/90'
                : 'border-brand/30 bg-brand-soft/65 text-ink'"
            >
              <p class="flex items-start gap-2 font-semibold">
                <Gift
                  class="mt-0.5 h-4 w-4 shrink-0"
                  :class="plan.recommended ? 'text-brand' : 'text-brand-hover'"
                  aria-hidden="true"
                />
                <span>{{ plan.gifts[0] }}</span>
              </p>
            </div>
          </div>

          <!-- Actions -->
          <div class="mt-6 space-y-2.5 pt-2">
            <button
              type="button"
              class="flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition-colors cursor-pointer"
              :class="plan.recommended
                ? 'bg-brand text-ink hover:bg-white'
                : 'bg-ink text-white hover:bg-brand-deep'"
              @click="emit('register-hosting', { category: activeCategory, plan, defaultMonths: selectedMonths })"
            >
              <span>Đăng ký {{ plan.name }}</span>
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              v-if="plan.specs.length > 0"
              type="button"
              class="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer"
              :class="plan.recommended
                ? 'text-white/75 hover:bg-white/10 hover:text-white'
                : 'text-ink-muted hover:bg-surface hover:text-ink'"
              @click="openSpecsModal(activeCategory, plan)"
            >
              <SlidersHorizontal class="h-3.5 w-3.5" aria-hidden="true" />
              <span>Xem chi tiết {{ plan.specs.length }} thông số kỹ thuật</span>
            </button>
          </div>
        </article>
      </div>

      <!-- Custom Consultation Callout -->
      <div class="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface/65 p-4 sm:mt-10 sm:flex-row sm:items-center sm:p-6">
        <div>
          <p class="text-sm font-bold text-ink">
            Chưa chắc chắn nên chọn gói Hosting nào cho website của bạn?
          </p>
          <p class="mt-1 text-xs text-ink-muted sm:text-sm">
            Đội ngũ kỹ sư QNSOFT sẽ đánh giá lưu lượng truy cập, mã nguồn (WordPress, Nuxt, Laravel...) và đề xuất cấu hình tiết kiệm nhất — miễn phí chuyển dữ liệu 100%.
          </p>
        </div>
        <button
          type="button"
          class="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-full border border-ink bg-white px-5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white sm:w-auto cursor-pointer"
          @click="emit('open-consult', `Cần tư vấn chọn gói ${activeCategory?.label || 'Hosting'} phù hợp với website`)"
        >
          Nhờ kỹ sư tư vấn cấu hình
        </button>
      </div>
    </div>

    <!-- Full Specs Native Dialog -->
    <dialog
      ref="specsDialogRef"
      id="hosting-specs-dialog"
      class="consult-dialog qn-sheet-dialog"
      style="inline-size: min(94dvw, 40rem);"
      aria-labelledby="hosting-specs-title"
      @cancel.prevent="closeSpecsModal"
      @click="onSpecsBackdropClick"
    >
      <div v-if="inspectingPlan" class="p-5 sm:p-7">
        <div class="sticky top-0 z-10 -mx-5 -mt-5 flex items-start justify-between gap-4 border-b border-border bg-canvas px-5 pt-5 pb-4 sm:static sm:m-0 sm:bg-transparent sm:p-0 sm:pb-4">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep sm:text-xs">
              {{ inspectingPlan.category.label }}
            </p>
            <h3 id="hosting-specs-title" class="mt-1 text-lg font-extrabold text-ink sm:text-xl">
              Thông số kỹ thuật gói {{ inspectingPlan.plan.name }}
            </h3>
            <p class="mt-1 tabular-nums text-xs font-semibold text-ink-muted sm:text-sm">
              {{ inspectingPlan.plan.formattedMonthly }}/tháng · Đăng ký tối thiểu {{ inspectingPlan.plan.minReg }} tháng
            </p>
          </div>
          <button
            type="button"
            aria-label="Đóng bảng thông số"
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-border/60 cursor-pointer"
            @click="closeSpecsModal"
          >
            <X class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <dl class="mt-4 max-h-[50dvh] divide-y divide-border overflow-y-auto rounded-xl border border-border bg-surface/35 text-xs sm:mt-5 sm:max-h-[52dvh] sm:text-sm">
          <div
            v-for="spec in inspectingPlan.plan.specs"
            :key="spec.key"
            class="flex items-center justify-between gap-4 px-3.5 py-2.5 sm:px-4"
          >
            <dt class="text-ink-muted">{{ spec.key }}</dt>
            <dd class="text-right font-semibold text-ink">{{ spec.value }}</dd>
          </div>
        </dl>

        <div
          v-if="inspectingPlan.plan.gifts.length"
          class="mt-4 rounded-xl border border-brand/30 bg-brand-soft/65 p-3.5 text-xs text-ink"
        >
          <p class="font-bold text-brand-hover">Ưu đãi &amp; quà tặng đi kèm:</p>
          <ul class="mt-1.5 list-disc space-y-1 pl-4">
            <li v-for="(gift, idx) in inspectingPlan.plan.gifts" :key="idx">{{ gift }}</li>
          </ul>
        </div>

        <div class="mt-5 flex flex-col-reverse gap-2.5 sm:mt-6 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
          <button
            type="button"
            class="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-border bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface sm:min-h-10 sm:w-auto cursor-pointer"
            @click="closeSpecsModal"
          >
            Đóng
          </button>
          <button
            type="button"
            class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-deep px-6 text-sm font-bold text-white transition-colors hover:bg-brand-hover sm:min-h-10 sm:w-auto cursor-pointer"
            @click="selectFromSpecsModal"
          >
            <span>Đăng ký gói {{ inspectingPlan.plan.name }}</span>
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  </section>
</template>
