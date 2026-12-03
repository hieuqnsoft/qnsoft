import type {
  SiteConfig,
  MenuItem,
  ServiceItem,
  ProjectItem,
  PostItem,
} from "~/types/api";

export const DEFAULT_CONFIG: SiteConfig = {
  branding: {
    site_name: "QNSOFT",
    slogan: "Giải pháp số toàn diện",
    logo: null,
    logo_dark: null,
    favicon: null,
  },
  contact: {
    company_name: "Công ty TNHH Công nghệ QNSOFT",
    hotline: "0902 599 444",
    hotline_technical: "0902 599 444",
    email: "info@thietkewebquynhon.com",
    address: "182 Hai Bà Trưng, TP. Quy Nhơn, Tỉnh Bình Định",
    working_hours: "Thứ 2 - Thứ 7: 8:00 - 17:30",
  },
  header: {
    cta_text: "Yêu cầu tư vấn",
    cta_link: "/lien-he",
  },
  footer: {
    about:
      "Công ty TNHH Công nghệ QNSOFT chuyên cung cấp giải pháp thiết kế website chuẩn SEO, lập trình Web App và Digital Marketing toàn diện cho doanh nghiệp.",
    copyright: "© 2026 Công ty TNHH Công nghệ QNSOFT. Bảo lưu mọi quyền.",
    socials: {
      facebook: "https://facebook.com/qnsoft",
      zalo: "https://zalo.me/0902599444",
      youtube: "https://youtube.com/@qnsoft",
      twitter: "https://twitter.com/qnsoft",
      linkedin: "https://linkedin.com/company/qnsoft",
    },
  },
  zalo_app: {
    oa_id: "343546789012345",
    app_id: "1234567890987654321",
    banners: [
      {
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        title: "Thiết kế Website Chuẩn SEO & Zalo Mini App",
        link: "/thiet-ke-website",
      },
      {
        image:
          "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80",
        title: "Zalo Mini App - Tiếp cận 76M+ Khách Hàng",
        link: "/zalo-mini-app",
      },
    ],
  },
  hero: {
    badge: "Giải Pháp Thiết Kế Web Chuẩn SEO & Zalo Mini App Toàn Diện",
    title:
      "Kiến Tạo Giải Pháp Số Đột Phá Cho Doanh Nghiệp Với Website Tốc Độ Cao & Hệ Sinh Thái Zalo",
    subtitle:
      "QNSOFT đồng hành cùng doanh nghiệp chuyển đổi số toàn diện với website tốc độ cao, chuẩn SEO và Zalo Mini App – Tiếp cận 76M+ khách hàng tiềm năng trên hệ sinh thái Zalo.",
    stats: [
      { icon: "zap", title: "Tốc độ tối đa", desc: "Load < 1s" },
      { icon: "search", title: "Chuẩn SEO", desc: "PageSpeed 90+" },
      { icon: "refresh-cw", title: "Zalo Sync", desc: "1 chạm đồng bộ" },
    ],
  },
  why_us: [
    {
      icon: "zap",
      title: "Tốc độ vượt trội",
      desc: "Kiến trúc hiện đại giúp website tải trang siêu tốc dưới 1s, mang lại trải nghiệm mượt mà.",
    },
    {
      icon: "users",
      title: "Tiếp cận 76M+ khách hàng Zalo",
      desc: "Đăng ký Zalo Mini App 1 chạm, mở rộng tệp khách hàng tiềm năng khổng lồ.",
    },
    {
      icon: "bar-chart-2",
      title: "Tối ưu SEO & Chuyển đổi",
      desc: "Chuẩn SEO kỹ thuật, PageSpeed 90+ giúp tăng thứ hạng và tỉ lệ chuyển đổi.",
    },
    {
      icon: "headset",
      title: "Bảo hành & Hỗ trợ 24/7",
      desc: "Cam kết đồng hành dài hạn, hỗ trợ mọi vấn đề kỹ thuật nhanh chóng sau bàn giao.",
    },
  ],
};

export const DEFAULT_MENU: MenuItem[] = [
  { id: 1, title: "Trang chủ", url: "/", slug: "trang-chu" },
  { id: 2, title: "Giới thiệu", url: "/gioi-thieu", slug: "gioi-thieu" },
  {
    id: 3,
    title: "Dịch vụ",
    url: "/dich-vu",
    slug: "dich-vu",
    children: [
      {
        id: 31,
        title: "Thiết kế Website",
        url: "/thiet-ke-website",
        slug: "thiet-ke-website",
        icon: "monitor",
      },
      {
        id: 32,
        title: "Lập trình Web App",
        url: "/lap-trinh-web-app",
        slug: "lap-trinh-web-app",
        icon: "layout-dashboard",
      },
      {
        id: 33,
        title: "Quảng cáo Online",
        url: "/quang-cao-online",
        slug: "quang-cao-online",
        icon: "trending-up",
      },
      {
        id: 34,
        title: "Content Marketing & SEO",
        url: "/content-marketing",
        slug: "content-marketing",
        icon: "file-text",
      },
      {
        id: 35,
        title: "Chăm sóc & Bảo trì Web",
        url: "/cham-soc-website",
        slug: "cham-soc-website",
        icon: "headset",
      },
      {
        id: 36,
        title: "Hosting & Tên miền",
        url: "/hosting-ten-mien",
        slug: "hosting-ten-mien",
        icon: "globe",
      },
    ],
  },
  { id: 4, title: "Dự án", url: "/du-an", slug: "du-an" },
  { id: 5, title: "Bảng giá", url: "/bang-gia", slug: "bang-gia" },
  { id: 6, title: "Tin tức", url: "/tin-tuc", slug: "tin-tuc" },
  { id: 7, title: "Liên hệ", url: "/lien-he", slug: "lien-he" },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 1,
    slug: "thiet-ke-website",
    title: "Thiết kế Website Chuẩn SEO & Tốc Độ Cao",
    excerpt:
      "Website tốc độ cao, chuẩn SEO, tối ưu trải nghiệm người dùng và chuyển đổi.",
    featured_image: {
      id: 101,
      full: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80",
      medium:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&q=80",
    },
    scf: {
      icon_name: "monitor",
      badge_text: "Chuẩn SEO Pro",
      starting_price: "Từ 8.000.000 đ",
    },
  },
  {
    id: 2,
    slug: "zalo-mini-app",
    title: "Phát triển Zalo Mini App",
    excerpt:
      "Tiếp cận 76M+ người dùng Zalo với Mini App đồng bộ dữ liệu một chạm.",
    featured_image: {
      id: 102,
      full: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1000&q=80",
      medium:
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=300&q=80",
    },
    scf: {
      icon_name: "smartphone",
      badge_text: "Xu hướng 2025",
      starting_price: "Từ 5.000.000 đ",
    },
  },
  {
    id: 3,
    slug: "thiet-ke-web-app",
    title: "Thiết kế Web App theo yêu cầu",
    excerpt: "Xây dựng hệ thống Web App bền vững, bảo mật và dễ dàng mở rộng.",
    featured_image: {
      id: 103,
      full: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80",
      medium:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&q=80",
    },
    scf: {
      icon_name: "layout-dashboard",
      badge_text: "Bảo mật cao",
      starting_price: "Từ 15.000.000 đ",
    },
  },
  {
    id: 4,
    slug: "e-commerce",
    title: "E-commerce & Bán hàng Online",
    excerpt:
      "Giải pháp bán hàng toàn diện, tích hợp thanh toán và quản lý đơn hàng.",
    featured_image: {
      id: 104,
      full: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1000&q=80",
      medium:
        "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=300&q=80",
    },
    scf: {
      icon_name: "shopping-cart",
      badge_text: "Đa kênh",
      starting_price: "Từ 12.000.000 đ",
    },
  },
  {
    id: 5,
    slug: "marketing-seo",
    title: "Digital Marketing & SEO",
    excerpt:
      "Tăng trưởng traffic, tối ưu SEO, quảng cáo hiệu quả và tăng tỉ lệ chuyển đổi.",
    featured_image: {
      id: 105,
      full: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1000&q=80",
      medium:
        "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=300&q=80",
    },
    scf: {
      icon_name: "trending-up",
      badge_text: "Cam kết KPI",
      starting_price: "Từ 6.000.000 đ",
    },
  },
  {
    id: 6,
    slug: "bao-tri-ho-tro",
    title: "Bảo trì & Hỗ trợ 24/7",
    excerpt: "Dịch vụ bảo trì, cập nhật và hỗ trợ kỹ thuật nhanh chóng 24/7.",
    featured_image: {
      id: 106,
      full: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000&q=80",
      medium:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&q=80",
    },
    scf: {
      icon_name: "headset",
      badge_text: "Hỗ trợ 24/7",
      starting_price: "Từ 1.500.000 đ/tháng",
    },
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 1,
    slug: "edusmart",
    title: "Hệ thống quản lý giáo dục EduSmart",
    excerpt:
      "Giải pháp chuyển đổi số cho nhà trường với giao diện quản trị toàn diện.",
    featured_image: {
      id: 101,
      full: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
      alt: "EduSmart",
    },
    scf: {
      category_type: "webapp",
      client_name: "Trường Liên cấp ABC",
      tech_stack: "Web App, Laravel, MySQL",
      project_url: "#",
    },
  },
  {
    id: 2,
    slug: "spa-queen-zalo",
    title: "Zalo Mini App – Đặt lịch dịch vụ Spa Queen",
    excerpt:
      "Ứng dụng đặt lịch làm đẹp tự động qua Zalo với thông báo nhắc hẹn tức thì.",
    featured_image: {
      id: 102,
      full: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80",
      alt: "Spa Queen Zalo",
    },
    scf: {
      category_type: "zalo",
      client_name: "Spa Queen",
      tech_stack: "Zalo Mini App, API, Vue 3",
      project_url: "#",
    },
  },
  {
    id: 3,
    slug: "luxstore-ecommerce",
    title: "Website bán hàng thời trang LuxStore",
    excerpt:
      "Website thời trang cao cấp với hiệu năng tải trang tức thì và giỏ hàng thông minh.",
    featured_image: {
      id: 103,
      full: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80",
      alt: "LuxStore",
    },
    scf: {
      category_type: "ecom",
      client_name: "LuxStore",
      tech_stack: "E-Commerce, Stripe, Tailwind CSS",
      project_url: "#",
    },
  },
  {
    id: 4,
    slug: "green-house-realestate",
    title: "Website bất động sản Green House",
    excerpt:
      "Cổng thông tin dự án bất động sản chuẩn SEO Google với bản đồ tương tác.",
    featured_image: {
      id: 104,
      full: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
      alt: "Green House",
    },
    scf: {
      category_type: "website",
      client_name: "Green House",
      tech_stack: "WordPress, ACF, SEO",
      project_url: "#",
    },
  },
  {
    id: 5,
    slug: "hrm-pro-system",
    title: "Hệ thống quản lý nhân sự HRM Pro",
    excerpt:
      "Hệ thống số hóa quy trình chấm công, tính lương và đánh giá hiệu suất nhân sự.",
    featured_image: {
      id: 105,
      full: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
      alt: "HRM Pro",
    },
    scf: {
      category_type: "webapp",
      client_name: "Tech Solutions",
      tech_stack: "Web App, NestJS, PostgreSQL",
      project_url: "#",
    },
  },
  {
    id: 6,
    slug: "qnsoft-shop-zalo",
    title: "Mini App bán hàng QNSOFT Shop",
    excerpt:
      "Giải pháp bán hàng trực tiếp trên Zalo với cổng thanh toán ZaloPay tích hợp sẵn.",
    featured_image: {
      id: 106,
      full: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
      alt: "QNSOFT Shop",
    },
    scf: {
      category_type: "zalo",
      client_name: "QNSOFT",
      tech_stack: "Zalo Mini App, Vue 3, Pinia",
      project_url: "#",
    },
  },
];

export const DEFAULT_POSTS: PostItem[] = [
  {
    id: 1,
    slug: "xu-huong-thiet-ke-website-chuan-seo-toc-do-cao",
    date: "20/05/2024",
    title: "Xu hướng thiết kế website chuẩn SEO & tốc độ cao cho doanh nghiệp hiện đại",
    excerpt:
      "Khám phá các tiêu chuẩn quan trọng giúp website đạt điểm PageSpeed 95+, giữ chân khách hàng và vượt trội đối thủ trên Google.",
    featured_image: {
      id: 201,
      full: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
      alt: "Website chuẩn SEO tốc độ cao",
    },
    categories_detail: [{ id: 1, name: "Thiết kế Web", slug: "thiet-ke-web" }],
    author_info: { id: 1, name: "QNSOFT Team", avatar: "" },
  },
  {
    id: 2,
    slug: "zalo-mini-app-xu-huong-tiep-can-khach-hang-2024",
    date: "18/05/2024",
    title: "Zalo Mini App – Xu hướng tiếp cận khách hàng mới của 2024",
    excerpt:
      "Tìm hiểu cách Zalo Mini App giúp doanh nghiệp tăng tiếp cận và chuyển đổi khách hàng đột phá.",
    featured_image: {
      id: 202,
      full: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80",
      alt: "Zalo Mini App xu hướng 2024",
    },
    categories_detail: [
      { id: 2, name: "Zalo Mini App", slug: "zalo-mini-app" },
    ],
    author_info: { id: 1, name: "QNSOFT Team", avatar: "" },
  },
  {
    id: 3,
    slug: "checklist-seo-on-page-2024-toi-uu-website-chuan-google",
    date: "15/05/2024",
    title: "Checklist SEO On-page 2024: Tối ưu website chuẩn Google",
    excerpt:
      "Hướng dẫn checklist SEO On-page đầy đủ giúp website của bạn tăng hạng tìm kiếm Google toàn diện.",
    featured_image: {
      id: 203,
      full: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&q=80",
      alt: "Checklist SEO On-page 2024",
    },
    categories_detail: [{ id: 3, name: "SEO", slug: "seo" }],
    author_info: { id: 1, name: "QNSOFT Team", avatar: "" },
  },
  {
    id: 4,
    slug: "giai-phap-website-the-he-moi-cho-doanh-nghiep",
    date: "10/05/2024",
    title:
      "Giải pháp Website thế hệ mới: Tốc độ siêu tốc, bảo mật cao và tối ưu chuyển đổi",
    excerpt:
      "Tối ưu hóa trải nghiệm khách hàng với tốc độ tải trang dưới 1 giây, bảo mật tuyệt đối và quản trị dữ liệu dễ dàng.",
    featured_image: {
      id: 204,
      full: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&q=80",
      alt: "Website thế hệ mới cho doanh nghiệp",
    },
    categories_detail: [{ id: 4, name: "Công nghệ", slug: "cong-nghe" }],
    author_info: { id: 1, name: "QNSOFT Team", avatar: "" },
  },
  {
    id: 5,
    slug: "toi-uu-ty-le-chuyen-doi-cro-website-ecommerce",
    date: "05/05/2024",
    title:
      "Bí quyết tối ưu tỷ lệ chuyển đổi (CRO) cho Website E-commerce đột phá doanh số",
    excerpt:
      "Khám phá các nguyên tắc thiết kế UX và luồng thanh toán 1 bước giúp tăng gấp đôi doanh thu bán hàng.",
    featured_image: {
      id: 205,
      full: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=300&q=80",
      alt: "Tối ưu CRO E-commerce",
    },
    categories_detail: [{ id: 5, name: "E-commerce", slug: "e-commerce" }],
    author_info: { id: 1, name: "QNSOFT Team", avatar: "" },
  },
  {
    id: 6,
    slug: "xay-dung-web-app-chuan-microservices-kinh-nghiem-thuc-chien",
    date: "01/05/2024",
    title:
      "Kinh nghiệm thực chiến thiết kế Web App chuẩn Microservices chịu tải cao",
    excerpt:
      "Bài toán quản trị dữ liệu, phân quyền đa tầng và tối ưu hạ tầng Cloud cho doanh nghiệp tăng trưởng nhanh.",
    featured_image: {
      id: 206,
      full: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
      medium:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&q=80",
      alt: "Web App Microservices",
    },
    categories_detail: [{ id: 6, name: "Web App", slug: "web-app" }],
    author_info: { id: 1, name: "QNSOFT Team", avatar: "" },
  },
];
