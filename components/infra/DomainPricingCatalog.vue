<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, ChevronDown } from 'lucide-vue-next'
import type { DomainCatalogItem } from '~/types/inet'

const props = defineProps<{
  catalog: DomainCatalogItem[]
}>()

const emit = defineEmits<{
  (e: 'check-tld', tld: string): void
}>()

const activeCategory = ref<'all' | 'vn' | 'global' | 'tech'>('all')
const keyword = ref('')
const mobileExpanded = ref(false)

const categories = [
  { key: 'all', label: 'Tất cả đuôi' },
  { key: 'vn', label: 'Việt Nam (.VN)' },
  { key: 'global', label: 'Quốc tế (.COM, .NET)' },
  { key: 'tech', label: 'Công nghệ & AI' },
] as const

const filteredCatalog = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return props.catalog.filter((item) => {
    const matchCat = activeCategory.value === 'all' || item.category === activeCategory.value
    const matchKeyword =
      !q ||
      item.tld.toLowerCase().includes(q) ||
      (item.name || '').toLowerCase().includes(q) ||
      (item.desc || '').toLowerCase().includes(q)
    return matchCat && matchKeyword
  })
})

const mobileCatalog = computed(() => {
  if (mobileExpanded.value || keyword.value.trim() || activeCategory.value !== 'all') {
    return filteredCatalog.value
  }
  return filteredCatalog.value.slice(0, 8)
})

const hiddenMobileCount = computed(() => {
  return Math.max(0, filteredCatalog.value.length - mobileCatalog.value.length)
})
</script>

<template>
  <section id="bang-gia-ten-mien" class="qn-directory-bg border-y border-border py-12 sm:py-20" aria-labelledby="domain-pricing-heading">
    <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
        <div class="max-w-2xl">
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-deep sm:text-xs">
            Bảng giá tên miền QNSOFT
          </p>
          <h2 id="domain-pricing-heading" class="mt-2 text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold tracking-[-0.025em] text-ink">
            Biểu phí đăng ký &amp; gia hạn tên miền minh bạch.
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-ink-muted">
            Biểu phí minh bạch, cập nhật liên tục. Hỗ trợ trọn gói thủ tục đăng ký chính chủ cá nhân, doanh nghiệp và xuất hóa đơn VAT điện tử.
          </p>
        </div>

        <!-- Search filter -->
        <div class="relative w-full sm:w-72">
          <Search class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
          <label for="tld-catalog-filter" class="sr-only">Tìm kiếm đuôi tên miền</label>
          <input
            id="tld-catalog-filter"
            v-model="keyword"
            type="search"
            placeholder="Lọc đuôi tên miền (vd: .vn, .ai)..."
            class="h-11 w-full rounded-xl border border-border bg-white pl-10 pr-4 text-base text-ink placeholder:text-ink-muted/65 focus:border-brand-deep focus:outline-none sm:text-sm"
          >
        </div>
      </div>

      <!-- Category tabs (1-row horizontal swipe on mobile, wrap on sm+) -->
      <div class="mt-5 -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 qn-no-scrollbar sm:mx-0 sm:mt-7 sm:flex-wrap sm:overflow-visible sm:px-0" role="tablist" aria-label="Nhóm tên miền">
        <button
          v-for="cat in categories"
          :key="cat.key"
          type="button"
          role="tab"
          :aria-selected="activeCategory === cat.key"
          class="min-h-10 shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer"
          :class="activeCategory === cat.key
            ? 'bg-ink text-white shadow-xs'
            : 'border border-border bg-white/90 text-ink-muted hover:border-brand/60 hover:text-ink'"
          @click="activeCategory = cat.key"
        >
          {{ cat.label }}
        </button>
      </div>

      <!-- Mobile Card List (< 768px) -->
      <div class="mt-4 space-y-2.5 md:hidden">
        <article
          v-for="item in mobileCatalog"
          :key="item.tld"
          class="rounded-2xl border border-border bg-white/95 p-4 shadow-2xs"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-lg font-extrabold text-ink">{{ item.tld }}</span>
                <span
                  v-if="item.badge"
                  class="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand-hover"
                >
                  {{ item.badge }}
                </span>
              </div>
              <p class="mt-0.5 truncate text-xs text-ink-muted">
                {{ item.name }}
              </p>
            </div>
            <div class="shrink-0 text-right">
              <p class="tabular-nums text-lg font-extrabold text-ink">{{ item.register }}</p>
              <p class="text-[11px] text-ink-muted">năm đầu</p>
            </div>
          </div>

          <div class="mt-3 flex items-center justify-between gap-3 border-t border-border/70 pt-3">
            <div class="space-y-0.5 text-[11px] text-ink-muted">
              <p>Gia hạn: <strong class="tabular-nums text-ink">{{ item.renew }}</strong></p>
              <p>Chuyển về: <strong class="tabular-nums text-ink">{{ item.transfer }}</strong></p>
            </div>
            <button
              type="button"
              class="inline-flex min-h-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface px-3.5 text-xs font-bold text-ink transition-colors active:bg-brand-deep active:text-white cursor-pointer"
              @click="emit('check-tld', item.tld)"
            >
              Kiểm tra
            </button>
          </div>
        </article>

        <div v-if="!filteredCatalog.length" class="rounded-2xl border border-border bg-white/90 p-6 text-center text-sm text-ink-muted">
          Không tìm thấy đuôi tên miền phù hợp với từ khóa "{{ keyword }}".
        </div>

        <button
          v-if="hiddenMobileCount > 0"
          type="button"
          class="mt-2 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border border-border bg-white px-4 text-xs font-bold text-ink shadow-2xs transition-colors hover:border-brand-deep hover:text-brand-deep cursor-pointer"
          @click="mobileExpanded = true"
        >
          <span>Xem thêm {{ hiddenMobileCount }} đuôi tên miền khác</span>
          <ChevronDown class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <!-- Desktop Responsive Table (>= 768px) -->
      <div class="mt-6 hidden overflow-hidden rounded-[1.25rem] border border-border bg-white/95 shadow-xs md:block">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-border bg-surface/80 text-xs font-bold uppercase tracking-wider text-ink-muted">
                <th scope="col" class="px-5 py-3.5">Đuôi tên miền</th>
                <th scope="col" class="px-5 py-3.5">Phù hợp cho</th>
                <th scope="col" class="px-5 py-3.5 text-right">Đăng ký năm đầu</th>
                <th scope="col" class="px-5 py-3.5 text-right">Gia hạn / năm</th>
                <th scope="col" class="px-5 py-3.5 text-right">Chuyển về</th>
                <th scope="col" class="px-5 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr
                v-for="item in filteredCatalog"
                :key="item.tld"
                class="transition-colors hover:bg-brand-soft/35"
              >
                <td class="px-5 py-4">
                  <div class="flex items-center gap-2.5">
                    <span class="text-base font-extrabold text-ink">{{ item.tld }}</span>
                    <span
                      v-if="item.badge"
                      class="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-hover"
                    >
                      {{ item.badge }}
                    </span>
                  </div>
                </td>
                <td class="max-w-sm px-5 py-4 text-xs leading-relaxed text-ink-muted">
                  <strong class="block font-semibold text-ink">{{ item.name }}</strong>
                  <span>{{ item.desc }}</span>
                </td>
                <td class="whitespace-nowrap px-5 py-4 text-right">
                  <span class="tabular-nums text-base font-extrabold text-ink">{{ item.register }}</span>
                </td>
                <td class="whitespace-nowrap px-5 py-4 text-right text-ink-muted">
                  <span class="tabular-nums font-medium">{{ item.renew }}</span>
                </td>
                <td class="whitespace-nowrap px-5 py-4 text-right text-ink-muted">
                  <span class="tabular-nums">{{ item.transfer }}</span>
                </td>
                <td class="whitespace-nowrap px-5 py-4 text-right">
                  <button
                    type="button"
                    class="inline-flex min-h-9 items-center justify-center rounded-full border border-border bg-white px-3.5 text-xs font-bold text-ink transition-colors hover:border-brand-deep hover:bg-brand-deep hover:text-white cursor-pointer"
                    @click="emit('check-tld', item.tld)"
                  >
                    Kiểm tra
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-if="!filteredCatalog.length" class="p-8 text-center text-sm text-ink-muted">
          Không tìm thấy đuôi tên miền phù hợp với từ khóa "{{ keyword }}".
        </div>
      </div>
    </div>
  </section>
</template>
