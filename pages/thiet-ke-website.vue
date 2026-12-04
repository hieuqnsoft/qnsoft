<script setup lang="ts">
import ServiceDetailPage, { type ServiceDefaults } from '~/components/ServiceDetailPage.vue'

const defaults: ServiceDefaults = {
  slug: 'thiet-ke-website',
  orderNum: '01',
  breadcrumbLabel: 'Thiết kế Website',
  badge: 'Dịch vụ cốt lõi · QNSOFT',
  titlePrefix: 'Thiết kế website',
  titleHighlight: 'chuyên nghiệp, chuẩn SEO.',
  subtitle:
    'Hỗ trợ lên ý tưởng, thiết kế giao diện hiện đại mang dấu ấn thương hiệu riêng, tối ưu tốc độ tải trang và trải nghiệm chuyển đổi trên mọi thiết bị.',
  startingPrice: 'Từ 6 triệu / trọn gói',
  deliveryTime: '7 – 15 ngày làm việc',
  ctaLabel: 'Nhận báo giá Thiết kế Website',
  seoTitle: 'Thiết kế Website chuẩn SEO chuyên nghiệp | QNSOFT',
  seoDescription:
    'Thiết kế website giao diện độc quyền chuẩn SEO, tối ưu tốc độ tải trang và tỷ lệ chuyển đổi trên mọi thiết bị. Trọn gói từ 6 triệu — Hotline 0902 599 444.',
  seoImage: '/assets/projects/goldenlife.png',
  lowPrice: '6000000',
  highPrice: '9000000',
  highlights: [
    {
      title: 'Giao diện riêng theo ngành',
      description: 'Không dùng mẫu đại trà; bố cục được tinh chỉnh phù hợp hành vi khách hàng trong lĩnh vực của bạn.',
    },
    {
      title: 'Chuẩn SEO & Core Web Vitals',
      description: 'Cấu trúc heading ngữ nghĩa, sitemap, Schema và ảnh tối ưu giúp website thân thiện Google ngay từ ngày đầu.',
    },
    {
      title: 'Quản trị tiếng Việt dễ dùng',
      description: 'Đội ngũ nhân sự không chuyên kỹ thuật vẫn tự cập nhật bài viết, sản phẩm và hình ảnh trong vài phút.',
    },
    {
      title: 'Hỗ trợ kỹ thuật 24/7',
      description: 'Bảo hành kỹ thuật, hướng dẫn sử dụng 1-1 và đồng hành nâng cấp dài lâu cùng doanh nghiệp.',
    },
  ],
  deliverables: [
    'Tư vấn sơ đồ trang multipage & trải nghiệm người dùng (UX)',
    'Thiết kế giao diện tương thích Mobile, Tablet và Desktop',
    'Tối ưu tốc độ tải trang, nén tài nguyên và bảo mật HTTPS/SSL',
    'Tích hợp nút liên hệ nhanh (Hotline, Zalo, Messenger) & form báo giá',
    'Cài đặt Google Analytics 4 và Google Search Console',
    'Bàn giao tài khoản quản trị & tài liệu hướng dẫn vận hành chi tiết',
  ],
}
</script>

<template>
  <ServiceDetailPage :defaults="defaults" />
</template>
