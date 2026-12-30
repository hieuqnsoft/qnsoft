<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  X,
  Loader2,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Globe,
  Server,
} from 'lucide-vue-next'
import type { OrderSelectionPayload } from '~/types/inet'

const props = defineProps<{
  selection: OrderSelectionPayload | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const dialogRef = ref<HTMLDialogElement | null>(null)
const isSubmitting = ref(false)
const errorMessage = ref('')
const copiedField = ref<string>('')

// Shared form fields
const customerName = ref('')
const phone = ref('')
const email = ref('')
const companyName = ref('')
const note = ref('')

// Domain-specific fields
const domainYears = ref(1)
const registrantType = ref<'personal' | 'business'>('personal')
const idNumber = ref('')
const address = ref('')

// Hosting-specific fields
const hostingMonths = ref(12)
const linkedDomain = ref('')

// Order result state
const orderResult = ref<any>(null)

const formatVnd = (num: number) =>
  new Intl.NumberFormat('vi-VN').format(Math.round(num)) + 'đ'

const priceBreakdown = computed(() => {
  if (!props.selection) return null

  if (props.selection.kind === 'domain' && props.selection.domain) {
    const fee = props.selection.domain.pricing
    const firstYear = fee.register
    const renew = fee.renew > 0 ? fee.renew : fee.register
    const subtotal = firstYear + Math.max(0, domainYears.value - 1) * renew
    const vatRate = fee.vat || (props.selection.domain.domain.endsWith('.vn') ? 0 : 10)
    const vatAmount = Math.round(subtotal * (vatRate / 100))
    return {
      unitLabel: `${domainYears.value} năm`,
      subtotal,
      vatRate,
      vatAmount,
      grandTotal: subtotal + vatAmount,
    }
  }

  if (props.selection.kind === 'hosting' && props.selection.hosting) {
    const { plan } = props.selection.hosting
    const subtotal = plan.monthlyPrice * hostingMonths.value
    const vatRate = plan.vat || 10
    const vatAmount = Math.round(subtotal * (vatRate / 100))
    return {
      unitLabel: `${hostingMonths.value} tháng`,
      subtotal,
      vatRate,
      vatAmount,
      grandTotal: subtotal + vatAmount,
    }
  }

  return null
})

watch(
  () => props.selection,
  (next) => {
    const dialog = dialogRef.value
    if (!dialog) return

    if (next) {
      errorMessage.value = ''
      orderResult.value = null
      copiedField.value = ''
      if (next.kind === 'domain') {
        domainYears.value = 1
      } else if (next.kind === 'hosting' && next.hosting) {
        hostingMonths.value = Math.max(next.hosting.plan.minReg || 3, next.hosting.defaultMonths || 12)
      }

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

const onBackdropClick = (event: MouseEvent) => {
  if (event.target === dialogRef.value) {
    emit('close')
  }
}

const copyText = async (key: string, value: string) => {
  try {
    await navigator.clipboard.writeText(value)
    copiedField.value = key
    setTimeout(() => {
      if (copiedField.value === key) copiedField.value = ''
    }, 1800)
  } catch {
    // Ignore clipboard failure
  }
}

const handleSubmit = async () => {
  if (!props.selection) return
  if (!customerName.value.trim() || !phone.value.trim() || !email.value.trim()) {
    errorMessage.value = 'Vui lòng nhập đầy đủ Họ tên, Số điện thoại/Zalo và Email.'
    return
  }

  isSubmitting.value = true
  errorMessage.value = ''

  try {
    if (props.selection.kind === 'domain' && props.selection.domain) {
      const res = await $fetch('/api/domain/register', {
        method: 'POST',
        body: {
          domain: props.selection.domain.domain,
          duration: domainYears.value,
          registrantType: registrantType.value,
          customerName: customerName.value.trim(),
          phone: phone.value.trim(),
          email: email.value.trim(),
          idNumber: idNumber.value.trim(),
          address: address.value.trim(),
          dnsOption: 'default',
        },
      })
      orderResult.value = res
    } else if (props.selection.kind === 'hosting' && props.selection.hosting) {
      const res = await $fetch('/api/hosting/register', {
        method: 'POST',
        body: {
          planId: props.selection.hosting.plan.planId,
          planType: props.selection.hosting.plan.type,
          durationMonths: hostingMonths.value,
          domain: linkedDomain.value.trim(),
          customerName: customerName.value.trim(),
          phone: phone.value.trim(),
          email: email.value.trim(),
          companyName: companyName.value.trim(),
          note: note.value.trim(),
        },
      })
      orderResult.value = res
    }
  } catch (err: any) {
    errorMessage.value =
      err?.data?.statusMessage ||
      err?.statusMessage ||
      'Có lỗi xảy ra khi gửi đơn đăng ký. Vui lòng thử lại hoặc gọi Hotline 0902 599 444.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <dialog
    ref="dialogRef"
    id="infra-order-dialog"
    class="consult-dialog qn-sheet-dialog"
    style="inline-size: min(94dvw, 39rem);"
    aria-labelledby="infra-order-title"
    @cancel.prevent="emit('close')"
    @click="onBackdropClick"
  >
    <div v-if="selection" class="p-5 sm:p-7">
      <!-- Header -->
      <div class="sticky top-0 z-10 -mx-5 -mt-5 flex items-start justify-between gap-4 border-b border-border bg-canvas px-5 pt-5 pb-4 sm:static sm:m-0 sm:bg-transparent sm:p-0 sm:pb-4">
        <div class="min-w-0">
          <p class="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-deep sm:text-xs">
            <Globe v-if="selection.kind === 'domain'" class="h-3.5 w-3.5" aria-hidden="true" />
            <Server v-else class="h-3.5 w-3.5" aria-hidden="true" />
            {{ selection.kind === 'domain' ? 'Đăng ký Tên miền chính chủ' : 'Đăng ký Hosting tốc độ cao' }}
          </p>
          <h2 id="infra-order-title" class="mt-1 break-all text-lg font-extrabold text-ink sm:text-xl">
            <template v-if="selection.kind === 'domain' && selection.domain">
              {{ selection.domain.domain }}
            </template>
            <template v-else-if="selection.kind === 'hosting' && selection.hosting">
              {{ selection.hosting.category.label }} · {{ selection.hosting.plan.name }}
            </template>
          </h2>
        </div>

        <button
          type="button"
          aria-label="Đóng hộp thoại đăng ký"
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-border/60 cursor-pointer"
          @click="emit('close')"
        >
          <X class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <!-- STEP 2: Order Confirmed + VietQR -->
      <div v-if="orderResult" class="mt-5 space-y-4 sm:space-y-5">
        <div class="flex items-start gap-3 rounded-xl border border-brand/40 bg-brand-soft p-4">
          <CheckCircle2 class="mt-0.5 h-5 w-5 shrink-0 text-brand-hover" aria-hidden="true" />
          <div class="text-sm text-ink">
            <p class="font-bold">Đã tiếp nhận yêu cầu · Mã đơn {{ orderResult.orderId }}</p>
            <p class="mt-1 text-xs leading-relaxed text-ink-muted">
              {{ orderResult.message }}
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-surface/45 p-4 sm:grid-cols-12 sm:items-center sm:gap-5">
          <div class="flex justify-center sm:col-span-5">
            <img
              :src="orderResult.payment.vietQrUrl"
              :alt="`Mã VietQR thanh toán đơn ${orderResult.orderId}`"
              class="h-44 w-44 rounded-xl border border-border bg-white object-contain p-1.5 sm:h-48 sm:w-48"
              loading="lazy"
            >
          </div>

          <dl class="space-y-2.5 text-xs sm:col-span-7">
            <div>
              <dt class="text-ink-muted">Ngân hàng</dt>
              <dd class="font-bold text-ink">{{ orderResult.payment.bankName }}</dd>
            </div>
            <div>
              <dt class="text-ink-muted">Chủ tài khoản</dt>
              <dd class="font-bold text-ink">{{ orderResult.payment.accountHolder }}</dd>
            </div>
            <div class="flex items-center justify-between gap-2 rounded-lg border border-border bg-white px-3 py-2">
              <div>
                <dt class="text-[11px] text-ink-muted">Số tài khoản</dt>
                <dd class="tabular-nums text-sm font-extrabold text-ink">{{ orderResult.payment.accountNumber }}</dd>
              </div>
              <button
                type="button"
                class="inline-flex min-h-9 items-center gap-1 rounded-md bg-surface px-3 py-1.5 text-xs font-bold text-ink hover:bg-brand-soft hover:text-brand-hover cursor-pointer"
                @click="copyText('acc', orderResult.payment.accountNumber)"
              >
                <Check v-if="copiedField === 'acc'" class="h-3.5 w-3.5 text-brand-deep" />
                <Copy v-else class="h-3.5 w-3.5" />
                {{ copiedField === 'acc' ? 'Đã chép' : 'Chép' }}
              </button>
            </div>
            <div class="flex items-center justify-between gap-2 rounded-lg border border-border bg-white px-3 py-2">
              <div class="min-w-0">
                <dt class="text-[11px] text-ink-muted">Nội dung chuyển khoản</dt>
                <dd class="truncate font-bold text-brand-hover">{{ orderResult.payment.transferSyntax }}</dd>
              </div>
              <button
                type="button"
                class="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-md bg-surface px-3 py-1.5 text-xs font-bold text-ink hover:bg-brand-soft hover:text-brand-hover cursor-pointer"
                @click="copyText('syntax', orderResult.payment.transferSyntax)"
              >
                <Check v-if="copiedField === 'syntax'" class="h-3.5 w-3.5 text-brand-deep" />
                <Copy v-else class="h-3.5 w-3.5" />
                {{ copiedField === 'syntax' ? 'Đã chép' : 'Chép' }}
              </button>
            </div>
            <div class="flex items-baseline justify-between border-t border-border pt-2">
              <dt class="font-semibold text-ink-muted">Tổng thanh toán</dt>
              <dd class="tabular-nums text-lg font-extrabold text-brand-deep">
                {{ orderResult.pricing.formattedTotal }}
              </dd>
            </div>
          </dl>
        </div>

        <div class="flex justify-end">
          <button
            type="button"
            class="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 text-sm font-bold text-white transition-colors hover:bg-brand-deep sm:min-h-11 sm:w-auto cursor-pointer"
            @click="emit('close')"
          >
            Hoàn tất
          </button>
        </div>
      </div>

      <!-- STEP 1: Order Form -->
      <form v-else class="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4" @submit.prevent="handleSubmit">
        <!-- Term & Price Summary -->
        <div v-if="priceBreakdown" class="rounded-2xl border border-border bg-surface/65 p-3.5 sm:p-4">
          <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <label
                :for="selection.kind === 'domain' ? 'order-domain-years' : 'order-hosting-months'"
                class="block text-xs font-semibold text-ink-muted"
              >
                Thời hạn đăng ký
              </label>

              <select
                v-if="selection.kind === 'domain'"
                id="order-domain-years"
                v-model.number="domainYears"
                class="mt-1 h-10 w-full rounded-lg border border-border bg-white px-3 text-base font-bold text-ink sm:w-auto sm:text-sm"
              >
                <option :value="1">1 năm</option>
                <option :value="2">2 năm</option>
                <option :value="3">3 năm</option>
                <option :value="5">5 năm</option>
              </select>

              <select
                v-else
                id="order-hosting-months"
                v-model.number="hostingMonths"
                class="mt-1 h-10 w-full rounded-lg border border-border bg-white px-3 text-base font-bold text-ink sm:w-auto sm:text-sm"
              >
                <option :value="3">3 tháng</option>
                <option :value="6">6 tháng</option>
                <option :value="12">12 tháng (1 năm)</option>
                <option :value="24">24 tháng (2 năm)</option>
                <option :value="36">36 tháng (3 năm)</option>
              </select>
            </div>

            <div class="flex items-baseline justify-between border-t border-border/70 pt-2.5 sm:block sm:border-t-0 sm:pt-0 sm:text-right">
              <p class="text-xs text-ink-muted">
                Tạm tính: <span class="tabular-nums font-semibold text-ink">{{ formatVnd(priceBreakdown.subtotal) }}</span>
                <span v-if="priceBreakdown.vatAmount > 0" class="block sm:inline">
                  + VAT ({{ priceBreakdown.vatRate }}%): <span class="tabular-nums">{{ formatVnd(priceBreakdown.vatAmount) }}</span>
                </span>
              </p>
              <p class="mt-0.5 tabular-nums text-xl font-extrabold text-brand-deep sm:text-2xl">
                {{ formatVnd(priceBreakdown.grandTotal) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Registrant type (for domain) -->
        <div v-if="selection.kind === 'domain'" class="grid grid-cols-2 gap-2">
          <button
            type="button"
            class="min-h-10 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer"
            :class="registrantType === 'personal'
              ? 'border-brand-deep bg-brand-soft text-ink'
              : 'border-border bg-white text-ink-muted hover:text-ink'"
            @click="registrantType = 'personal'"
          >
            Chủ thể Cá nhân
          </button>
          <button
            type="button"
            class="min-h-10 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer"
            :class="registrantType === 'business'
              ? 'border-brand-deep bg-brand-soft text-ink'
              : 'border-border bg-white text-ink-muted hover:text-ink'"
            @click="registrantType = 'business'"
          >
            Doanh nghiệp (VAT)
          </button>
        </div>

        <!-- Contact Fields -->
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
          <div>
            <label for="infra-order-name" class="block text-xs font-bold text-ink">
              {{ selection.kind === 'domain' && registrantType === 'business' ? 'Tên người đại diện / Doanh nghiệp' : 'Họ và tên' }}
              <span class="text-red-600">*</span>
            </label>
            <input
              id="infra-order-name"
              v-model="customerName"
              type="text"
              required
              autocomplete="name"
              placeholder="Nguyễn Văn A"
              class="mt-1 block min-h-11 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 sm:text-sm"
            >
          </div>

          <div>
            <label for="infra-order-phone" class="block text-xs font-bold text-ink">
              Số điện thoại / Zalo <span class="text-red-600">*</span>
            </label>
            <input
              id="infra-order-phone"
              v-model="phone"
              type="tel"
              inputmode="tel"
              required
              autocomplete="tel"
              placeholder="0902 xxx xxx"
              class="mt-1 block min-h-11 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 sm:text-sm"
            >
          </div>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
          <div>
            <label for="infra-order-email" class="block text-xs font-bold text-ink">
              Email nhận thông tin kích hoạt <span class="text-red-600">*</span>
            </label>
            <input
              id="infra-order-email"
              v-model="email"
              type="email"
              inputmode="email"
              required
              autocomplete="email"
              placeholder="ten@doanhnghiep.vn"
              class="mt-1 block min-h-11 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 sm:text-sm"
            >
          </div>

          <div v-if="selection.kind === 'domain'">
            <label for="infra-order-idnum" class="block text-xs font-bold text-ink">
              {{ registrantType === 'business' ? 'Mã số thuế' : 'Số CCCD (khai báo chính chủ)' }}
            </label>
            <input
              id="infra-order-idnum"
              v-model="idNumber"
              type="text"
              :placeholder="registrantType === 'business' ? '4101597485' : '0520xxxxxxxx'"
              class="mt-1 block min-h-11 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 sm:text-sm"
            >
          </div>

          <div v-else>
            <label for="infra-order-domain" class="block text-xs font-bold text-ink">
              Tên miền gắn với Hosting (nếu đã có)
            </label>
            <input
              id="infra-order-domain"
              v-model="linkedDomain"
              type="text"
              placeholder="vd: tencongty.vn"
              class="mt-1 block min-h-11 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 sm:text-sm"
            >
          </div>
        </div>

        <div v-if="selection.kind === 'hosting'" class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
          <div>
            <label for="infra-order-company" class="block text-xs font-bold text-ink">
              Tên doanh nghiệp (nếu cần xuất VAT)
            </label>
            <input
              id="infra-order-company"
              v-model="companyName"
              type="text"
              placeholder="Công ty TNHH..."
              class="mt-1 block min-h-11 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 sm:text-sm"
            >
          </div>
          <div>
            <label for="infra-order-note" class="block text-xs font-bold text-ink">Ghi chú thêm</label>
            <input
              id="infra-order-note"
              v-model="note"
              type="text"
              placeholder="Cần chuyển web cũ, cài SSL..."
              class="mt-1 block min-h-11 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 sm:text-sm"
            >
          </div>
        </div>

        <div v-else>
          <label for="infra-order-address" class="block text-xs font-bold text-ink">Địa chỉ chủ thể</label>
          <input
            id="infra-order-address"
            v-model="address"
            type="text"
            placeholder="Số nhà, đường, phường/xã, tỉnh/thành phố"
            class="mt-1 block min-h-11 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 sm:text-sm"
          >
        </div>

        <p v-if="errorMessage" role="alert" class="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
          {{ errorMessage }}
        </p>

        <div class="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p class="inline-flex items-center justify-center gap-1.5 text-xs text-ink-muted sm:justify-start">
            <ShieldCheck class="h-4 w-4 text-brand-deep" aria-hidden="true" />
            Kích hoạt nhanh trong 15 phút · Hỗ trợ 24/7
          </p>

          <button
            id="infra-order-submit"
            type="submit"
            :disabled="isSubmitting"
            class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-deep px-6 text-sm font-bold text-white transition-colors hover:bg-brand-hover disabled:opacity-60 sm:min-h-11 sm:w-auto cursor-pointer"
          >
            <Loader2 v-if="isSubmitting" class="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>{{ isSubmitting ? 'Đang tạo đơn...' : 'Xác nhận & nhận mã VietQR' }}</span>
          </button>
        </div>
      </form>
    </div>
  </dialog>
</template>
