<script setup lang="ts">
import ServiceDetailPage, { type ServiceDefaults } from '~/components/ServiceDetailPage.vue'

const defaults: ServiceDefaults = {
  slug: 'quang-cao-online',
  orderNum: '03',
  breadcrumbLabel: 'Quảng cáo Online',
  badge: 'Tăng trưởng doanh số · QNSOFT',
  titlePrefix: 'Quảng cáo Online',
  titleHighlight: 'đa kênh tối ưu chuyển đổi.',
  subtitle:
    'Tiếp cận đúng khách hàng đang có nhu cầu tìm kiếm sản phẩm và dịch vụ của bạn, tối ưu ngân sách quảng cáo dựa trên dữ liệu chuyển đổi thực tế.',
  startingPrice: 'Theo ngân sách chiến dịch',
  deliveryTime: 'Triển khai trong 2 – 5 ngày',
  ctaLabel: 'Nhận kế hoạch Quảng cáo',
  seoTitle: 'Quảng cáo Online đa kênh Google & Facebook Ads | QNSOFT',
  seoDescription:
    'Triển khai quảng cáo Google Ads, Facebook Ads tiếp cận đúng khách hàng mục tiêu, tối ưu chi phí theo dữ liệu chuyển đổi thực tế. Hotline 0902 599 444.',
  seoImage: '/assets/projects/awafood.png',
  highlights: [
    {
      title: 'Nhắm chọn đúng khách hàng',
      description: 'Phân tích từ khóa tìm kiếm Google và tệp hành vi Facebook/TikTok giúp giảm lãng phí ngân sách.',
    },
    {
      title: 'Đo lường chuyển đổi rõ ràng',
      description: 'Cài đặt đầy đủ Google Analytics 4, Conversion Tracking, Meta Pixel và đo lượt gọi/nhắn Zalo.',
    },
    {
      title: 'Tối ưu trang đích (Landing Page)',
      description: 'Cải thiện tốc độ tải và bố cục CTA trên website giúp tăng tỷ lệ khách hàng để lại thông tin.',
    },
    {
      title: 'Báo cáo minh bạch định kỳ',
      description: 'Cập nhật chi phí thực tế, số lượng khách hàng tiềm năng và phương án tối ưu hàng tuần/tháng.',
    },
  ],
  deliverables: [
    'Nghiên cứu bộ từ khóa chuyển đổi cao & phân tích đối thủ cùng ngành',
    'Thiết lập tài khoản & cấu trúc chiến dịch Google Ads / Facebook / TikTok',
    'Biên tập mẫu quảng cáo, hình ảnh và đề xuất tối ưu trang đích',
    'Cấu hình đo lường chuyển đổi (Form, Call, Zalo, Mua hàng)',
    'Theo dõi, loại trừ từ khóa rác và tối ưu giá thầu hàng ngày',
    'Báo cáo hiệu quả chiến dịch minh bạch theo định kỳ',
  ],
}
</script>

<template>
  <ServiceDetailPage :defaults="defaults" />
</template>
