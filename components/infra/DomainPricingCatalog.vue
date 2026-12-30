<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search } from 'lucide-vue-next'
import type { DomainCatalogItem } from '~/types/inet'

const props = defineProps<{
  catalog: DomainCatalogItem[]
}>()

const emit = defineEmits<{
  (e: 'check-tld', tld: string): void
}>()

const activeCategory = ref<'all' | 'vn' | 'global' | 'tech'>('all')
const keyword = ref('')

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
</script>

<template>
  <section id="bang-gia-ten-mien" class="qn-directory-bg border-y border-border py-16 sm:py-20" aria-labelledby="domain-pricing-heading">
    <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">
            Bảng giá tên miền đại lý iNET
          </p>
          <h2 id="domain-pricing-heading" class="mt-2 text-[clamp(1.65rem,2.5vw,2.25rem)] font-bold tracking-[-0.025em] text-ink">
            Biểu phí đăng ký &amp; gia hạn tên miền minh bạch.
          </h2>
          <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">
            Giá bán được đồng bộ trực tiếp từ hệ thống đại lý iNET DMS. Hỗ trợ thủ tục đăng ký chính chủ cá nhân, doanh nghiệp và xuất hóa đơn điện tử.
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
            class="h-11 w-full rounded-xl border border-border bg-white pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/65 focus:border-brand-deep focus:outline-none"
          >
        </div>
      </div>

      <!-- Category tabs -->
      <div class="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Nhóm tên miền">
        <button
          v-for="cat in categories"
          :key="cat.key"
          type="button"
          role="tab"
          :aria-selected="activeCategory === cat.key"
          class="rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer"
          :class="activeCategory === cat.key
            ? 'bg-ink text-white shadow-xs'
            : 'border border-border bg-white/90 text-ink-muted hover:border-brand/60 hover:text-ink'"
          @click="activeCategory = cat.key"
        >
          {{ cat.label }}
        </button>
      </div>

      <!-- Responsive Table -->
      <div class="mt-6 overflow-hidden rounded-[1.25rem] border border-border bg-white/95 shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-border bg-surface/80 text-xs font-bold uppercase tracking-wider text-ink-muted">
                <th scope="col" class="px-5 py-3.5">Đuôi tên miền</th>
                <th scope="col" class="hidden px-5 py-3.5 md:table-cell">Phù hợp cho</th>
                <th scope="col" class="px-5 py-3.5 text-right">Đăng ký năm đầu</th>
                <th scope="col" class="px-5 py-3.5 text-right">Gia hạn / năm</th>
                <th scope="col" class="hidden px-5 py-3.5 text-right sm:table-cell">Chuyển về</th>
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
                      class="hidden rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-hover sm:inline-block"
                    >
                      {{ item.badge }}
                    </span>
                  </div>
                  <p class="mt-0.5 text-xs text-ink-muted md:hidden">
                    {{ item.name }}
                  </p>
                </td>
                <td class="hidden max-w-sm px-5 py-4 text-xs leading-relaxed text-ink-muted md:table-cell">
                  <strong class="block font-semibold text-ink">{{ item.name }}</strong>
                  <span>{{ item.desc }}</span>
                </td>
                <td class="whitespace-nowrap px-5 py-4 text-right">
                  <span class="tabular-nums text-base font-extrabold text-ink">{{ item.register }}</span>
                </td>
                <td class="whitespace-nowrap px-5 py-4 text-right text-ink-muted">
                  <span class="tabular-nums font-medium">{{ item.renew }}</span>
                </td>
                <td class="hidden whitespace-nowrap px-5 py-4 text-right text-ink-muted sm:table-cell">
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
