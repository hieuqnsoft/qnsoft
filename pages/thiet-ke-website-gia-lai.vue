<script setup lang="ts">
import { ref, computed } from "vue";
import { useWpApi } from "~/composables/useWpApi";
import { useYoastSeo } from "~/composables/useYoastSeo";
import { useConfigStore } from "~/stores/config";

const api = useWpApi();
const store = useConfigStore();

const { data: page } = await useAsyncData("page-thiet-ke-website-gia-lai", () =>
  api.getSingle("thiet-ke-website-gia-lai", "page"),
);

const scf = computed<Record<string, any>>(() => (page.value?.scf as any) || {});
const hotlineDisplay = computed(
  () => store.config?.contact?.hotline || "0902 599 444",
);
const hotlineDigits = computed(() => hotlineDisplay.value.replace(/\s+/g, ""));

const resolveImg = (val: any, fallback: string) => {
  if (!val) return fallback;
  if (typeof val === "string") return val;
  if (typeof val === "object" && val.url) return val.url;
  return fallback;
};

// SECTION 1: Hero & Demo Showcase
const heroBadge = computed(
  () =>
    scf.value.gl_hero_badge || "TỈNH GIA LAI MỚI · KẾT NỐI QUY NHƠN & PLEIKU",
);
const heroTitleBefore = computed(
  () => scf.value.gl_hero_title_before || "Thiết kế website",
);
const heroTitleHighlight = computed(
  () => scf.value.gl_hero_title_highlight || "Gia Lai",
);
const heroTitleAfter = computed(
  () =>
    scf.value.gl_hero_title_after ||
    "chuẩn SEO, chuyên nghiệp cho doanh nghiệp bứt phá.",
);
const heroSubtitle = computed(
  () =>
    scf.value.gl_hero_subtitle ||
    "Đặt trụ sở chính tại <strong>Quy Nhơn — trung tâm hành chính tỉnh Gia Lai mới</strong> (hợp nhất tỉnh Bình Định và tỉnh Gia Lai), <strong>Công ty TNHH Công nghệ QNSOFT</strong> mang đến dịch vụ thiết kế website trọn gói chuẩn SEO, tối ưu tốc độ và đồng hành trực tiếp cùng doanh nghiệp dọc hành lang kinh tế từ cao nguyên Pleiku xuống duyên hải Quy Nhơn.",
);
const heroCtaPrimary = computed(
  () => scf.value.gl_hero_cta_primary || "Nhận tư vấn & báo giá miễn phí",
);
const heroCtaSecondary = computed(
  () => scf.value.gl_hero_cta_secondary || "Xem bảng giá từ 6 triệu",
);

const heroPillars = computed(() => {
  if (
    Array.isArray(scf.value.gl_hero_pillars) &&
    scf.value.gl_hero_pillars.length > 0
  ) {
    return scf.value.gl_hero_pillars;
  }
  return [
    {
      label: "Trụ sở trung tâm",
      value: "Quy Nhơn, Gia Lai",
      is_highlight: false,
    },
    {
      label: "Năng lực thực tế",
      value: "300+ dự án bàn giao",
      is_highlight: true,
    },
    {
      label: "Cam kết tiến độ",
      value: "7 – 15 ngày hoàn thiện",
      is_highlight: false,
    },
  ];
});

const defaultDemos = [
  {
    name: "Awafood JSC",
    url: "awafood.com · Thiết kế website xuất khẩu nông sản bởi QNSOFT",
    link: "/du-an/awafood-jsc",
    image: "/assets/projects/awafood.png",
    title: "Awafood JSC — Nông sản xuất khẩu chuẩn quốc tế",
    meta: "Chuẩn SEO On-page · Tương thích Mobile · Tốc độ tải nhanh",
  },
  {
    name: "Golden Life Travel",
    url: "goldenlifetravel.vn · Website du lịch kết nối Quy Nhơn – Gia Lai",
    link: "/du-an/golden-life-travel",
    image: "/assets/projects/goldenlife.png",
    title: "Golden Life Travel — Cổng đặt tour du lịch liên tuyến",
    meta: "Quản lý lịch trình tour · Đặt tour nhanh · Tối ưu SEO du lịch",
  },
  {
    name: "Đại Thành Furniture",
    url: "daithanhfurniture.vn · Website nội thất gỗ xuất khẩu bởi QNSOFT",
    link: "/du-an/dai-thanh-furniture",
    image: "/assets/projects/daithanh.png",
    title: "Đại Thành Furniture — Nội thất gỗ xuất khẩu",
    meta: "Danh mục sản phẩm sắc nét · Giao diện tối giản · Báo giá B2B",
  },
];

const heroDemos = computed(() => {
  if (
    Array.isArray(scf.value.gl_hero_demos) &&
    scf.value.gl_hero_demos.length > 0
  ) {
    return scf.value.gl_hero_demos.map((d: any, i: number) => ({
      name: d.name || defaultDemos[i]?.name || "Dự án QNSOFT",
      url: d.url || defaultDemos[i]?.url || "",
      link: d.link || defaultDemos[i]?.link || "/du-an",
      image: resolveImg(
        d.image,
        defaultDemos[i]?.image || "/assets/projects/awafood.png",
      ),
      title: d.title || defaultDemos[i]?.title || "",
      meta: d.meta || defaultDemos[i]?.meta || "",
    }));
  }
  return defaultDemos;
});

const activeDemoIdx = ref(0);
const activeDemo = computed(
  () => heroDemos.value[activeDemoIdx.value] || heroDemos.value[0],
);

// SECTION 2: Bối cảnh tỉnh Gia Lai mới
const oppEyebrow = computed(
  () => scf.value.gl_opp_eyebrow || "Bối cảnh thị trường tỉnh Gia Lai mới",
);
const oppTitle = computed(
  () =>
    scf.value.gl_opp_title ||
    "Vì sao doanh nghiệp tại Gia Lai mới cần sở hữu website chuẩn SEO ngay lúc này?",
);
const oppP1 = computed(
  () =>
    scf.value.gl_opp_p1 ||
    "Việc hợp nhất hai tỉnh <strong>Bình Định và Gia Lai</strong> thành <strong>tỉnh Gia Lai mới</strong> với trung tâm chính trị – hành chính đặt tại <strong>Quy Nhơn</strong> đã mở ra một không gian kinh tế chiến lược kết nối trọn vẹn <em>từ rừng xuống biển</em> dọc theo trục Quốc lộ 19 và cao tốc Quy Nhơn – Pleiku.",
);
const oppP2 = computed(
  () =>
    scf.value.gl_opp_p2 ||
    "Thị trường nội tỉnh mở rộng lên hơn <strong>3,5 triệu dân</strong> trên diện tích hơn <strong>21.576 km²</strong> cùng <strong>135 xã, phường</strong>. Doanh nghiệp sở hữu website chuẩn SEO, cập nhật chuẩn thông tin địa giới mới và tối ưu tìm kiếm song song cả khu vực <strong>Quy Nhơn – Pleiku – An Khê – Hoài Nhơn</strong> sẽ chiếm lợi thế vượt trội trong việc đón đầu khách hàng, đối tác xuất khẩu và nhà đầu tư.",
);
const oppStats = computed(() => {
  if (
    Array.isArray(scf.value.gl_opp_stats) &&
    scf.value.gl_opp_stats.length > 0
  )
    return scf.value.gl_opp_stats;
  return [
    {
      label: "Diện tích tỉnh Gia Lai mới",
      value: "21.576",
      suffix: "+ km²",
      desc: "Hành lang kinh tế Đông – Tây kết nối cao nguyên & duyên hải.",
      is_dark: false,
    },
    {
      label: "Quy mô thị trường dân số",
      value: "3,5",
      suffix: "+ triệu",
      desc: "Mở rộng tệp khách hàng tiêu dùng và giao thương B2B nội tỉnh.",
      is_dark: false,
    },
    {
      label: "Đơn vị hành chính phủ sóng",
      value: "135",
      suffix: " xã, phường",
      desc: "110 xã và 25 phường với trung tâm hành chính đặt tại Quy Nhơn.",
      is_dark: false,
    },
    {
      label: "Kinh nghiệm QNSOFT",
      value: "300",
      suffix: "+ dự án",
      desc: "Am hiểu sâu sắc đặc thù kinh doanh cả vùng biển lẫn Tây Nguyên.",
      is_dark: true,
    },
  ];
});

// SECTION 3: Giải pháp 2 vùng
const highlandBadge = computed(
  () =>
    scf.value.gl_highland_badge ||
    "Vùng Cao Nguyên · Pleiku – An Khê – Ayun Pa – Chư Sê",
);
const highlandTitle = computed(
  () =>
    scf.value.gl_highland_title ||
    "Website chuyên biệt cho Nông sản xuất khẩu, OCOP & Du lịch Tây Nguyên",
);
const highlandDesc = computed(
  () =>
    scf.value.gl_highland_desc ||
    "Đưa nông sản chủ lực của đại ngàn Gia Lai tiếp cận trực tiếp nhà thu mua trong nước và thị trường quốc tế thông qua giao diện chuyên nghiệp, đa ngôn ngữ và chuẩn truy xuất thông tin.",
);
const highlandItems = computed(() => {
  if (
    Array.isArray(scf.value.gl_highland_items) &&
    scf.value.gl_highland_items.length > 0
  )
    return scf.value.gl_highland_items;
  return [
    {
      title: "Cà phê, Hồ tiêu, Sầu riêng & Cao su",
      desc: "Trình bày quy cách đóng gói, chứng nhận chất lượng, vùng trồng và form báo giá xuất khẩu B2B.",
    },
    {
      title: "Du lịch sinh thái & Homestay",
      desc: "Tích hợp lịch đặt phòng, giới thiệu tour Biển Hồ – Chư Đăng Ya và tối ưu tìm kiếm trên di động.",
    },
    {
      title: "Vật tư nông nghiệp & Năng lượng",
      desc: "Cấu trúc danh mục sản phẩm khoa học, hồ sơ dự án điện gió – điện mặt trời và đại lý phân phối.",
    },
    {
      title: "Cửa hàng, F&B & Dịch vụ địa phương",
      desc: "Tối ưu Local SEO Pleiku – An Khê – Ayun Pa, kết nối Zalo, Google Maps và đặt hàng 1 chạm.",
    },
  ];
});

const coastalBadge = computed(
  () =>
    scf.value.gl_coastal_badge ||
    "Trung tâm Duyên Hải · Quy Nhơn – An Nhơn – Hoài Nhơn – Tuy Phước",
);
const coastalTitle = computed(
  () =>
    scf.value.gl_coastal_title ||
    "Website cho Du lịch biển, Gỗ xuất khẩu, Logistics & Bất động sản",
);
const coastalDesc = computed(
  () =>
    scf.value.gl_coastal_desc ||
    "Phát huy vị thế trung tâm hành chính và cửa ngõ cảng biển quốc tế Quy Nhơn của tỉnh Gia Lai mới với nền tảng website sang trọng, tốc độ cao và khả năng mở rộng Web App quản trị.",
);
const coastalItems = computed(() => {
  if (
    Array.isArray(scf.value.gl_coastal_items) &&
    scf.value.gl_coastal_items.length > 0
  )
    return scf.value.gl_coastal_items;
  return [
    {
      title: "Du lịch biển, Khách sạn & Lữ hành",
      desc: "Thiết kế hệ thống đặt tour Quy Nhơn – Pleiku liên tuyến, hiển thị lịch trình trực quan và đặt phòng nhanh.",
    },
    {
      title: "Chế biến gỗ & Nội thất xuất khẩu",
      desc: "Website song ngữ Anh – Việt trưng bày bộ sưu tập, năng lực nhà máy và yêu cầu catalogue đối tác.",
    },
    {
      title: "Cảng biển, Logistics & Xây dựng",
      desc: "Hồ sơ năng lực trực tuyến chuẩn chỉnh, giới thiệu dự án hạ tầng và tích hợp tra cứu vận đơn.",
    },
    {
      title: "Bất động sản, Giáo dục & Cơ quan",
      desc: "Cổng thông tin phân quyền nhiều cấp, dự án bất động sản trực quan và tối ưu biểu mẫu nhận tư vấn.",
    },
  ];
});

// SECTION 4: 6 Tiêu chuẩn bàn giao
const stdEyebrow = computed(
  () => scf.value.gl_std_eyebrow || "Tiêu chuẩn bàn giao QNSOFT",
);
const stdTitle = computed(
  () =>
    scf.value.gl_std_title ||
    "6 yếu tố giúp website doanh nghiệp Gia Lai lên top Google & ra đơn bền vững.",
);
const stdItems = computed(() => {
  if (
    Array.isArray(scf.value.gl_std_items) &&
    scf.value.gl_std_items.length > 0
  )
    return scf.value.gl_std_items;
  return [
    {
      code: "01",
      title: "Chuẩn SEO Local Gia Lai mới",
      desc: "Tối ưu cấu trúc heading, URL sạch, Sitemap XML và Schema JSON-LD theo địa giới hành chính tỉnh Gia Lai mới giúp khách hàng tại Quy Nhơn, Pleiku và toàn quốc tìm thấy bạn nhanh nhất.",
      is_dark: false,
    },
    {
      code: "02",
      title: "Tốc độ tải nhanh & Mobile-First",
      desc: "Tối ưu chỉ số Core Web Vitals (LCP, INP, CLS), nén hình ảnh thông minh giúp website mở mượt trên mạng 4G từ trung tâm đô thị tới các khu vực cao nguyên.",
      is_dark: false,
    },
    {
      code: "03",
      title: "Thiết kế độc quyền theo thương hiệu",
      desc: "Bố cục, màu sắc và trải nghiệm người dùng được thiết kế riêng cho từng doanh nghiệp, tạo sự khác biệt rõ ràng và nâng cao uy tín khi chào thầu hoặc làm việc với đối tác.",
      is_dark: false,
    },
    {
      code: "04",
      title: "Quản trị tiếng Việt đơn giản",
      desc: "Hệ quản trị trực quan cho phép nhân sự tự đăng bài viết SEO, thêm sản phẩm, thay đổi banner hay cập nhật bảng giá chỉ trong vài thao tác mà không cần biết lập trình.",
      is_dark: false,
    },
    {
      code: "05",
      title: "Tích hợp chuyển đổi & Đa ngôn ngữ",
      desc: "Tích hợp sẵn nút gọi Hotline, Chat Zalo, Google Maps, form báo giá, GA4, Search Console và mở rộng dễ dàng sang song ngữ Anh – Việt hoặc Web App bán hàng, CRM.",
      is_dark: false,
    },
    {
      code: "06",
      title: "Hỗ trợ trực tiếp tại địa phương 24/7",
      desc: "Đội ngũ kỹ thuật làm việc ngay tại 182 Hai Bà Trưng, Quy Nhơn, tỉnh Gia Lai. Bảo hành kỹ thuật, sao lưu dữ liệu định kỳ và xuất đầy đủ hợp đồng kinh tế, hóa đơn VAT.",
      is_dark: true,
    },
  ];
});

// SECTION 5: Dự án tiêu biểu khu vực
const projEyebrow = computed(
  () => scf.value.gl_proj_eyebrow || "Dự án thực tế đã triển khai",
);
const projTitle = computed(
  () =>
    scf.value.gl_proj_title ||
    "Những website tiêu biểu QNSOFT bàn giao cho doanh nghiệp khu vực.",
);
const defaultProjItems = [
  {
    slug: "awafood-jsc",
    category: "Nông sản & Xuất khẩu",
    title: "Awafood JSC",
    desc: "Website doanh nghiệp xuất khẩu chuẩn quốc tế, tối ưu trưng bày danh mục nông sản.",
    image: "/assets/projects/awafood.png",
  },
  {
    slug: "golden-life-travel",
    category: "Du lịch & Lữ hành",
    title: "Golden Life Travel",
    desc: "Cổng đặt tour du lịch Quy Nhơn – miền Trung & Tây Nguyên tối ưu chuyển đổi di động.",
    image: "/assets/projects/goldenlife.png",
  },
  {
    slug: "dai-thanh-furniture",
    category: "Nội thất & Gỗ xuất khẩu",
    title: "Đại Thành Furniture",
    desc: "Website giới thiệu năng lực nhà máy và bộ sưu tập nội thất gỗ xuất khẩu.",
    image: "/assets/projects/daithanh.png",
  },
  {
    slug: "ga-phu-quy",
    category: "Chuỗi F&B",
    title: "Gà Phú Quý",
    desc: "Website hệ thống ẩm thực tối ưu thực đơn và trải nghiệm đặt món nhanh trên điện thoại.",
    image: "/assets/projects/ga-phu-quy.png",
  },
  {
    slug: "csi-garden",
    category: "Bất động sản & Cảnh quan",
    title: "Website CSI Garden",
    desc: "Không gian trưng bày dự án trực quan với bộ lọc chuyên mục và đăng ký tham quan.",
    image: "/assets/projects/csigarden.png",
  },
  {
    slug: "thpt-so-1-tuy-phuoc",
    category: "Giáo dục & Tổ chức",
    title: "Trường THPT số 1 Tuy Phước",
    desc: "Cổng thông tin điện tử phân quyền đăng bài, tra cứu thông báo và tài liệu học tập.",
    image: "/assets/projects/tuyphuoc1.png",
  },
];
const projItems = computed(() => {
  if (
    Array.isArray(scf.value.gl_proj_items) &&
    scf.value.gl_proj_items.length > 0
  ) {
    return scf.value.gl_proj_items.map((p: any, i: number) => ({
      slug: p.slug || defaultProjItems[i]?.slug || "",
      category: p.category || defaultProjItems[i]?.category || "",
      title: p.title || defaultProjItems[i]?.title || "",
      desc: p.desc || defaultProjItems[i]?.desc || "",
      image: resolveImg(
        p.image,
        defaultProjItems[i]?.image || "/assets/projects/awafood.png",
      ),
    }));
  }
  return defaultProjItems;
});

// SECTION 6: Báo giá & Quy trình 5 bước
const priceEyebrow = computed(
  () => scf.value.gl_price_eyebrow || "Báo giá thiết kế website Gia Lai",
);
const priceTitle = computed(
  () =>
    scf.value.gl_price_title ||
    "Chi phí trọn gói minh bạch, không phát sinh ẩn.",
);
const pricePlans = computed(() => {
  const raw =
    Array.isArray(scf.value.gl_price_plans) &&
    scf.value.gl_price_plans.length > 0
      ? scf.value.gl_price_plans
      : [
          {
            audience: "Công ty nhỏ & Startup",
            badge: "",
            name: "Gói Website Cơ Bản",
            price: "6 triệu",
            unit: "/ trọn gói",
            features:
              "Giao diện chuẩn thương hiệu, tương thích Mobile & PC\nCấu trúc chuẩn SEO on-page & bảo mật HTTPS/SSL\nQuản trị tiếng Việt dễ cập nhật bài viết, sản phẩm\nTích hợp nút gọi nhanh, Zalo, bản đồ địa chỉ Gia Lai",
            cta_text: "Chọn Gói Cơ Bản",
            cta_service: "thiet-ke-website",
            is_dark: false,
          },
          {
            audience: "Doanh nghiệp vừa & Thương hiệu",
            badge: "Phổ biến",
            name: "Web Chuyên Nghiệp",
            price: "9 triệu",
            unit: "/ trọn gói",
            features:
              "Thiết kế giao diện riêng theo hành trình khách hàng\nTối ưu chuyên sâu SEO Local Gia Lai, Schema & tốc độ\nGiỏ hàng / đặt tour / biểu mẫu báo giá tự động\nCài đặt GA4, Search Console, Pixel Ads & hỗ trợ 24/7",
            cta_text: "Đăng ký Gói Chuyên Nghiệp",
            cta_service: "thiet-ke-website",
            is_dark: true,
          },
          {
            audience: "Xuất khẩu & Hệ thống riêng",
            badge: "",
            name: "Website & Web App Yêu Cầu",
            price: "Liên hệ",
            unit: "/ theo phân hệ",
            features:
              "Thiết kế UI/UX độc quyền, đa ngôn ngữ Anh – Việt – Nhật\nLập trình phân hệ CRM, quản lý đơn hàng, kho nông sản\nTích hợp API thanh toán, vận chuyển & hóa đơn điện tử\nHạ tầng máy chủ riêng, cam kết bảo trì SLA dài hạn",
            cta_text: "Nhận báo giá theo yêu cầu",
            cta_service: "lap-trinh-web-app",
            is_dark: false,
          },
        ];
  return raw.map((plan: any) => ({
    ...plan,
    featureLines: String(plan.features || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
  }));
});

const processSteps = computed(() => {
  if (
    Array.isArray(scf.value.gl_process_steps) &&
    scf.value.gl_process_steps.length > 0
  ) {
    return scf.value.gl_process_steps;
  }
  return [
    {
      step: "BƯỚC 01",
      title: "Khảo sát nhu cầu",
      desc: "Tư vấn trực tiếp tại Quy Nhơn hoặc trực tuyến toàn tỉnh Gia Lai, chốt báo giá rõ ràng.",
    },
    {
      step: "BƯỚC 02",
      title: "Duyệt giao diện UX/UI",
      desc: "Lên cấu trúc trang multipage và bản mẫu giao diện bám sát bộ nhận diện doanh nghiệp.",
    },
    {
      step: "BƯỚC 03",
      title: "Lập trình & SEO",
      desc: "Hoàn thiện mã nguồn tốc độ cao, chuẩn SEO Local Gia Lai và tương thích mọi màn hình.",
    },
    {
      step: "BƯỚC 04",
      title: "Kiểm thử & Bàn giao",
      desc: "Cấu hình tên miền chính chủ, SSL, hướng dẫn nhân sự tự quản trị nội dung 1-1.",
    },
    {
      step: "BƯỚC 05",
      title: "Bảo hành 24/7",
      desc: "Sao lưu định kỳ, hỗ trợ kỹ thuật nhanh và đồng hành quảng cáo Google, Content SEO.",
    },
  ];
});

// SECTION 7: Phạm vi phục vụ & FAQ
const covEyebrow = computed(
  () => scf.value.gl_cov_eyebrow || "Phạm vi phục vụ toàn tỉnh Gia Lai mới",
);
const covTitle = computed(
  () =>
    scf.value.gl_cov_title ||
    "QNSOFT đồng hành cùng doanh nghiệp tại 135 xã, phường từ biển Quy Nhơn đến cao nguyên Pleiku",
);
const covAreas = computed(() => {
  if (
    Array.isArray(scf.value.gl_cov_areas) &&
    scf.value.gl_cov_areas.length > 0
  )
    return scf.value.gl_cov_areas;
  return [
    { name: "Trung tâm Quy Nhơn (Trụ sở QNSOFT)", is_primary: true },
    { name: "Khu vực Pleiku", is_primary: false },
    { name: "An Khê", is_primary: false },
    { name: "Ayun Pa", is_primary: false },
    { name: "An Nhơn", is_primary: false },
    { name: "Hoài Nhơn", is_primary: false },
    { name: "Tuy Phước", is_primary: false },
    { name: "Tây Sơn", is_primary: false },
    { name: "Phù Cát · Phù Mỹ", is_primary: false },
    { name: "Chư Sê · Chư Prông", is_primary: false },
    { name: "Đak Đoa · Ia Grai · Đức Cơ", is_primary: false },
    { name: "Mang Yang · Kbang · Krông Pa", is_primary: false },
  ];
});

const faqEyebrow = computed(
  () => scf.value.gl_faq_eyebrow || "Giải đáp dịch vụ thiết kế website Gia Lai",
);
const faqTitle = computed(() => scf.value.gl_faq_title || "Câu hỏi thường gặp");
const allFaqs = computed(() => {
  if (
    Array.isArray(scf.value.gl_faq_items) &&
    scf.value.gl_faq_items.length > 0
  )
    return scf.value.gl_faq_items;
  return [
    {
      question:
        "QNSOFT có hỗ trợ thiết kế website cho doanh nghiệp ở cả Quy Nhơn và Pleiku không?",
      answer:
        "Có. Văn phòng Công ty TNHH Công nghệ QNSOFT đặt tại <strong>182 Hai Bà Trưng, Quy Nhơn</strong> — trung tâm hành chính của tỉnh Gia Lai mới sau sáp nhập Bình Định và Gia Lai. Chúng tôi tư vấn trực tiếp tại Quy Nhơn và triển khai nhanh chóng cho toàn bộ doanh nghiệp tại Pleiku, An Khê, Ayun Pa, Chư Sê, Hoài Nhơn, An Nhơn và tất cả 135 xã, phường.",
    },
    {
      question: "Chi phí thiết kế website tại Gia Lai trọn gói là bao nhiêu?",
      answer:
        "Các gói thiết kế website tiêu chuẩn của QNSOFT bắt đầu từ <strong>6 triệu đồng</strong> (Gói Cơ Bản) và <strong>9 triệu đồng</strong> (Web Chuyên Nghiệp). Với các dự án xuất khẩu đa ngôn ngữ, đặt tour hoặc Web App quản trị riêng, QNSOFT khảo sát nhu cầu và báo giá minh bạch theo từng hạng mục.",
    },
    {
      question:
        "Website có tối ưu SEO theo tên tỉnh Gia Lai mới sau khi sáp nhập không?",
      answer:
        "Có. QNSOFT cấu hình đồng bộ bộ từ khóa địa phương, thẻ meta, dữ liệu có cấu trúc Schema JSON-LD và liên kết Google Maps giúp doanh nghiệp vừa xuất hiện tốt khi khách tìm theo tên <strong>tỉnh Gia Lai mới</strong>, vừa giữ vững lưu lượng tìm kiếm theo các khu vực quen thuộc như Quy Nhơn, Pleiku, An Khê hay Hoài Nhơn.",
    },
    {
      question:
        "Doanh nghiệp nông sản hoặc gỗ tại Gia Lai cần web song ngữ xuất khẩu thì sao?",
      answer:
        "QNSOFT có kinh nghiệm thực tế thiết kế website song ngữ Việt – Anh (như Awafood JSC, Đại Thành Furniture) với tốc độ tải quốc tế nhanh, cấu trúc danh mục sản phẩm rõ ràng và biểu mẫu gửi yêu cầu báo giá B2B chuyên nghiệp.",
    },
    {
      question: "Thời gian hoàn thiện một dự án website mất bao lâu?",
      answer:
        "Website doanh nghiệp tiêu chuẩn thường hoàn thành trong <strong>7 đến 15 ngày làm việc</strong> kể từ khi thống nhất giao diện và nội dung. QNSOFT luôn bàn giao đúng tiến độ kèm hướng dẫn quản trị 1-1.",
    },
    {
      question:
        "QNSOFT có ký hợp đồng công ty và xuất hóa đơn VAT hợp lệ không?",
      answer:
        "Có. Công ty TNHH Công nghệ QNSOFT (MST: <strong>4101597485</strong>, tài khoản Vietcombank công ty: <strong>1021479750</strong>) cung cấp đầy đủ hợp đồng kinh tế, biên bản nghiệm thu và hóa đơn VAT điện tử hợp lệ.",
    },
  ];
});

const leftFaqs = computed(() =>
  allFaqs.value.slice(0, Math.ceil(allFaqs.value.length / 2)),
);
const rightFaqs = computed(() =>
  allFaqs.value.slice(Math.ceil(allFaqs.value.length / 2)),
);

// Dynamic SEO & Schema
const seoTitle = computed(() => {
  const raw = toPlainText(page.value?.title);
  if (!raw)
    return "Thiết Kế Website Gia Lai Chuẩn SEO (Quy Nhơn – Pleiku) | QNSOFT";
  return raw.includes("QNSOFT") ? raw : `${raw} | QNSOFT`;
});
const seoDesc = computed(
  () =>
    toPlainText(page.value?.excerpt) ||
    "Dịch vụ thiết kế website Gia Lai chuẩn SEO, tốc độ cao từ QNSOFT (trụ sở Quy Nhơn). 300+ dự án bàn giao, trọn gói từ 6 triệu, bảo hành 24/7.",
);

useYoastSeo(
  () => page.value?.yoast_head_json,
  () => ({
    title: seoTitle.value,
    description: seoDesc.value,
    image: "/assets/projects/awafood.png",
    type: "website",
  }),
);

useBreadcrumbSchema([
  { name: "Trang chủ", path: "/" },
  { name: "Dịch vụ", path: "/dich-vu" },
  { name: "Thiết kế website Gia Lai", path: "/thiet-ke-website-gia-lai" },
]);

useServiceSchema({
  name: "Dịch vụ Thiết kế Website Gia Lai chuẩn SEO",
  description: seoDesc.value,
  serviceType:
    "Thiết kế Website doanh nghiệp, nông sản xuất khẩu, du lịch & Web App tại tỉnh Gia Lai mới (Quy Nhơn – Pleiku)",
  areaServed: ["Gia Lai", "Quy Nhơn", "Pleiku"],
  lowPrice: "6000000",
  highPrice: "9000000",
});

useFaqSchema(() => allFaqs.value);
</script>

<template>
  <div>
    <!-- ====================================================================
         SECTION 1: FULL-WIDTH HIGHLAND-TO-SEA HERO (EDGE-TO-EDGE FULL BG)
         ==================================================================== -->
    <section
      class="gl-full-hero w-full pt-10 pb-16 text-white sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div class="gl-topo-grid" aria-hidden="true" />
      <div class="gl-ribbon-1" aria-hidden="true" />
      <div class="gl-ribbon-2" aria-hidden="true" />

      <div
        class="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16"
      >
        <nav aria-label="Breadcrumb" class="mb-7">
          <ol class="flex flex-wrap items-center gap-2 text-xs text-white/70">
            <li>
              <NuxtLink to="/" class="hover:text-brand transition-colors"
                >Trang chủ</NuxtLink
              >
            </li>
            <li aria-hidden="true" class="text-white/40">/</li>
            <li>
              <NuxtLink to="/dich-vu" class="hover:text-brand transition-colors"
                >Dịch vụ</NuxtLink
              >
            </li>
            <li aria-hidden="true" class="text-white/40">/</li>
            <li aria-current="page" class="font-semibold text-white">
              Thiết kế website Gia Lai
            </li>
          </ol>
        </nav>

        <div
          class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 xl:gap-16"
        >
          <!-- Left Editorial SEO Column -->
          <div class="lg:col-span-6">
            <div
              class="inline-flex items-center gap-2.5 rounded-full border border-brand/35 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md"
            >
              <span class="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
              <span
                class="tracking-wide uppercase"
                v-html="toInlineHtml(heroBadge)"
              />
            </div>

            <h1
              class="mt-5 text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[1.09] tracking-[-0.03em] text-white"
            >
              <span v-html="toInlineHtml(heroTitleBefore)" />
              <span
                class="text-brand"
                v-html="' ' + toInlineHtml(heroTitleHighlight) + ' '"
              />
              <span v-html="toInlineHtml(heroTitleAfter)" />
            </h1>

            <div
              class="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
              v-html="toInlineHtml(heroSubtitle)"
            />

            <div class="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-bold text-ink transition-colors hover:bg-white cursor-pointer"
                @click="
                  store.openLeadModal('Thiết kế Website Gia Lai chuẩn SEO')
                "
              >
                <span v-html="toInlineHtml(heroCtaPrimary)" />
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <NuxtLink
                to="/bang-gia"
                class="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-ink"
              >
                <span v-html="toInlineHtml(heroCtaSecondary)" />
              </NuxtLink>
              <a
                :href="`tel:${hotlineDigits}`"
                class="inline-flex min-h-12 items-center justify-center gap-2 px-3 tabular-nums text-sm font-bold text-brand hover:underline"
              >
                Hotline 24/7: {{ hotlineDisplay }}
              </a>
            </div>

            <!-- Key Regional Trust Pillars -->
            <dl
              class="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-7"
            >
              <div v-for="(pillar, idx) in heroPillars" :key="idx">
                <dt class="text-xs text-white/65">{{ pillar.label }}</dt>
                <dd
                  class="mt-1 tabular-nums text-sm font-bold sm:text-base"
                  :class="pillar.is_highlight ? 'text-brand' : 'text-white'"
                >
                  {{ pillar.value }}
                </dd>
              </div>
            </dl>
          </div>

          <!-- Right Wide Frosted Showcase Frame -->
          <div class="lg:col-span-6">
            <div
              class="rounded-[2rem] border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md shadow-2xl sm:p-5"
            >
              <div
                class="mb-3.5 flex flex-wrap items-center justify-between gap-2 px-1"
              >
                <div class="flex items-center gap-1.5" aria-hidden="true">
                  <span class="h-2.5 w-2.5 rounded-full bg-white/35" />
                  <span class="h-2.5 w-2.5 rounded-full bg-white/35" />
                  <span class="h-2.5 w-2.5 rounded-full bg-white/35" />
                </div>
                <div
                  class="flex flex-wrap items-center gap-1.5"
                  role="group"
                  aria-label="Xem nhanh dự án thực tế tại Gia Lai"
                >
                  <button
                    v-for="(demo, idx) in heroDemos"
                    :key="idx"
                    type="button"
                    :aria-pressed="activeDemoIdx === idx"
                    :class="
                      activeDemoIdx === idx
                        ? 'gl-demo-btn rounded-full bg-brand px-3.5 py-1 text-xs font-bold text-ink transition-colors cursor-pointer'
                        : 'gl-demo-btn rounded-full bg-white/12 px-3.5 py-1 text-xs font-semibold text-white/85 transition-colors hover:bg-white/20 cursor-pointer'
                    "
                    @click="activeDemoIdx = idx"
                  >
                    {{ demo.name }}
                  </button>
                </div>
              </div>

              <div
                class="overflow-hidden rounded-2xl border border-white/15 bg-canvas"
              >
                <div
                  class="flex items-center justify-between gap-2 border-b border-border bg-surface/70 px-4 py-2 text-xs text-ink-muted"
                >
                  <span class="truncate">{{ activeDemo.url }}</span>
                  <NuxtLink
                    :to="activeDemo.link"
                    class="shrink-0 font-semibold text-brand-deep hover:underline"
                  >
                    Chi tiết &nearr;
                  </NuxtLink>
                </div>
                <div class="aspect-[16/10] w-full overflow-hidden bg-surface">
                  <NuxtImg
                    :src="activeDemo.image"
                    :alt="toPlainText(activeDemo.title)"
                    width="1024"
                    height="1024"
                    sizes="sm:100vw md:640px lg:720px"
                    format="webp"
                    quality="75"
                    preload
                    fetchpriority="high"
                    class="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              <div
                class="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-white"
              >
                <div>
                  <p
                    class="text-sm font-bold text-white"
                    v-html="toInlineHtml(activeDemo.title)"
                  />
                  <p
                    class="text-xs text-white/70"
                    v-html="toInlineHtml(activeDemo.meta)"
                  />
                </div>
                <NuxtLink
                  to="/du-an"
                  class="text-xs font-bold text-brand hover:underline whitespace-nowrap"
                >
                  Xem tất cả dự án &rarr;
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 2: FULL-WIDTH CONTEXT BAND — TỈNH GIA LAI MỚI SAU SÁP NHẬP
         ==================================================================== -->
    <section
      class="gl-full-light-band w-full border-b border-border py-16 sm:py-22"
      aria-labelledby="gl-opportunity-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div class="lg:col-span-6">
            <p
              class="text-xs font-bold uppercase tracking-[0.14em] text-brand-deep"
              v-html="toInlineHtml(oppEyebrow)"
            />
            <h2
              id="gl-opportunity-heading"
              class="mt-3 text-[clamp(1.8rem,3vw,2.75rem)] font-bold leading-tight tracking-[-0.025em] text-ink"
              v-html="toInlineHtml(oppTitle)"
            />
            <div
              class="mt-4 text-base leading-relaxed text-ink-muted"
              v-html="toInlineHtml(oppP1)"
            />
            <div
              class="mt-3.5 text-base leading-relaxed text-ink-muted"
              v-html="toInlineHtml(oppP2)"
            />
          </div>

          <dl class="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-6">
            <div
              v-for="(stat, idx) in oppStats"
              :key="idx"
              :class="
                stat.is_dark
                  ? 'qn-bento-card-dark rounded-2xl border border-white/10 p-6 text-white'
                  : 'qn-glass-card rounded-2xl border border-white/95 p-6'
              "
            >
              <dt
                class="text-xs font-semibold uppercase tracking-wider"
                :class="stat.is_dark ? 'text-brand' : 'text-ink-muted'"
              >
                {{ stat.label }}
              </dt>
              <dd
                class="mt-2 tabular-nums text-3xl font-extrabold tracking-tight sm:text-4xl"
                :class="stat.is_dark ? 'text-white' : 'text-ink'"
              >
                {{ stat.value
                }}<span
                  :class="stat.is_dark ? 'text-brand' : 'text-brand-deep'"
                  >{{ stat.suffix }}</span
                >
              </dd>
              <p
                class="mt-2 text-xs"
                :class="stat.is_dark ? 'text-white/75' : 'text-ink-muted'"
                v-html="toInlineHtml(stat.desc)"
              />
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 3: FULL-BLEED 50/50 SPLIT — CAO NGUYÊN PLEIKU & DUYÊN HẢI QUY NHƠN
         ==================================================================== -->
    <section class="w-full" aria-labelledby="gl-sectors-heading">
      <h2 id="gl-sectors-heading" class="sr-only">
        Giải pháp thiết kế website theo thế mạnh từng vùng của tỉnh Gia Lai mới
      </h2>
      <div class="grid grid-cols-1 lg:grid-cols-2">
        <!-- Left Half Full-Bleed: Highland -->
        <div
          class="gl-split-highland px-6 py-16 text-white sm:px-10 lg:px-14 xl:px-20 lg:py-22"
        >
          <div class="ml-auto max-w-2xl">
            <span
              class="inline-flex rounded-full border border-brand/40 bg-brand/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand"
              v-html="toInlineHtml(highlandBadge)"
            />
            <h3
              class="mt-4 text-2xl font-bold leading-snug text-white sm:text-3xl"
              v-html="toInlineHtml(highlandTitle)"
            />
            <div
              class="mt-3 text-sm leading-relaxed text-white/78 sm:text-base"
              v-html="toInlineHtml(highlandDesc)"
            />
            <ul class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <li
                v-for="(item, idx) in highlandItems"
                :key="idx"
                class="rounded-xl border border-white/12 bg-white/[0.06] p-4"
              >
                <p
                  class="text-sm font-bold text-white"
                  v-html="toInlineHtml(item.title)"
                />
                <p
                  class="mt-1 text-xs leading-relaxed text-white/70"
                  v-html="toInlineHtml(item.desc)"
                />
              </li>
            </ul>
          </div>
        </div>

        <!-- Right Half Full-Bleed: Coastal -->
        <div
          class="gl-split-coastal border-t border-border px-6 py-16 text-ink sm:px-10 lg:border-t-0 lg:px-14 xl:px-20 lg:py-22"
        >
          <div class="mr-auto max-w-2xl">
            <span
              class="inline-flex rounded-full border border-brand-deep/25 bg-brand-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-deep"
              v-html="toInlineHtml(coastalBadge)"
            />
            <h3
              class="mt-4 text-2xl font-bold leading-snug text-ink sm:text-3xl"
              v-html="toInlineHtml(coastalTitle)"
            />
            <div
              class="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base"
              v-html="toInlineHtml(coastalDesc)"
            />
            <ul class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <li
                v-for="(item, idx) in coastalItems"
                :key="idx"
                class="qn-glass-card rounded-xl border border-border p-4"
              >
                <p
                  class="text-sm font-bold text-ink"
                  v-html="toInlineHtml(item.title)"
                />
                <p
                  class="mt-1 text-xs leading-relaxed text-ink-muted"
                  v-html="toInlineHtml(item.desc)"
                />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 4: FULL-WIDTH 6 SEO & TECHNICAL STANDARDS BAND
         ==================================================================== -->
    <section
      class="qn-bento-section w-full border-y border-border py-16 sm:py-22"
      aria-labelledby="gl-standards-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          class="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div class="max-w-3xl">
            <p
              class="text-xs font-bold uppercase tracking-[0.14em] text-brand-deep"
              v-html="toInlineHtml(stdEyebrow)"
            />
            <h2
              id="gl-standards-heading"
              class="mt-2.5 text-[clamp(1.8rem,3vw,2.65rem)] font-bold leading-tight tracking-[-0.025em] text-ink"
              v-html="toInlineHtml(stdTitle)"
            />
          </div>
          <NuxtLink
            to="/ho-so-nang-luc"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline"
          >
            Xem Hồ sơ năng lực QNSOFT &rarr;
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(item, idx) in stdItems"
            :key="idx"
            :class="
              item.is_dark
                ? 'qn-bento-card-dark rounded-[1.5rem] border border-white/10 p-7 text-white'
                : 'qn-bento-card-light rounded-[1.5rem] border border-border p-7'
            "
          >
            <span
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl tabular-nums text-sm font-extrabold"
              :class="
                item.is_dark
                  ? 'bg-brand/20 text-brand'
                  : 'bg-brand-soft text-brand-deep'
              "
            >
              {{ item.code }}
            </span>
            <h3
              class="mt-4 text-lg font-bold"
              :class="item.is_dark ? 'text-white' : 'text-ink'"
              v-html="toInlineHtml(item.title)"
            />
            <p
              class="mt-2 text-sm leading-relaxed"
              :class="item.is_dark ? 'text-white/75' : 'text-ink-muted'"
              v-html="toInlineHtml(item.desc)"
            />
          </article>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 5: FULL-WIDTH DARK PORTFOLIO GALLERY (REAL QNSOFT WORK)
         ==================================================================== -->
    <section
      class="gl-full-dark-gallery w-full py-16 text-white sm:py-22"
      aria-labelledby="gl-projects-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          class="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div class="max-w-2xl">
            <p
              class="text-xs font-bold uppercase tracking-[0.14em] text-brand"
              v-html="toInlineHtml(projEyebrow)"
            />
            <h2
              id="gl-projects-heading"
              class="mt-2.5 text-[clamp(1.8rem,3vw,2.65rem)] font-bold leading-tight tracking-[-0.025em] text-white"
              v-html="toInlineHtml(projTitle)"
            />
          </div>
          <NuxtLink
            to="/du-an"
            class="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
          >
            Xem kho 300+ dự án &rarr;
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(item, idx) in projItems"
            :key="idx"
            class="group overflow-hidden rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-sm transition-all hover:border-brand/50"
          >
            <NuxtLink :to="`/du-an/${item.slug}`" class="block">
              <div class="aspect-[4/3] overflow-hidden bg-white/5">
                <NuxtImg
                  :src="item.image"
                  :alt="toPlainText(item.title)"
                  width="900"
                  height="900"
                  sizes="sm:100vw md:50vw lg:400px"
                  format="webp"
                  quality="75"
                  loading="lazy"
                  decoding="async"
                  class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div class="p-5">
                <span
                  class="text-[11px] font-semibold uppercase tracking-wider text-brand"
                  v-html="toInlineHtml(item.category)"
                />
                <h3
                  class="mt-1.5 text-lg font-bold text-white group-hover:text-brand"
                  v-html="toInlineHtml(item.title)"
                />
                <p
                  class="mt-1.5 text-sm text-white/70"
                  v-html="toInlineHtml(item.desc)"
                />
              </div>
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 6: FULL-WIDTH PRICING & 5-STEP PROCESS BAND
         ==================================================================== -->
    <section
      class="gl-full-pricing-band w-full border-b border-border py-16 sm:py-22"
      aria-labelledby="gl-pricing-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          class="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div class="max-w-2xl">
            <p
              class="text-xs font-bold uppercase tracking-[0.14em] text-brand-deep"
              v-html="toInlineHtml(priceEyebrow)"
            />
            <h2
              id="gl-pricing-heading"
              class="mt-2.5 text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight tracking-[-0.025em] text-ink"
              v-html="toInlineHtml(priceTitle)"
            />
          </div>
          <div class="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <NuxtLink to="/bang-gia" class="text-brand-deep hover:underline"
              >So sánh chi tiết tính năng &rarr;</NuxtLink
            >
            <NuxtLink
              to="/thanh-toan"
              class="text-ink-muted hover:text-brand-deep hover:underline"
              >Thông tin chuyển khoản Vietcombank</NuxtLink
            >
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article
            v-for="(plan, idx) in pricePlans"
            :key="idx"
            :class="
              plan.is_dark
                ? 'qn-bento-card-dark flex flex-col justify-between rounded-[1.5rem] border border-brand/40 p-7 text-white'
                : 'qn-glass-card flex flex-col justify-between rounded-[1.5rem] border border-border p-7'
            "
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <p
                  class="text-xs font-semibold uppercase tracking-wider"
                  :class="
                    plan.is_dark
                      ? 'text-brand'
                      : idx === 2
                        ? 'text-brand-deep'
                        : 'text-ink-muted'
                  "
                  v-html="toInlineHtml(plan.audience)"
                />
                <span
                  v-if="plan.badge"
                  class="rounded-full bg-brand/20 px-2.5 py-0.5 text-[11px] font-bold text-brand"
                >
                  {{ plan.badge }}
                </span>
              </div>
              <h3
                class="mt-2 text-xl font-bold"
                :class="plan.is_dark ? 'text-white' : 'text-ink'"
                v-html="toInlineHtml(plan.name)"
              />
              <p class="mt-4 flex items-baseline gap-1.5">
                <span
                  class="tabular-nums text-4xl font-extrabold"
                  :class="plan.is_dark ? 'text-white' : 'text-ink'"
                >
                  {{ plan.price }}
                </span>
                <span
                  class="text-sm"
                  :class="plan.is_dark ? 'text-white/70' : 'text-ink-muted'"
                >
                  {{ plan.unit }}
                </span>
              </p>
              <ul
                class="mt-5 space-y-2.5 border-t pt-5 text-sm"
                :class="
                  plan.is_dark
                    ? 'border-white/15 text-white/85'
                    : 'border-border text-ink-muted'
                "
              >
                <li v-for="(line, lIdx) in plan.featureLines" :key="lIdx">
                  &bull; <span v-html="toInlineHtml(line)" />
                </li>
              </ul>
            </div>
            <button
              type="button"
              :class="
                plan.is_dark
                  ? 'mt-7 flex min-h-12 w-full items-center justify-center rounded-full bg-brand px-6 text-sm font-bold text-ink transition-colors hover:bg-white cursor-pointer'
                  : idx === 2
                    ? 'mt-7 flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-deep cursor-pointer'
                    : 'mt-7 flex min-h-12 w-full items-center justify-center rounded-full border border-ink bg-canvas px-6 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white cursor-pointer'
              "
              @click="store.openLeadModal(plan.name)"
            >
              {{ plan.cta_text }}
            </button>
          </article>
        </div>

        <!-- 5-Step Wide Delivery Strip -->
        <ol
          class="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5"
        >
          <li
            v-for="(step, idx) in processSteps"
            :key="idx"
            class="rounded-2xl border border-border bg-canvas p-5"
          >
            <span class="tabular-nums text-xs font-extrabold text-brand-deep">{{
              step.step
            }}</span>
            <h3
              class="mt-1.5 text-base font-bold text-ink"
              v-html="toInlineHtml(step.title)"
            />
            <p
              class="mt-1 text-xs leading-relaxed text-ink-muted"
              v-html="toInlineHtml(step.desc)"
            />
          </li>
        </ol>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 7: FULL-WIDTH SERVICE COVERAGE & SEO FAQ ACCORDION
         ==================================================================== -->
    <section
      class="w-full bg-canvas py-16 sm:py-22"
      aria-labelledby="gl-faq-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <!-- Regional Coverage Strip -->
        <div
          class="mb-14 rounded-[1.75rem] border border-border bg-surface/80 p-6 sm:p-8"
        >
          <p
            class="text-xs font-bold uppercase tracking-[0.14em] text-brand-deep"
            v-html="toInlineHtml(covEyebrow)"
          />
          <h2
            class="mt-2 text-xl font-bold text-ink sm:text-2xl"
            v-html="toInlineHtml(covTitle)"
          />
          <ul class="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-ink">
            <li
              v-for="(area, idx) in covAreas"
              :key="idx"
              :class="
                area.is_primary
                  ? 'rounded-full border border-brand-deep/30 bg-brand-soft px-3.5 py-1.5 text-brand-deep'
                  : 'rounded-full border border-border bg-canvas px-3.5 py-1.5'
              "
            >
              {{ area.name }}
            </li>
          </ul>
        </div>

        <!-- 2-Column Native <details> FAQPage Accordion -->
        <div
          class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p
              class="text-xs font-bold uppercase tracking-[0.14em] text-brand-deep"
              v-html="toInlineHtml(faqEyebrow)"
            />
            <h2
              id="gl-faq-heading"
              class="mt-2 text-[clamp(1.65rem,2.5vw,2.25rem)] font-bold text-ink"
              v-html="toInlineHtml(faqTitle)"
            />
          </div>
          <NuxtLink
            to="/lien-he"
            class="text-sm font-semibold text-brand-deep hover:underline"
          >
            Gửi câu hỏi cho chuyên viên QNSOFT &rarr;
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:items-start">
          <div class="grid gap-3.5">
            <details
              v-for="(item, idx) in leftFaqs"
              :key="idx"
              class="faq-item"
              name="gialai-faq"
              :open="idx === 0"
            >
              <summary>
                <span v-html="toInlineHtml(item.question)" />
                <span class="faq-plus" aria-hidden="true">+</span>
              </summary>
              <div class="faq-answer" v-html="toInlineHtml(item.answer)" />
            </details>
          </div>

          <div class="grid gap-3.5">
            <details
              v-for="(item, idx) in rightFaqs"
              :key="idx"
              class="faq-item"
              name="gialai-faq"
            >
              <summary>
                <span v-html="toInlineHtml(item.question)" />
                <span class="faq-plus" aria-hidden="true">+</span>
              </summary>
              <div class="faq-answer" v-html="toInlineHtml(item.answer)" />
            </details>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
