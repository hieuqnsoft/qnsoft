<script setup lang="ts">
import ServiceDetailPage, { type ServiceDefaults } from '~/components/ServiceDetailPage.vue'

const defaults: ServiceDefaults = {
  slug: 'content-marketing',
  orderNum: '04',
  breadcrumbLabel: 'Content Marketing & SEO',
  badge: 'Tăng trưởng tự nhiên · QNSOFT',
  titlePrefix: 'Content Marketing &',
  titleHighlight: 'SEO Tổng thể bền vững.',
  subtitle:
    'Biên tập bài viết chuyên sâu, tối ưu cấu trúc nội dung và chăm sóc website định kỳ giúp thương hiệu thu hút lưu lượng tìm kiếm tự nhiên ổn định lâu dài.',
  startingPrice: 'Từ 3,5 triệu / tháng',
  deliveryTime: 'Kế hoạch nội dung theo tháng',
  ctaLabel: 'Nhận tư vấn Content & SEO',
  seoTitle: 'Content Marketing & SEO Tổng thể bền vững | QNSOFT',
  seoDescription:
    'Biên tập bài viết chuẩn SEO chuyên sâu, tối ưu cấu trúc nội dung giúp website tăng trưởng lưu lượng tìm kiếm tự nhiên bền vững. Hotline 0902 599 444.',
  seoImage: '/assets/projects/csigarden.png',
  highlights: [
    {
      title: 'Nội dung chuyên sâu theo ngành',
      description: 'Nghiên cứu sản phẩm và chân dung khách hàng để viết nội dung thực tế, giàu giá trị và đúng chuẩn E-E-A-T.',
    },
    {
      title: 'Cấu trúc On-page chuẩn Google',
      description: 'Tối ưu tiêu đề, heading H1–H3, liên kết nội bộ, thẻ meta và hình ảnh minh họa đồng bộ.',
    },
    {
      title: 'Tăng trưởng traffic tự nhiên',
      description: 'Giảm phụ thuộc chi phí quảng cáo dài hạn bằng hệ thống bài viết phủ từ khóa thông tin và mua hàng.',
    },
    {
      title: 'Theo dõi thứ hạng minh bạch',
      description: 'Báo cáo số lượng bài xuất bản, từ khóa tăng trưởng và lượt truy cập từ Google Search Console.',
    },
  ],
  deliverables: [
    'Lập bộ từ khóa mục tiêu & kế hoạch biên tập theo tháng',
    'Biên tập bài viết chuẩn SEO kèm hình ảnh thiết kế đồng bộ',
    'Tối ưu SEO On-page, internal link và Schema cho từng bài',
    'Đăng tải định kỳ lên Website & đồng bộ chia sẻ Fanpage',
    'Kiểm tra chỉ số lập chỉ mục (Index) trên Google Search Console',
    'Báo cáo tiến độ và hiệu quả tăng trưởng lưu lượng hàng tháng',
  ],
}
</script>

<template>
  <ServiceDetailPage :defaults="defaults" />
</template>
