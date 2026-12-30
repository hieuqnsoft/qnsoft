<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWpApi } from '~/composables/useWpApi'
import { useYoastSeo } from '~/composables/useYoastSeo'
import { useConfigStore } from '~/stores/config'
import { useQnsoftInteractions } from '~/composables/useQnsoftInteractions'
import type {
  QuickTldItem,
  DomainCatalogItem,
  DomainPricingFee,
  DomainCheckItem,
  HostingPricingResponse,
  HostingCategoryItem,
  HostingPlanItem,
  OrderSelectionPayload,
} from '~/types/inet'

const api = useWpApi()
const store = useConfigStore()
const pageRoot = ref<HTMLElement | null>(null)
const domainSearchRef = ref<{ focusWithTld: (tld: string) => void } | null>(null)
useQnsoftInteractions(pageRoot)

const [
  { data: domainPricingData },
  { data: hostingPricingData },
  { data: wpPage },
] = await Promise.all([
  useAsyncData('qnsoft-domain-pricing', () =>
    $fetch<{
      success: boolean
      quickTlds: QuickTldItem[]
      catalog: DomainCatalogItem[]
      pricingMap: Record<string, DomainPricingFee>
    }>('/api/domain/pricing')
  ),
  useAsyncData('qnsoft-hosting-pricing', () =>
    $fetch<HostingPricingResponse>('/api/hosting/pricing')
  ),
  useAsyncData('service-page-hosting-ten-mien', () =>
    api.getSingle('hosting-ten-mien', 'page').catch(() => null)
  ),
])

const scf = computed<Record<string, any>>(() => (wpPage.value?.scf as any) || {})
const hotline = computed(() => store.config?.contact?.hotline || '0902 599 444')

const quickTlds = computed<QuickTldItem[]>(() => domainPricingData.value?.quickTlds || [])
const domainCatalog = computed<DomainCatalogItem[]>(() => domainPricingData.value?.catalog || [])
const domainPricingMap = computed<Record<string, DomainPricingFee>>(() => domainPricingData.value?.pricingMap || {})
const hostingCategories = computed<HostingCategoryItem[]>(() => hostingPricingData.value?.categories || [])
const totalHostingPlans = computed<number>(() => hostingPricingData.value?.totalPlans || 0)
const hostingSource = computed<'live' | 'fallback'>(() => hostingPricingData.value?.source || 'fallback')

// Hero copy (preserves WP SCF overrides while defaulting to domain & hosting search focus)
const badgeText = computed(() => scf.value.badge_text || 'Hạ tầng tốc độ cao · QNSOFT')
const titlePrefix = computed(() => scf.value.title_prefix || 'Tra cứu Tên miền chính chủ &')
const titleHighlight = computed(() => scf.value.title_highlight || 'Hosting NVMe tốc độ cao.')
const subtitle = computed(
  () =>
    scf.value.solution ||
    'Tra cứu tên miền theo thời gian thực và lựa chọn các gói Cloud Hosting, WordPress, AMD NVMe tốc độ cao với bảng giá minh bạch, tặng SSL miễn phí và hỗ trợ kỹ thuật 24/7.'
)

const defaultHighlights = [
  {
    title: 'Ổ cứng NVMe & LiteSpeed Web Server',
    description: 'Tốc độ đọc ghi vượt trội giúp rút ngắn thời gian phản hồi máy chủ (TTFB) và tối ưu điểm Core Web Vitals.',
  },
  {
    title: 'Đăng ký tên miền chính chủ',
    description: 'Hỗ trợ trọn gói hồ sơ đăng ký tên miền .vn, .com.vn, .com đứng tên cá nhân hoặc doanh nghiệp, xuất hóa đơn VAT đầy đủ.',
  },
  {
    title: 'Miễn phí ZeroSSL & Backup hàng ngày',
    description: 'Tự động gia hạn chứng chỉ HTTPS bảo mật và sao lưu dữ liệu hằng ngày giúp website luôn an toàn trước mọi sự cố.',
  },
  {
    title: 'Kỹ sư QNSOFT hỗ trợ cài đặt 24/7',
    description: 'Miễn phí chuyển dữ liệu từ nhà cung cấp cũ, cấu hình DNS Cloudflare và tối ưu tốc độ website ngay sau khi kích hoạt.',
  },
]

const highlights = computed(() => {
  if (Array.isArray(scf.value.commitments_list) && scf.value.commitments_list.length > 0) {
    return scf.value.commitments_list.map((c: any) => ({
      title: c.title || '',
      description: c.description || '',
    }))
  }
  return defaultHighlights
})

const defaultDeliverables = [
  'Kiểm tra & đăng ký tên miền chính chủ nhanh chóng, minh bạch',
  'Kích hoạt gói Hosting NVMe / WordPress / AMD trong 15 phút',
  'Cài đặt chứng chỉ bảo mật SSL (HTTPS) và cấu hình Cloudflare DNS miễn phí',
  'Chuyển toàn bộ dữ liệu website từ máy chủ cũ không gián đoạn hoạt động',
  'Tặng bộ công cụ bản quyền (Rank Math SEO Pro, MyThemeShop) theo từng gói',
  'Cảnh báo gia hạn trước hạn & hỗ trợ kỹ thuật trực tiếp qua Hotline/Zalo 24/7',
]

const deliverables = computed(() => {
  if (Array.isArray(scf.value.features_list) && scf.value.features_list.length > 0) {
    return scf.value.features_list
      .map((f: any) => (typeof f === 'string' ? f : f?.feature_text || ''))
      .filter(Boolean)
  }
  return defaultDeliverables
})

const defaultFaqs = [
  {
    question: 'Giá tên miền và Hosting trên trang có phải giá niêm yết chính thức không?',
    answer: 'Có. Toàn bộ trạng thái tên miền, biểu phí đăng ký/gia hạn và danh sách gói Hosting đều được cập nhật tự động theo thời gian thực, công khai minh bạch và không phát sinh chi phí ẩn.',
  },
  {
    question: 'Đăng ký tên miền qua QNSOFT có đứng tên chính chủ doanh nghiệp không?',
    answer: 'Hoàn toàn chính chủ 100%. Sau khi xác nhận hồ sơ (CCCD đối với cá nhân hoặc MST đối với doanh nghiệp), tên miền được đăng ký trực tiếp đứng tên bạn trên hệ thống VNNIC / ICANN và xuất hóa đơn VAT điện tử hợp lệ.',
  },
  {
    question: 'Tôi đang dùng Hosting ở nhà cung cấp khác có được hỗ trợ chuyển dữ liệu không?',
    answer: 'Có. Kỹ sư QNSOFT hỗ trợ sao lưu và chuyển toàn bộ mã nguồn, cơ sở dữ liệu cũng như trỏ DNS sang gói Hosting mới hoàn toàn miễn phí, đảm bảo website không bị gián đoạn truy cập.',
  },
  {
    question: 'Sau khi thanh toán bao lâu thì tên miền và Hosting được kích hoạt?',
    answer: 'Ngay khi nhận được chuyển khoản theo mã VietQR đơn hàng, hệ thống và kỹ sư QNSOFT sẽ kích hoạt tên miền, khởi tạo gói Hosting, cài đặt SSL và bàn giao thông tin quản trị trong vòng 15 phút.',
  },
]

const faqs = computed(() => {
  if (Array.isArray(scf.value.service_faqs) && scf.value.service_faqs.length > 0) {
    return scf.value.service_faqs.filter((f: any) => f.question && f.answer)
  }
  return defaultFaqs
})

const wpExtraContent = computed(() => {
  const html = optimizeWpHtml(extractRawHtml(wpPage.value?.content))
  return toPlainText(html).length > 0 ? html : ''
})

// Modal states
const whoisTargetDomain = ref<string | null>(null)
const orderSelection = ref<OrderSelectionPayload | null>(null)

const handleRegisterDomain = (item: DomainCheckItem) => {
  orderSelection.value = {
    kind: 'domain',
    domain: item,
  }
}

const handleRegisterHosting = (payload: {
  category: HostingCategoryItem
  plan: HostingPlanItem
  defaultMonths: number
}) => {
  orderSelection.value = {
    kind: 'hosting',
    hosting: payload,
  }
}

const handleInspectWhois = (domain: string) => {
  whoisTargetDomain.value = domain
}

const handleCheckTldFromCatalog = (tld: string) => {
  domainSearchRef.value?.focusWithTld(tld)
}

const handleOpenConsult = (note?: string) => {
  store.openLeadModal('hosting-ten-mien', note || '')
}

// SEO & Structured Data
useYoastSeo(
  () => wpPage.value?.yoast_head_json,
  () => ({
    title: 'Tra cứu Tên miền & Bảng giá Hosting NVMe Tốc Độ Cao | QNSOFT',
    description:
      'Tra cứu tên miền theo thời gian thực. Bảng giá các gói Cloud Hosting NVMe, WordPress Hosting, AMD Hosting tốc độ cao tại QNSOFT kèm SSL miễn phí & hỗ trợ 24/7.',
    image: '/assets/projects/ga-phu-quy.png',
  })
)

useBreadcrumbSchema([
  { name: 'Trang chủ', path: '/' },
  { name: 'Dịch vụ', path: '/dich-vu' },
  { name: 'Hosting & Tên miền', path: '/hosting-ten-mien' },
])

useServiceSchema({
  name: 'Dịch vụ Tên miền & Hosting NVMe Tốc Độ Cao',
  description:
    'Tra cứu và đăng ký tên miền chính chủ; cung cấp Cloud Hosting NVMe, WordPress Hosting, AMD Hosting và Turbo Hosting tốc độ cao tại QNSOFT.',
})

useFaqSchema(() => faqs.value)
</script>

<template>
  <div ref="pageRoot">
    <!-- 1. Hero + Live Domain Search -->
    <InfraDomainSearchSection
      ref="domainSearchRef"
      :quick-tlds="quickTlds"
      :pricing-map="domainPricingMap"
      :badge-text="badgeText"
      :title-prefix="titlePrefix"
      :title-highlight="titleHighlight"
      :subtitle="subtitle"
      :total-hosting-plans="totalHostingPlans"
      :hotline="hotline"
      @register-domain="handleRegisterDomain"
      @inspect-whois="handleInspectWhois"
      @open-consult="handleOpenConsult"
    />

    <!-- 2. Hosting Packages Showcase -->
    <InfraHostingPackagesSection
      :categories="hostingCategories"
      :total-plans="totalHostingPlans"
      :source="hostingSource"
      @register-hosting="handleRegisterHosting"
      @open-consult="handleOpenConsult"
    />

    <!-- 3. Full Domain Pricing Catalog -->
    <InfraDomainPricingCatalog
      v-if="domainCatalog.length"
      :catalog="domainCatalog"
      @check-tld="handleCheckTldFromCatalog"
    />

    <!-- 4. QNSOFT Value Proposition & Deliverables -->
    <section class="qn-bento-section py-12 sm:py-20" aria-labelledby="infra-highlights-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div class="lg:col-span-7">
            <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-deep sm:text-xs">
              Lợi thế khi đăng ký tại QNSOFT
            </p>
            <h2
              id="infra-highlights-heading"
              class="mt-2 text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold tracking-[-0.025em] text-ink"
            >
              Không chỉ bán hạ tầng — đội ngũ kỹ sư đồng hành vận hành website.
            </h2>

            <div class="mt-5 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2 qn-mobile-snap">
              <article
                v-for="(item, idx) in highlights"
                :key="idx"
                class="qn-bento-card-light rounded-2xl border border-border p-5 sm:p-6"
              >
                <h3 class="text-base font-bold text-ink sm:text-lg" v-html="toInlineHtml(item.title)" />
                <p class="mt-2 text-sm leading-relaxed text-ink-muted" v-html="toInlineHtml(item.description)" />
              </article>
            </div>
          </div>

          <div class="qn-glass-card rounded-2xl border border-border p-5 sm:rounded-[1.5rem] sm:p-7 lg:col-span-5">
            <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-deep sm:text-xs">
              Cam kết bàn giao
            </p>
            <h3 class="mt-2 text-lg font-bold text-ink sm:text-xl">Hỗ trợ trọn gói đi kèm mọi đơn hàng</h3>
            <ul class="mt-4 space-y-3 border-t border-border pt-4 sm:mt-5 sm:space-y-3.5 sm:pt-5">
              <li
                v-for="(feat, fIdx) in deliverables"
                :key="fIdx"
                class="flex items-start gap-3 text-sm text-ink"
              >
                <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-deep" aria-hidden="true"></span>
                <span v-html="toInlineHtml(feat)" />
              </li>
            </ul>
            <div class="mt-5 flex flex-col gap-2.5 border-t border-border pt-4 sm:mt-6 sm:pt-5">
              <button
                type="button"
                class="flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep sm:min-h-11 cursor-pointer"
                @click="handleOpenConsult('Cần tư vấn đăng ký Tên miền & Hosting')"
              >
                Tư vấn miễn phí · Hotline {{ hotline }}
              </button>
            </div>
          </div>
        </div>

        <!-- Optional WordPress Editor Content -->
        <div v-if="wpExtraContent" class="mt-10 rounded-2xl border border-border bg-canvas p-5 sm:mt-12 sm:rounded-[1.5rem] sm:p-10">
          <div class="wp-content" v-html="wpExtraContent" />
        </div>
      </div>
    </section>

    <!-- 5. FAQ Accordion -->
    <section v-if="faqs.length" class="qn-editorial-bg border-t border-border py-12 pb-16 sm:py-16" aria-labelledby="infra-faq-heading">
      <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-deep sm:text-xs">
          Giải đáp câu hỏi
        </p>
        <h2 id="infra-faq-heading" class="mt-2 text-[clamp(1.4rem,2.4vw,2rem)] font-bold text-ink">
          Câu hỏi thường gặp về Tên miền &amp; Hosting
        </h2>
        <div class="mt-5 grid grid-cols-1 gap-3 sm:mt-7 sm:gap-3.5 lg:grid-cols-2 lg:items-start">
          <details
            v-for="(faq, idx) in faqs"
            :key="idx"
            class="faq-item"
            :open="idx === 0"
          >
            <summary>
              <span v-html="toInlineHtml(faq.question)" />
              <span class="faq-plus" aria-hidden="true">+</span>
            </summary>
            <div class="faq-answer" v-html="toInlineHtml(faq.answer)" />
          </details>
        </div>
      </div>
    </section>

    <!-- Modals -->
    <InfraDomainWhoisModal
      :domain="whoisTargetDomain"
      @close="whoisTargetDomain = null"
    />

    <InfraOrderModal
      :selection="orderSelection"
      @close="orderSelection = null"
    />
  </div>
</template>
