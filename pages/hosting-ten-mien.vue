<script setup lang="ts">
import ServiceDetailPage, { type ServiceDefaults } from '~/components/ServiceDetailPage.vue'

const defaults: ServiceDefaults = {
  slug: 'hosting-ten-mien',
  orderNum: '06',
  breadcrumbLabel: 'Hosting & Tên miền',
  badge: 'Hạ tầng tốc độ cao · QNSOFT',
  titlePrefix: 'Hosting NVMe tốc độ cao &',
  titleHighlight: 'Đăng ký Tên miền chính chủ.',
  subtitle:
    'Hạ tầng lưu trữ NVMe tối ưu tốc độ phản hồi máy chủ, tích hợp SSL miễn phí và hỗ trợ kỹ thuật cấu hình DNS, Email doanh nghiệp trọn gói.',
  startingPrice: 'Tên miền từ 46.000đ/năm',
  deliveryTime: 'Kích hoạt nhanh trong 15 phút',
  ctaLabel: 'Tư vấn Hosting & Tên miền',
  seoTitle: 'Hosting NVMe tốc độ cao & Đăng ký Tên miền | QNSOFT',
  seoDescription:
    'Hạ tầng Hosting NVMe tốc độ cao, tặng SSL miễn phí, hỗ trợ cấu hình DNS và Email doanh nghiệp trọn gói từ đội ngũ kỹ thuật QNSOFT. Hotline 0902 599 444.',
  seoImage: '/assets/projects/ga-phu-quy.png',
  highlights: [
    {
      title: 'Ổ cứng NVMe & LiteSpeed',
      description: 'Tốc độ đọc ghi vượt trội giúp rút ngắn thời gian phản hồi máy chủ (TTFB) và tăng điểm PageSpeed.',
    },
    {
      title: 'Đăng ký tên miền chính chủ',
      description: 'Hỗ trợ đầy đủ thủ tục đăng ký tên miền .vn, .com.vn, .com đứng tên doanh nghiệp, xuất VAT.',
    },
    {
      title: 'SSL miễn phí & Backup ngày',
      description: 'Tự động gia hạn chứng chỉ HTTPS bảo mật và sao lưu dữ liệu hằng ngày an toàn.',
    },
    {
      title: 'Cấu hình Email doanh nghiệp',
      description: 'Thiết lập chuẩn SPF, DKIM, DMARC giúp email @tenmien.vn vào thẳng hộp thư chính (Inbox).',
    },
  ],
  deliverables: [
    'Tư vấn chọn tên miền đẹp chuẩn thương hiệu & đăng ký chính chủ',
    'Cung cấp gói Hosting SSD NVMe tối ưu riêng cho Website / WordPress / Nuxt',
    'Cài đặt chứng chỉ bảo mật SSL (HTTPS) và cấu hình Cloudflare DNS',
    'Chuyển dữ liệu website từ nhà cung cấp cũ miễn phí, không gián đoạn',
    'Hỗ trợ thiết lập Email doanh nghiệp theo tên miền riêng',
    'Theo dõi hạn gia hạn & hỗ trợ kỹ thuật máy chủ 24/7',
  ],
}
</script>

<template>
  <ServiceDetailPage :defaults="defaults" />
</template>
