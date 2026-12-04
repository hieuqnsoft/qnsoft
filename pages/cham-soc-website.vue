<script setup lang="ts">
import ServiceDetailPage, { type ServiceDefaults } from '~/components/ServiceDetailPage.vue'

const defaults: ServiceDefaults = {
  slug: 'cham-soc-website',
  orderNum: '05',
  breadcrumbLabel: 'Chăm sóc & Bảo trì Web',
  badge: 'Vận hành an toàn · QNSOFT',
  titlePrefix: 'Chăm sóc &',
  titleHighlight: 'Bảo trì Website 24/7.',
  subtitle:
    'Giải phóng đội ngũ của bạn khỏi nỗi lo kỹ thuật: QNSOFT giám sát hoạt động, sao lưu dữ liệu định kỳ, cập nhật nội dung và bảo vệ website khỏi mã độc.',
  startingPrice: 'Từ 900.000đ / tháng',
  deliveryTime: 'Tiếp nhận & xử lý 24/7',
  ctaLabel: 'Đăng ký gói Chăm sóc Web',
  seoTitle: 'Chăm sóc & Bảo trì Website trọn gói 24/7 | QNSOFT',
  seoDescription:
    'Giám sát uptime, sao lưu định kỳ, cập nhật nội dung và bảo mật chống mã độc toàn diện cho website doanh nghiệp. Liên hệ QNSOFT — Hotline 0902 599 444.',
  seoImage: '/assets/projects/daithanh.png',
  highlights: [
    {
      title: 'Sao lưu tự động định kỳ',
      description: 'Backup mã nguồn và cơ sở dữ liệu ra máy chủ độc lập giúp khôi phục tức thì khi có sự cố.',
    },
    {
      title: 'Bảo mật & Diệt mã độc',
      description: 'Quét lỗ hổng định kỳ, cập nhật bản vá bảo mật, gia cố tường lửa và chứng chỉ HTTPS/SSL.',
    },
    {
      title: 'Cập nhật nội dung & Banner',
      description: 'Hỗ trợ đăng bài mới, chỉnh sửa giá sản phẩm, thay banner khuyến mãi nhanh chóng theo yêu cầu.',
    },
    {
      title: 'Giám sát Uptime & Tốc độ',
      description: 'Cảnh báo sớm khi website chậm hoặc gián đoạn, đảm bảo trải nghiệm mượt mà cho khách hàng.',
    },
  ],
  deliverables: [
    'Giám sát trạng thái hoạt động (Uptime Monitoring) 24/7',
    'Sao lưu định kỳ toàn bộ dữ liệu và kiểm thử khôi phục',
    'Cập nhật hệ thống, vá lỗi bảo mật & quét mã độc chuyên sâu',
    'Tối ưu dung lượng ảnh, cơ sở dữ liệu để giữ tốc độ tải nhanh',
    'Hỗ trợ cập nhật bài viết, sản phẩm và banner theo gói',
    'Báo cáo tình trạng vận hành website hàng tháng',
  ],
}
</script>

<template>
  <ServiceDetailPage :defaults="defaults" />
</template>
