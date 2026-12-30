<script setup lang="ts">
import { ref, watch } from 'vue'
import { Loader2, ExternalLink, ShieldCheck, Globe, Server, Calendar, UserCheck, X } from 'lucide-vue-next'
import type { DomainWhoisData } from '~/types/inet'

const props = defineProps<{
  domain: string | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const dialogRef = ref<HTMLDialogElement | null>(null)
const isLoading = ref(false)
const errorMessage = ref('')
const whoisData = ref<DomainWhoisData | null>(null)

const fetchWhois = async (targetDomain: string) => {
  isLoading.value = true
  errorMessage.value = ''
  whoisData.value = null

  try {
    const res = await $fetch<{ success: boolean; whois: DomainWhoisData }>('/api/domain/whois', {
      method: 'GET',
      query: { domain: targetDomain },
    })
    whoisData.value = res.whois
  } catch (err: any) {
    errorMessage.value =
      err?.data?.statusMessage || 'Không thể tra cứu thông tin WHOIS cho tên miền này lúc này.'
  } finally {
    isLoading.value = false
  }
}

watch(
  () => props.domain,
  (nextDomain) => {
    const dialog = dialogRef.value
    if (!dialog) return

    if (nextDomain) {
      if (!dialog.open) {
        try {
          dialog.showModal()
        } catch {
          dialog.setAttribute('open', '')
        }
      }
      fetchWhois(nextDomain)
    } else if (dialog.open) {
      dialog.close()
    }
  }
)

const onBackdropClick = (event: MouseEvent) => {
  if (event.target === dialogRef.value) {
    emit('close')
  }
}
</script>

<template>
  <dialog
    ref="dialogRef"
    id="whois-dialog"
    class="consult-dialog qn-sheet-dialog"
    style="inline-size: min(94dvw, 38rem);"
    aria-labelledby="whois-dialog-title"
    @cancel.prevent="emit('close')"
    @click="onBackdropClick"
  >
    <div class="p-5 sm:p-7">
      <div class="sticky top-0 z-10 -mx-5 -mt-5 flex items-start justify-between gap-4 border-b border-border bg-canvas px-5 pt-5 pb-4 sm:static sm:m-0 sm:bg-transparent sm:p-0 sm:pb-4">
        <div class="min-w-0">
          <p class="text-[11px] font-semibold uppercase tracking-wider text-brand-deep sm:text-xs">
            Tra cứu thông tin chủ sở hữu (WHOIS)
          </p>
          <h2 id="whois-dialog-title" class="mt-1 break-all text-lg font-bold text-ink sm:text-xl">
            {{ domain || 'Tên miền' }}
          </h2>
        </div>
        <button
          type="button"
          aria-label="Đóng hộp thoại WHOIS"
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-border/60 cursor-pointer"
          @click="emit('close')"
        >
          <X class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div v-if="isLoading" class="flex flex-col items-center justify-center py-12 text-center">
        <Loader2 class="h-8 w-8 animate-spin text-brand-deep" aria-hidden="true" />
        <p class="mt-3 text-sm font-medium text-ink-muted">Đang truy vấn dữ liệu WHOIS &amp; DNS...</p>
      </div>

      <div v-else-if="errorMessage" class="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {{ errorMessage }}
      </div>

      <div v-else-if="whoisData" class="mt-5 space-y-5">
        <div
          v-if="whoisData.available"
          class="rounded-xl border border-brand/40 bg-brand-soft p-4 text-sm font-semibold text-ink"
        >
          Tên miền <strong>{{ whoisData.domain }}</strong> hiện chưa được đăng ký và có thể đăng ký ngay.
        </div>

        <dl v-else class="divide-y divide-border rounded-xl border border-border bg-surface/40 text-sm">
          <div class="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4">
            <dt class="inline-flex items-center gap-2 text-ink-muted">
              <UserCheck class="h-4 w-4 text-brand-deep" aria-hidden="true" />
              Chủ thể đăng ký
            </dt>
            <dd class="font-semibold text-ink sm:text-right">
              {{ whoisData.registrant || 'Được bảo vệ quyền riêng tư' }}
            </dd>
          </div>

          <div class="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4">
            <dt class="inline-flex items-center gap-2 text-ink-muted">
              <Globe class="h-4 w-4 text-brand-deep" aria-hidden="true" />
              Nhà đăng ký
            </dt>
            <dd class="font-semibold text-ink sm:text-right">
              {{ whoisData.registrar || 'Đang cập nhật' }}
            </dd>
          </div>

          <div
            v-if="whoisData.createdDateFormatted"
            class="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4"
          >
            <dt class="inline-flex items-center gap-2 text-ink-muted">
              <Calendar class="h-4 w-4 text-brand-deep" aria-hidden="true" />
              Ngày đăng ký
            </dt>
            <dd class="tabular-nums font-semibold text-ink sm:text-right">
              {{ whoisData.createdDateFormatted }}
            </dd>
          </div>

          <div
            v-if="whoisData.expiredDateFormatted"
            class="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4"
          >
            <dt class="inline-flex items-center gap-2 text-ink-muted">
              <Calendar class="h-4 w-4 text-brand-deep" aria-hidden="true" />
              Ngày hết hạn
            </dt>
            <dd class="tabular-nums font-semibold text-ink sm:text-right">
              {{ whoisData.expiredDateFormatted }}
              <span v-if="whoisData.timeRemainingText" class="block text-xs font-normal text-ink-muted">
                {{ whoisData.timeRemainingText }}
              </span>
            </dd>
          </div>

          <div class="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4">
            <dt class="inline-flex items-center gap-2 text-ink-muted">
              <ShieldCheck class="h-4 w-4 text-brand-deep" aria-hidden="true" />
              Bảo mật DNSSEC
            </dt>
            <dd class="font-semibold text-ink sm:text-right">
              {{ whoisData.dnssec ? 'Đã kích hoạt' : 'Chưa kích hoạt' }}
            </dd>
          </div>

          <div
            v-if="whoisData.nameservers?.length"
            class="px-4 py-3"
          >
            <dt class="inline-flex items-center gap-2 text-ink-muted">
              <Server class="h-4 w-4 text-brand-deep" aria-hidden="true" />
              Nameservers
            </dt>
            <dd class="mt-2 flex flex-wrap gap-1.5">
              <code
                v-for="ns in whoisData.nameservers"
                :key="ns"
                class="rounded-lg border border-border bg-white px-2.5 py-1 text-xs font-semibold text-ink"
              >
                {{ ns }}
              </code>
            </dd>
          </div>
        </dl>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <a
            v-if="whoisData.officialLookupUrl"
            :href="whoisData.officialLookupUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-deep hover:underline"
          >
            Tra cứu trên cổng {{ whoisData.isVnDomain ? 'VNNIC' : 'ICANN' }}
            <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            class="ml-auto inline-flex min-h-10 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer"
            @click="emit('close')"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>
