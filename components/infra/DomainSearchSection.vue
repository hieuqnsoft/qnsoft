<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Search,
  CheckCircle2,
  XCircle,
  Loader2,
  Globe,
  ShieldCheck,
  ArrowRight,
  Info,
  X,
} from 'lucide-vue-next'
import type {
  QuickTldItem,
  DomainPricingFee,
  DomainCheckItem,
  DomainCheckResponse,
} from '~/types/inet'

const props = defineProps<{
  quickTlds: QuickTldItem[]
  pricingMap?: Record<string, DomainPricingFee>
  badgeText: string
  titlePrefix: string
  titleHighlight: string
  subtitle: string
  totalHostingPlans: number
  hotline: string
}>()

const emit = defineEmits<{
  (e: 'register-domain', item: DomainCheckItem): void
  (e: 'inspect-whois', domain: string): void
  (e: 'open-consult', note?: string): void
}>()

const { checkDomain } = useDomainHostingClient()

const query = ref('')
const selectedTld = ref('.vn')
const isSearching = ref(false)
const searchError = ref('')
const result = ref<DomainCheckResponse | null>(null)
const resultFilter = ref<'all' | 'available' | 'vn' | 'global'>('all')
const inputRef = ref<HTMLInputElement | null>(null)

const tldDropdownOptions = computed(() => {
  const base = props.quickTlds.map(item => item.tld)
  const extras = ['.org', '.io', '.ai', '.store', '.tech']
  return Array.from(new Set([...base, ...extras]))
})

const hasExplicitTld = computed(() => {
  const trimmed = query.value.trim().toLowerCase()
  return /\.[a-z]{2,}(\.[a-z]{2,})?$/.test(trimmed)
})

const filteredAlternatives = computed(() => {
  if (!result.value) return []
  return result.value.alternatives.filter((item) => {
    if (resultFilter.value === 'available') return item.available
    if (resultFilter.value === 'vn') return item.pricing.category === 'vn'
    if (resultFilter.value === 'global') return item.pricing.category !== 'vn'
    return true
  })
})

const availableCount = computed(() => {
  if (!result.value) return 0
  const all = [result.value.primary, ...result.value.alternatives]
  return all.filter(item => item.available).length
})

const handleSearch = async (overrideQuery?: string, overrideTld?: string) => {
  const activeQuery = (overrideQuery ?? query.value).trim()
  if (!activeQuery) {
    searchError.value = 'Vui lòng nhập tên thương hiệu hoặc tên miền bạn muốn kiểm tra.'
    inputRef.value?.focus()
    return
  }

  if (overrideTld) {
    selectedTld.value = overrideTld
  }

  isSearching.value = true
  searchError.value = ''
  resultFilter.value = 'all'

  try {
    const data = await checkDomain(activeQuery, selectedTld.value, props.pricingMap || {})
    result.value = data
  } catch (err: any) {
    searchError.value =
      err?.message ||
      err?.data?.statusMessage ||
      err?.statusMessage ||
      'Không thể kiểm tra tên miền lúc này. Vui lòng thử lại sau giây lát.'
  } finally {
    isSearching.value = false
  }
}

const handleQuickTldClick = (tld: string) => {
  selectedTld.value = tld
  if (query.value.trim()) {
    // Strip existing extension if user typed one so clicking a TLD switches it cleanly
    const cleanBase = query.value.trim().replace(/\.[a-z.]+$/i, '')
    if (cleanBase) {
      query.value = `${cleanBase}${tld}`
      handleSearch(query.value, tld)
      return
    }
  }
  inputRef.value?.focus()
}

const clearSearch = () => {
  query.value = ''
  searchError.value = ''
  result.value = null
  inputRef.value?.focus()
}

const focusWithTld = (tld: string) => {
  selectedTld.value = tld
  if (query.value.trim()) {
    const cleanBase = query.value.trim().replace(/\.[a-z.]+$/i, '')
    if (cleanBase) {
      query.value = `${cleanBase}${tld}`
      handleSearch(query.value, tld)
    }
  }
  const el = document.getElementById('tra-cuu-ten-mien')
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  setTimeout(() => inputRef.value?.focus(), 300)
}

defineExpose({
  focusWithTld,
})
</script>

<template>
  <section id="tra-cuu-ten-mien" class="qn-page-hero border-b border-border pt-6 pb-10 sm:pt-12 sm:pb-16">
    <div class="qn-atmosphere" aria-hidden="true">
      <div class="qn-glow qn-glow-a"></div>
      <div class="qn-glow qn-glow-b"></div>
      <div class="qn-ribbon qn-ribbon-a"></div>
      <div class="qn-ribbon qn-ribbon-b"></div>
    </div>

    <div class="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav aria-label="Breadcrumb" class="mb-4 sm:mb-6">
        <ol class="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted sm:gap-2">
          <li>
            <NuxtLink to="/" class="hover:text-brand-deep transition-colors">Trang chủ</NuxtLink>
          </li>
          <li aria-hidden="true" class="text-ink-muted/60">/</li>
          <li>
            <NuxtLink to="/dich-vu" class="hover:text-brand-deep transition-colors">Dịch vụ</NuxtLink>
          </li>
          <li aria-hidden="true" class="text-ink-muted/60">/</li>
          <li aria-current="page" class="font-semibold text-ink">Hosting &amp; Tên miền</li>
        </ol>
      </nav>

      <!-- Header Copy -->
      <div class="mx-auto max-w-4xl text-left sm:text-center">
        <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-deep sm:text-xs">
          {{ badgeText }}
        </p>
        <h1 class="mt-2.5 text-[1.7rem] font-extrabold leading-[1.18] tracking-[-0.03em] text-ink sm:mt-3 sm:text-[clamp(2.15rem,3.8vw,3.25rem)] sm:leading-[1.12]">
          <span>{{ titlePrefix }}</span>{{ ' ' }}<span class="text-brand-deep">{{ titleHighlight }}</span>
        </h1>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:mx-auto sm:mt-4 sm:text-[1.0625rem]">
          {{ subtitle }}
        </p>
      </div>

      <!-- Domain Search Box -->
      <div class="mx-auto mt-6 max-w-4xl sm:mt-8">
        <form
          id="domain-search-form"
          class="rounded-2xl border border-border bg-white/95 p-2 shadow-[0_18px_46px_-22px_rgba(20,32,48,0.18)] backdrop-blur-md transition-shadow focus-within:border-brand/60 focus-within:shadow-[0_22px_54px_-20px_rgba(90,185,135,0.28)] sm:rounded-[1.35rem]"
          @submit.prevent="handleSearch()"
        >
          <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div class="relative flex flex-1 items-center border-b border-border/70 pb-1.5 sm:border-b-0 sm:pb-0">
              <Search
                class="pointer-events-none absolute left-3.5 h-5 w-5 text-ink-muted sm:left-4"
                aria-hidden="true"
              />
              <label for="domain-search-input" class="sr-only">Nhập tên miền hoặc tên thương hiệu</label>
              <input
                id="domain-search-input"
                ref="inputRef"
                v-model="query"
                type="text"
                inputmode="url"
                enterkeyhint="search"
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                placeholder="Nhập tên miền, vd: thuonghieu.vn..."
                class="h-12 w-full rounded-xl bg-transparent pl-11 pr-10 text-base font-medium text-ink placeholder:text-ink-muted/65 focus:outline-none sm:pl-12"
                @input="searchError = ''"
              >
              <button
                v-if="query"
                type="button"
                aria-label="Xóa từ khóa tìm kiếm"
                class="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface hover:text-ink cursor-pointer sm:right-2.5 sm:h-7 sm:w-7"
                @click="clearSearch"
              >
                <X class="h-4 w-4" />
              </button>
            </div>

            <div class="flex items-center gap-2 sm:shrink-0">
              <label for="domain-tld-select" class="sr-only">Chọn đuôi tên miền mặc định</label>
              <select
                v-if="!hasExplicitTld"
                id="domain-tld-select"
                v-model="selectedTld"
                class="h-12 shrink-0 rounded-xl border border-border bg-surface px-3 text-base font-bold text-ink transition-colors hover:border-brand/50 cursor-pointer sm:px-3.5 sm:text-sm"
              >
                <option v-for="tld in tldDropdownOptions" :key="tld" :value="tld">
                  {{ tld }}
                </option>
              </select>

              <button
                id="domain-search-submit"
                type="submit"
                :disabled="isSearching"
                class="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-deep px-5 text-sm font-bold text-white transition-all hover:bg-brand-hover active:scale-[0.99] disabled:opacity-65 sm:flex-none sm:px-6 cursor-pointer"
              >
                <Loader2 v-if="isSearching" class="h-4 w-4 animate-spin" aria-hidden="true" />
                <Search v-else class="h-4 w-4" aria-hidden="true" />
                <span>{{ isSearching ? 'Đang kiểm tra...' : 'Kiểm tra ngay' }}</span>
              </button>
            </div>
          </div>
        </form>

        <!-- Validation / API Error -->
        <p
          v-if="searchError"
          role="alert"
          class="mt-3 text-left text-sm font-medium text-red-600 sm:text-center"
        >
          {{ searchError }}
        </p>

        <!-- Quick TLD Price Strip (1-row horizontal swipe on mobile, centered wrap on desktop) -->
        <div class="mt-3.5 -mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 py-0.5 qn-no-scrollbar sm:mx-0 sm:mt-4 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
          <button
            v-for="item in quickTlds"
            :key="item.tld"
            type="button"
            class="group inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-all cursor-pointer sm:gap-2 sm:px-3.5"
            :class="selectedTld === item.tld
              ? 'border-brand-deep bg-brand-soft text-ink shadow-xs'
              : 'border-border bg-white/85 text-ink hover:border-brand/60 hover:bg-brand-soft/50'"
            @click="handleQuickTldClick(item.tld)"
          >
            <span class="font-extrabold" :class="item.highlight ? 'text-brand-deep' : 'text-ink'">
              {{ item.tld }}
            </span>
            <span class="tabular-nums font-semibold text-ink-muted group-hover:text-ink">
              {{ item.price }}
            </span>
          </button>
        </div>

        <!-- Compact Trust Strip -->
        <div class="mt-4 flex flex-wrap items-center justify-start gap-x-4 gap-y-2 text-xs text-ink-muted sm:mt-6 sm:justify-center sm:gap-x-6">
          <span class="inline-flex items-center gap-1.5">
            <ShieldCheck class="h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
            Tra cứu thời gian thực
          </span>
          <span class="inline-flex items-center gap-1.5">
            <Globe class="h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
            Chính chủ · Xuất VAT
          </span>
          <a
            href="#goi-hosting"
            class="inline-flex items-center gap-1 font-semibold text-brand-deep hover:underline"
          >
            Xem {{ totalHostingPlans }} gói Hosting
            <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <!-- Loading Skeleton -->
      <div
        v-if="isSearching"
        class="mx-auto mt-6 max-w-4xl space-y-3 sm:mt-8"
        aria-live="polite"
        aria-busy="true"
      >
        <div class="h-24 animate-pulse rounded-2xl border border-border bg-white/90 p-5">
          <div class="h-5 w-48 rounded bg-surface-strong"></div>
          <div class="mt-3 h-4 w-64 max-w-full rounded bg-surface"></div>
        </div>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div
            v-for="n in 4"
            :key="n"
            class="h-20 animate-pulse rounded-2xl border border-border bg-white/80 p-4"
          >
            <div class="h-4 w-36 rounded bg-surface-strong"></div>
            <div class="mt-2.5 h-3.5 w-24 rounded bg-surface"></div>
          </div>
        </div>
      </div>

      <!-- Live Search Results -->
      <div
        v-else-if="result"
        id="domain-search-results"
        class="mx-auto mt-6 max-w-4xl space-y-4 sm:mt-8 sm:space-y-5"
        aria-live="polite"
      >
        <!-- Primary Domain Result Card -->
        <article
          class="rounded-2xl border p-4 sm:rounded-[1.35rem] sm:p-6 transition-all"
          :class="result.primary.available
            ? 'border-brand/50 bg-white shadow-[0_16px_40px_-24px_rgba(90,185,135,0.45)]'
            : 'border-border bg-white/95 shadow-xs'"
        >
          <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span
                  v-if="result.primary.available"
                  class="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-hover"
                >
                  <CheckCircle2 class="h-3.5 w-3.5" aria-hidden="true" />
                  Có thể đăng ký ngay
                </span>
                <span
                  v-else
                  class="inline-flex items-center gap-1.5 rounded-full bg-surface-strong px-3 py-1 text-xs font-bold text-ink-muted"
                >
                  <XCircle class="h-3.5 w-3.5" aria-hidden="true" />
                  Đã được đăng ký
                </span>
                <span class="hidden text-xs text-ink-muted sm:inline">
                  Kiểm tra trạng thái thời gian thực
                </span>
              </div>

              <h2 class="mt-2.5 break-all text-xl font-extrabold tracking-tight text-ink sm:text-[1.75rem]">
                {{ result.primary.domain }}
              </h2>
              <p class="mt-1 text-xs text-ink-muted">
                {{ result.primary.pricing.name || `Tên miền ${result.primary.extension}` }}
                <span v-if="result.primary.pricing.renew > 0">
                  · Gia hạn: <strong class="tabular-nums text-ink">{{ result.primary.pricing.renewFormatted }}</strong>
                </span>
              </p>
            </div>

            <div class="flex flex-col gap-3 border-t border-border/70 pt-3.5 sm:shrink-0 sm:items-end sm:border-t-0 sm:pt-0">
              <div v-if="result.primary.available" class="flex items-baseline justify-between sm:block sm:text-right">
                <p class="tabular-nums text-2xl font-extrabold text-ink sm:text-3xl">
                  {{ result.primary.pricing.formatted }}
                </p>
                <p class="text-xs text-ink-muted">/ năm đầu tiên</p>
              </div>

              <div class="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
                <button
                  v-if="result.primary.available"
                  type="button"
                  class="col-span-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-deep px-6 text-sm font-bold text-white transition-colors hover:bg-brand-hover sm:min-h-11 sm:w-auto cursor-pointer"
                  @click="emit('register-domain', result.primary)"
                >
                  Đăng ký tên miền này
                  <ArrowRight class="h-4 w-4" aria-hidden="true" />
                </button>
                <template v-else>
                  <button
                    type="button"
                    class="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-border bg-white px-4 text-xs font-bold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep sm:min-h-10 sm:text-sm cursor-pointer"
                    @click="emit('inspect-whois', result.primary.domain)"
                  >
                    <Info class="h-4 w-4" aria-hidden="true" />
                    Xem WHOIS
                  </button>
                  <button
                    type="button"
                    class="inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-4 text-xs font-bold text-white transition-colors hover:bg-brand-deep sm:min-h-10 sm:text-sm cursor-pointer"
                    @click="emit('open-consult', `Cần tư vấn tên miền thay thế cho ${result.primary.domain}`)"
                  >
                    Tư vấn tên khác
                  </button>
                </template>
              </div>
            </div>
          </div>
        </article>

        <!-- Alternative Extensions List -->
        <div class="rounded-2xl border border-border bg-white/95 p-4 sm:rounded-[1.35rem] sm:p-6">
          <div class="flex flex-col justify-between gap-3 border-b border-border pb-3.5 sm:flex-row sm:items-center sm:pb-4">
            <div>
              <h3 class="text-sm font-bold text-ink sm:text-base">
                Gợi ý đuôi mở rộng cho <span class="text-brand-deep">{{ result.baseLabel }}</span>
              </h3>
              <p class="mt-0.5 text-xs text-ink-muted">
                Tìm thấy <strong class="tabular-nums text-ink">{{ availableCount }}</strong> tên miền khả dụng trong số {{ result.alternatives.length + 1 }} đuôi phổ biến.
              </p>
            </div>

            <div class="flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 qn-no-scrollbar sm:flex-wrap sm:overflow-visible" role="group" aria-label="Lọc kết quả tên miền">
              <button
                v-for="tab in [
                  { key: 'all', label: 'Tất cả' },
                  { key: 'available', label: 'Chưa đăng ký' },
                  { key: 'vn', label: 'Đuôi .VN' },
                  { key: 'global', label: 'Quốc tế' },
                ]"
                :key="tab.key"
                type="button"
                class="min-h-8 shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer"
                :class="resultFilter === tab.key
                  ? 'bg-ink text-white'
                  : 'bg-surface text-ink-muted hover:text-ink'"
                @click="resultFilter = tab.key as any"
              >
                {{ tab.label }}
              </button>
            </div>
          </div>

          <div v-if="filteredAlternatives.length" class="mt-3.5 grid grid-cols-1 gap-2.5 sm:mt-4 sm:grid-cols-2 sm:gap-3">
            <div
              v-for="item in filteredAlternatives"
              :key="item.domain"
              class="flex items-center justify-between gap-3 rounded-xl border p-3 transition-colors sm:p-3.5"
              :class="item.available
                ? 'border-border bg-canvas hover:border-brand/50'
                : 'border-border/70 bg-surface/55'"
            >
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span
                    class="h-2 w-2 shrink-0 rounded-full"
                    :class="item.available ? 'bg-brand-deep' : 'bg-ink-muted/40'"
                    aria-hidden="true"
                  />
                  <p class="truncate text-sm font-bold text-ink">{{ item.domain }}</p>
                </div>
                <p class="mt-0.5 text-xs text-ink-muted sm:mt-1">
                  <template v-if="item.available">
                    <span class="tabular-nums font-bold text-ink">{{ item.pricing.formatted }}</span>
                    <span>/năm đầu</span>
                  </template>
                  <template v-else>
                    Đã có chủ sở hữu
                  </template>
                </p>
              </div>

              <div class="shrink-0">
                <button
                  v-if="item.available"
                  type="button"
                  class="inline-flex min-h-10 items-center justify-center rounded-full bg-brand-soft px-4 text-xs font-bold text-brand-hover transition-colors hover:bg-brand-deep hover:text-white sm:min-h-9 sm:px-3.5 cursor-pointer"
                  @click="emit('register-domain', item)"
                >
                  Đăng ký
                </button>
                <button
                  v-else
                  type="button"
                  class="inline-flex min-h-10 items-center justify-center rounded-full border border-border bg-white px-3.5 text-xs font-semibold text-ink-muted transition-colors hover:border-ink hover:text-ink sm:min-h-9 sm:px-3 cursor-pointer"
                  @click="emit('inspect-whois', item.domain)"
                >
                  WHOIS
                </button>
              </div>
            </div>
          </div>

          <p v-else class="mt-4 py-4 text-center text-sm text-ink-muted">
            Không có đuôi tên miền nào khớp với bộ lọc hiện tại.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
