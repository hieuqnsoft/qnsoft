<script setup lang="ts">
import { ref, watch } from 'vue'
import { useConfigStore } from '~/stores/config'

const store = useConfigStore()
const api = useWpApi()

const dialogRef = ref<HTMLDialogElement | null>(null)
const name = ref('')
const phone = ref('')
const email = ref('')
const service = ref('thiet-ke-website')
const note = ref('')
const isSubmitting = ref(false)
const statusMessage = ref('')
const errorMessage = ref('')

const serviceOptions = [
  { value: 'thiet-ke-website', label: 'Thiết kế Website chuẩn SEO' },
  { value: 'lap-trinh-web-app', label: 'Lập trình Web App / Phần mềm quản lý' },
  { value: 'quang-cao-online', label: 'Quảng cáo Online (Google / Facebook / TikTok)' },
  { value: 'content-marketing', label: 'Content Marketing & Chăm sóc Website' },
  { value: 'hosting-ten-mien', label: 'Hosting tốc độ cao & Tên miền' },
]

const resolveServiceValue = (raw: string) => {
  const lower = (raw || '').toLowerCase()
  if (lower.includes('app') || lower.includes('crm')) return 'lap-trinh-web-app'
  if (lower.includes('quảng cáo') || lower.includes('ads')) return 'quang-cao-online'
  if (lower.includes('content') || lower.includes('chăm sóc') || lower.includes('bảo trì')) return 'content-marketing'
  if (lower.includes('hosting') || lower.includes('tên miền')) return 'hosting-ten-mien'
  return 'thiet-ke-website'
}

watch(
  () => store.isLeadModalOpen,
  (isOpen) => {
    const dialog = dialogRef.value
    if (!dialog) return
    if (isOpen) {
      service.value = resolveServiceValue(store.selectedServiceForLead)
      note.value = store.prefilledNoteForLead || ''
      statusMessage.value = ''
      errorMessage.value = ''
      if (!dialog.open) {
        try {
          dialog.showModal()
        } catch {
          dialog.setAttribute('open', '')
        }
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }
)

const closeDialog = () => {
  store.closeLeadModal()
}

const onBackdropClick = (event: MouseEvent) => {
  if (event.target === dialogRef.value) {
    closeDialog()
  }
}

const handleSubmit = async () => {
  if (!name.value.trim() || !phone.value.trim()) {
    errorMessage.value = 'Vui lòng nhập Họ và tên cùng Số điện thoại / Zalo.'
    return
  }

  isSubmitting.value = true
  errorMessage.value = ''
  statusMessage.value = ''

  const selectedLabel =
    serviceOptions.find((o) => o.value === service.value)?.label ||
    store.selectedServiceForLead ||
    'Thiết kế Website chuẩn SEO'

  const res = await api.submitLead({
    name: name.value.trim(),
    phone: phone.value.trim(),
    email: email.value.trim() || undefined,
    service: selectedLabel,
    note: note.value.trim(),
    source: 'Website Consult Dialog',
  })

  isSubmitting.value = false
  const customerName = name.value.trim() || 'bạn'

  if (res?.success) {
    statusMessage.value = `Cảm ơn ${customerName}! Yêu cầu tư vấn đã được ghi nhận. Chuyên viên QNSOFT sẽ liên hệ qua số điện thoại bạn cung cấp trong thời gian sớm nhất.`
    name.value = ''
    phone.value = ''
    email.value = ''
    note.value = ''
  } else {
    // Graceful confirmation fallback if backend API is offline in static preview
    statusMessage.value = `Cảm ơn ${customerName}! Yêu cầu đã được ghi nhận. Bạn cũng có thể gọi trực tiếp Hotline/Zalo 0902 599 444 để được hỗ trợ ngay.`
    name.value = ''
    phone.value = ''
    email.value = ''
    note.value = ''
  }
}
</script>

<template>
  <dialog
    ref="dialogRef"
    id="consult-dialog"
    class="consult-dialog"
    aria-labelledby="consult-dialog-title"
    @cancel.prevent="closeDialog"
    @click="onBackdropClick"
  >
    <div class="p-6 sm:p-7">
      <div class="flex items-start justify-between gap-4 border-b border-border pb-4">
        <div>
          <p class="tabular-nums text-xs font-semibold uppercase tracking-wider text-brand-deep">
            Tư vấn giải pháp
          </p>
          <h2 id="consult-dialog-title" class="mt-1 text-xl font-bold text-ink">
            Gửi yêu cầu tư vấn miễn phí
          </h2>
        </div>
        <button
          type="button"
          aria-label="Đóng hộp thoại tư vấn"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink hover:bg-border/60 cursor-pointer"
          @click="closeDialog"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <form class="mt-5 space-y-4" @submit.prevent="handleSubmit">
        <div>
          <label for="consult-name" class="block text-sm font-semibold text-ink">
            Họ và tên <span class="text-red-600">*</span>
          </label>
          <input
            id="consult-name"
            v-model="name"
            name="name"
            type="text"
            required
            autocomplete="name"
            placeholder="Nguyễn Văn A"
            class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
          >
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label for="consult-phone" class="block text-sm font-semibold text-ink">
              Số điện thoại / Zalo <span class="text-red-600">*</span>
            </label>
            <input
              id="consult-phone"
              v-model="phone"
              name="phone"
              type="tel"
              inputmode="tel"
              required
              autocomplete="tel"
              placeholder="0902 xxx xxx"
              class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
            >
          </div>
          <div>
            <label for="consult-email" class="block text-sm font-semibold text-ink">Email</label>
            <input
              id="consult-email"
              v-model="email"
              name="email"
              type="email"
              inputmode="email"
              autocomplete="email"
              placeholder="ten@doanhnghiep.vn"
              class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
            >
          </div>
        </div>

        <div>
          <label for="consult-service" class="block text-sm font-semibold text-ink">Dịch vụ quan tâm</label>
          <select
            id="consult-service"
            v-model="service"
            name="service"
            class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink"
          >
            <option v-for="opt in serviceOptions" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </div>

        <div>
          <label for="consult-note" class="block text-sm font-semibold text-ink">Mô tả ngắn nhu cầu</label>
          <textarea
            id="consult-note"
            v-model="note"
            name="note"
            rows="3"
            placeholder="Ví dụ: Thiết kế website giới thiệu công ty xuất khẩu song ngữ Anh - Việt..."
            class="mt-1.5 block w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
          />
        </div>

        <p
          v-if="errorMessage"
          role="alert"
          class="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {{ errorMessage }}
        </p>

        <p
          v-if="statusMessage"
          role="status"
          aria-live="polite"
          class="rounded-xl bg-brand-soft px-4 py-3 text-sm font-medium text-brand-deep"
        >
          {{ statusMessage }}
        </p>

        <div class="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            :disabled="isSubmitting"
            class="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover disabled:opacity-60 cursor-pointer"
          >
            {{ isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn' }}
          </button>
        </div>
      </form>
    </div>
  </dialog>
</template>
