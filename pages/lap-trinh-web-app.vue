<script setup lang="ts">
import ServiceDetailPage, { type ServiceDefaults } from '~/components/ServiceDetailPage.vue'

const defaults: ServiceDefaults = {
  slug: 'lap-trinh-web-app',
  orderNum: '02',
  breadcrumbLabel: 'Lập trình Web App',
  badge: 'Phát triển hệ thống · QNSOFT',
  titlePrefix: 'Lập trình Web App &',
  titleHighlight: 'Phần mềm quản lý doanh nghiệp.',
  subtitle:
    'Phát triển ứng dụng trên nền tảng web bám sát quy trình vận hành thực tế của doanh nghiệp, giảm thao tác thủ công và tiết kiệm chi phí quản lý dài hạn.',
  startingPrice: 'Báo giá theo tính năng',
  deliveryTime: '20 – 45 ngày theo giai đoạn',
  ctaLabel: 'Tư vấn giải pháp Web App',
  seoTitle: 'Lập trình Web App & Phần mềm quản lý doanh nghiệp | QNSOFT',
  seoDescription:
    'Phát triển ứng dụng Web App, CRM, ERP bám sát quy trình vận hành thực tế của doanh nghiệp, tối ưu tự động hóa và chi phí dài hạn. Hotline 0902 599 444.',
  seoImage: '/assets/projects/tuyphuoc1.png',
  highlights: [
    {
      title: 'Bám sát nghiệp vụ thực tế',
      description: 'Thiết kế luồng dữ liệu theo đúng quy trình bán hàng, kho vận, nhân sự hoặc đặt lịch của doanh nghiệp.',
    },
    {
      title: 'Phân quyền & Bảo mật cao',
      description: 'Quản lý vai trò chi tiết theo phòng ban, nhật ký thao tác và sao lưu dữ liệu an toàn định kỳ.',
    },
    {
      title: 'Đồng bộ API đa nền tảng',
      description: 'Kết nối thanh toán VietQR, hóa đơn điện tử, Zalo OA/ZNS, vận chuyển và ứng dụng di động.',
    },
    {
      title: 'Mở rộng linh hoạt lâu dài',
      description: 'Kiến trúc mô-đun sạch giúp dễ dàng nâng cấp phân hệ mới khi quy mô nhân sự và dữ liệu tăng trưởng.',
    },
  ],
  deliverables: [
    'Khảo sát nghiệp vụ & tài liệu đặc tả chức năng (SRS) chi tiết',
    'Thiết kế giao diện Dashboard quản trị trực quan trên Web & Mobile',
    'Lập trình hệ thống Backend API, cơ sở dữ liệu tối ưu hiệu năng',
    'Kiểm thử tải, phân quyền người dùng và bảo mật dữ liệu',
    'Đào tạo đội ngũ vận hành & bàn giao tài liệu hướng dẫn đầy đủ',
    'Cam kết bảo trì SLA dài hạn cùng đội ngũ kỹ sư QNSOFT',
  ],
}
</script>

<template>
  <ServiceDetailPage :defaults="defaults" />
</template>
