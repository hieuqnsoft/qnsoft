<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useWpApi } from "~/composables/useWpApi";
import { useYoastSeo } from "~/composables/useYoastSeo";
import { useQnsoftInteractions } from "~/composables/useQnsoftInteractions";

const api = useWpApi();
const pageRoot = ref<HTMLElement | null>(null);
useQnsoftInteractions(pageRoot);

const { data: wpPage } = await useAsyncData(
  "page-thiet-ke-website-quy-nhon",
  () => api.getSingle("thiet-ke-website-quy-nhon", "page"),
);

const cleanups: Array<() => void> = [];

onMounted(() => {
  const root = pageRoot.value;
  if (!root) return;

  // 1. Accessible Scroll-Snap Portfolio Carousel (Prev/Next + Markers + Scroll sync)
  const carousel = root.querySelector<HTMLElement>(".qn-carousel");
  if (carousel) {
    const track = carousel.querySelector<HTMLElement>(".qn-carousel-track");
    const markersNav = carousel.querySelector<HTMLElement>(
      ".qn-carousel-markers",
    );
    const prevBtn = carousel.querySelector<HTMLButtonElement>(
      '[data-direction="previous"]',
    );
    const nextBtn = carousel.querySelector<HTMLButtonElement>(
      '[data-direction="next"]',
    );
    if (track) {
      const slides = Array.from(track.children) as HTMLElement[];
      let activeIdx = 0;

      const markers: HTMLButtonElement[] = [];
      if (markersNav) {
        markersNav.innerHTML = "";
        slides.forEach((slide, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "qn-carousel-marker";
          btn.setAttribute(
            "aria-label",
            slide.dataset.markerName || `Xem dự án ${idx + 1}`,
          );
          if (idx === 0) btn.setAttribute("aria-current", "true");
          const onMarkerClick = () => scrollToSlide(idx);
          btn.addEventListener("click", onMarkerClick);
          cleanups.push(() => btn.removeEventListener("click", onMarkerClick));
          markersNav.appendChild(btn);
          markers.push(btn);
        });
      }

      const updateActiveMarker = (idx: number) => {
        activeIdx = idx;
        markers.forEach((m, i) => {
          if (i === idx) m.setAttribute("aria-current", "true");
          else m.removeAttribute("aria-current");
        });
      };

      const scrollToSlide = (idx: number) => {
        const target = (idx + slides.length) % slides.length;
        const slide = slides[target];
        if (!slide) return;
        track.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
        updateActiveMarker(target);
      };

      const onPrev = () => scrollToSlide(activeIdx - 1);
      const onNext = () => scrollToSlide(activeIdx + 1);
      prevBtn?.addEventListener("click", onPrev);
      nextBtn?.addEventListener("click", onNext);
      cleanups.push(() => {
        prevBtn?.removeEventListener("click", onPrev);
        nextBtn?.removeEventListener("click", onNext);
      });

      const onScroll = () => {
        const center = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        slides.forEach((s, i) => {
          const sCenter = s.offsetLeft + s.offsetWidth / 2;
          const d = Math.abs(sCenter - center);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        if (best !== activeIdx) updateActiveMarker(best);
      };
      track.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => track.removeEventListener("scroll", onScroll));
    }
  }

  // 2. FAQ Expand / Collapse All Toggle Button
  const toggleBtn = root.querySelector<HTMLButtonElement>(
    'button[command="--toggle-all"]',
  );
  if (toggleBtn) {
    const targetId = toggleBtn.getAttribute("commandfor") || "qn-faq-list";
    const listEl = document.getElementById(targetId);
    const onToggleAll = () => {
      if (!listEl) return;
      const details = Array.from(
        listEl.querySelectorAll<HTMLDetailsElement>("details"),
      );
      const shouldExpand = toggleBtn.getAttribute("aria-expanded") !== "true";
      details.forEach((d) => {
        d.open = shouldExpand;
      });
      toggleBtn.setAttribute("aria-expanded", String(shouldExpand));
    };
    toggleBtn.addEventListener("click", onToggleAll);
    cleanups.push(() => toggleBtn.removeEventListener("click", onToggleAll));
  }
});

onBeforeUnmount(() => {
  cleanups.forEach((fn) => fn());
});

useYoastSeo(
  () => wpPage.value?.yoast_head_json,
  () => ({
    title: "Thiết Kế Website Quy Nhơn Chuẩn SEO Trọn Gói | QNSOFT",
    description:
      "Dịch vụ thiết kế website Quy Nhơn chuẩn SEO Local tại QNSOFT (182 Hai Bà Trưng). Tư vấn trực tiếp, 300+ dự án, trọn gói từ 6 triệu, bảo hành 24/7.",
    image: "/assets/projects/goldenlife.png",
    type: "website",
  }),
);

useBreadcrumbSchema([
  { name: "Trang chủ", path: "/" },
  { name: "Dịch vụ", path: "/dich-vu" },
  { name: "Thiết kế website Quy Nhơn", path: "/thiet-ke-website-quy-nhon" },
]);

useServiceSchema({
  name: "Dịch vụ Thiết kế Website Quy Nhơn chuẩn SEO Local",
  description:
    "Thiết kế Website doanh nghiệp, Website du lịch - bán hàng chuẩn SEO Local & Lập trình Web App tại Quy Nhơn bởi Công ty TNHH Công nghệ QNSOFT.",
  serviceType:
    "Thiết kế Website doanh nghiệp, Website du lịch - bán hàng chuẩn SEO & Lập trình Web App tại Quy Nhơn",
  areaServed: ["Quy Nhơn", "Bình Định", "Gia Lai"],
  lowPrice: "6000000",
  highPrice: "9000000",
});

useFaqSchema([
  {
    question: "Chi phí thiết kế website tại Quy Nhơn trọn gói ở QNSOFT là bao nhiêu?",
    answer:
      "QNSOFT cung cấp 3 mức ngân sách rõ ràng: Gói Cơ Bản 6 triệu đồng (phù hợp hộ kinh doanh, dịch vụ địa phương), Web Chuyên Nghiệp 9 triệu đồng (giao diện thiết kế riêng chuẩn SEO cho doanh nghiệp, du lịch, bán hàng) và Gói Yêu Cầu báo giá theo từng tính năng riêng (đa ngôn ngữ, đặt phòng/tour chuyên sâu, Web App).",
  },
  {
    question: "Tôi có thể gặp trực tiếp đội ngũ QNSOFT tại Quy Nhơn để trao đổi không?",
    answer:
      "Hoàn toàn được. Khách hàng có thể ghé trực tiếp văn phòng Công ty TNHH Công nghệ QNSOFT tại 182 Hai Bà Trưng, Quy Nhơn hoặc hẹn kỹ thuật viên QNSOFT đến tận doanh nghiệp, cửa hàng, khách sạn của bạn tại Quy Nhơn để khảo sát và tư vấn cấu trúc website miễn phí.",
  },
  {
    question: "Website có được tối ưu chuẩn SEO Local để dễ lên top tìm kiếm tại Quy Nhơn không?",
    answer:
      "Có. QNSOFT tối ưu đồng bộ cấu trúc LocalBusiness Schema JSON-LD, thẻ heading H1-H3 chuẩn ngữ nghĩa, URL sạch, Sitemap XML, tốc độ tải trang Core Web Vitals, nhúng bản đồ Google Maps và hỗ trợ liên kết Google Business Profile giúp website dễ xuất hiện khi khách tìm dịch vụ tại Quy Nhơn.",
  },
  {
    question: "Thời gian hoàn thiện một website tại Quy Nhơn mất bao lâu?",
    answer:
      "Website giới thiệu doanh nghiệp hoặc bán hàng tiêu chuẩn hoàn thành trong 7 đến 15 ngày làm việc. Với website du lịch đa ngôn ngữ hoặc Web App lập trình theo quy trình riêng, QNSOFT lập tiến độ từng mốc rõ ràng từ 20 đến 35 ngày.",
  },
  {
    question: "Sau khi bàn giao, khách hàng có toàn quyền sở hữu website và tự quản trị không?",
    answer:
      "Có. QNSOFT bàn giao đầy đủ tài khoản quản trị cao nhất, mã nguồn, tên miền và hướng dẫn sử dụng 1-1 trực tiếp tại Quy Nhơn hoặc qua video call để nhân sự của bạn chủ động đăng bài, cập nhật giá và hình ảnh dễ dàng.",
  },
  {
    question: "QNSOFT có ký hợp đồng kinh tế, bảo hành dài hạn và xuất hóa đơn VAT không?",
    answer:
      "Có. Mọi dự án đều được ký hợp đồng trực tiếp với Công ty TNHH Công nghệ QNSOFT (MST: 4101597485), bảo hành kỹ thuật 24/7 và xuất hóa đơn giá trị gia tăng (VAT) điện tử hợp lệ theo quy định.",
  },
]);
</script>

<template>
  <div ref="pageRoot">
    <!-- ====================================================================
         SECTION 1: BRIGHT COASTAL FULL-WIDTH EDITORIAL HERO
         ==================================================================== -->
    <section
      class="qn-coastal-hero w-full border-b border-border pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div class="qn-coastal-arcs" aria-hidden="true"></div>
      <div class="qn-coastal-pane-a" aria-hidden="true"></div>
      <div class="qn-coastal-pane-b" aria-hidden="true"></div>

      <div
        class="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16"
      >
        <!-- Breadcrumb -->
        <nav
          aria-label="Đường dẫn trang"
          class="mb-7 flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted"
        >
          <NuxtLink to="/" class="hover:text-brand-deep">Trang chủ</NuxtLink>
          <span aria-hidden="true">/</span>
          <NuxtLink to="/dich-vu" class="hover:text-brand-deep"
            >Dịch vụ</NuxtLink
          >
          <span aria-hidden="true">/</span>
          <span class="font-semibold text-brand-deep" aria-current="page"
            >Thiết kế website Quy Nhơn</span
          >
        </nav>

        <!-- Asymmetric Editorial Top Row -->
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-8">
            <div
              class="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-brand-deep/20 bg-white/85 px-4 py-1.5 text-xs font-semibold text-brand-deep shadow-xs backdrop-blur-sm"
            >
              <span
                class="h-2 w-2 rounded-full bg-brand-deep"
                aria-hidden="true"
              ></span>
              <span
                >Công ty thiết kế website tại Quy Nhơn · 182 Hai Bà Trưng</span
              >
            </div>

            <h1
              class="mt-5 text-[clamp(2.25rem,4.3vw,3.85rem)] font-extrabold leading-[1.09] tracking-[-0.032em] text-ink"
            >
              Thiết kế Website Quy Nhơn
              <span class="block text-brand-deep">chuẩn SEO</span>
            </h1>

            <p
              class="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              <strong>Công ty TNHH Công nghệ QNSOFT</strong> đồng hành trực tiếp
              cùng doanh nghiệp, khách sạn, nhà hàng và cửa hàng tại Quy Nhơn
              xây dựng website giao diện thiết kế riêng, tối ưu lên top tìm kiếm
              Google khu vực Quy Nhơn, tải nhanh trên di động và dễ dàng chốt
              đơn qua Zalo, Hotline.
            </p>

            <div class="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                data-open-consult
                data-consult-service="thiet-ke-website"
                class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-deep px-7 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-hover cursor-pointer"
              >
                <span>Nhận tư vấn &amp; báo giá tại Quy Nhơn</span>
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
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <a
                href="https://zalo.me/0902599444"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0068ff] px-6 text-sm font-bold text-white transition-colors hover:bg-[#0054d1]"
              >
                <span>Chat Zalo 0902 599 444</span>
              </a>
              <a
                href="#du-an-quy-nhon"
                class="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-white/85 px-6 text-sm font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep"
              >
                Xem dự án đã triển khai
              </a>
            </div>
          </div>

          <!-- Local Office Direct Trust Card -->
          <div class="lg:col-span-4">
            <div
              class="qn-glass-card rounded-3xl border border-brand-deep/20 p-6"
            >
              <div
                class="flex items-center justify-between gap-3 border-b border-border pb-4"
              >
                <div>
                  <p
                    class="text-xs font-bold uppercase tracking-wider text-brand-deep"
                  >
                    Văn phòng QNSOFT Quy Nhơn
                  </p>
                  <p class="mt-1 text-base font-bold text-ink">
                    182 Hai Bà Trưng, Quy Nhơn
                  </p>
                </div>
                <span
                  class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand-deep"
                  aria-hidden="true"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
              </div>

              <dl class="mt-4 space-y-2.5 text-sm">
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-ink-muted">Pháp nhân công ty</dt>
                  <dd class="font-semibold text-ink tabular-nums">
                    MST: 4101597485
                  </dd>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-ink-muted">Hotline / Zalo 24/7</dt>
                  <dd>
                    <a
                      href="tel:0902599444"
                      class="font-bold text-brand-deep hover:underline tabular-nums"
                      >0902 599 444</a
                    >
                  </dd>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-ink-muted">Giờ tiếp khách</dt>
                  <dd class="font-semibold text-ink tabular-nums">
                    08:00 – 17:30 (T2 – T7)
                  </dd>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-ink-muted">Chứng từ hợp lệ</dt>
                  <dd class="font-semibold text-ink">
                    Hợp đồng &amp; Hóa đơn VAT
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <!-- 4 Full-Width Architectural Coastal Trust Pillars -->
        <div class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div class="qn-glass-card rounded-2xl border border-border p-5">
            <p
              class="text-2xl font-extrabold tracking-tight text-ink tabular-nums"
            >
              300+ dự án
            </p>
            <p class="mt-1 text-sm font-semibold text-brand-deep">
              Kinh nghiệm triển khai thực chiến
            </p>
            <p class="mt-1.5 text-xs leading-relaxed text-ink-muted">
              Đã bàn giao website cho doanh nghiệp sản xuất, du lịch, giáo dục,
              nội thất và tổ chức tại Quy Nhơn.
            </p>
          </div>
          <div class="qn-glass-card rounded-2xl border border-border p-5">
            <p
              class="text-2xl font-extrabold tracking-tight text-ink tabular-nums"
            >
              Từ 6 – 9 triệu
            </p>
            <p class="mt-1 text-sm font-semibold text-brand-deep">
              Chi phí trọn gói, không phí ẩn
            </p>
            <p class="mt-1.5 text-xs leading-relaxed text-ink-muted">
              Báo giá rõ từng hạng mục ngay từ đầu, tối ưu ngân sách từ cửa hàng
              địa phương đến doanh nghiệp lớn.
            </p>
          </div>
          <div class="qn-glass-card rounded-2xl border border-border p-5">
            <p
              class="text-2xl font-extrabold tracking-tight text-ink tabular-nums"
            >
              7 – 15 ngày
            </p>
            <p class="mt-1 text-sm font-semibold text-brand-deep">
              Bàn giao đúng tiến độ cam kết
            </p>
            <p class="mt-1.5 text-xs leading-relaxed text-ink-muted">
              Quy trình gọn gàng, duyệt giao diện trực tiếp tại Quy Nhơn hoặc
              online nhanh chóng theo từng mốc.
            </p>
          </div>
          <div class="qn-glass-card rounded-2xl border border-border p-5">
            <p
              class="text-2xl font-extrabold tracking-tight text-ink tabular-nums"
            >
              Hỗ trợ 24/7
            </p>
            <p class="mt-1 text-sm font-semibold text-brand-deep">
              Bảo hành kỹ thuật tận tâm tại chỗ
            </p>
            <p class="mt-1.5 text-xs leading-relaxed text-ink-muted">
              Không bỏ rơi sau bàn giao: hướng dẫn quản trị 1-1, sao lưu dữ liệu
              và nâng cấp tính năng khi cần.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 2: STICKY EDITORIAL 40/60 — LOCAL QUY NHON ADVANTAGES
         ==================================================================== -->
    <section
      class="qn-mist-band w-full py-16 sm:py-24"
      aria-labelledby="local-advantage-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <!-- Sticky Left Editorial Column -->
          <div class="lg:sticky lg:top-24 lg:col-span-5">
            <p
              class="text-xs font-bold uppercase tracking-[0.16em] text-brand-deep"
            >
              Lợi thế đội ngũ tại Quy Nhơn
            </p>
            <h2
              id="local-advantage-heading"
              class="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-[1.14] tracking-[-0.028em] text-ink"
            >
              Vì sao doanh nghiệp chọn làm website với công ty ngay tại Quy
              Nhơn?
            </h2>
            <p class="mt-4 text-base leading-relaxed text-ink-muted">
              Nhiều chủ doanh nghiệp từng thuê đơn vị ở xa hoặc cá nhân tự do
              nhưng gặp cảnh trao đổi khó khăn, giao diện làm không đúng thực tế
              ngành nghề và không ai xử lý khi website gặp lỗi. Làm việc trực
              tiếp cùng <strong>QNSOFT tại Quy Nhơn</strong> giải quyết triệt để
              những rủi ro đó.
            </p>

            <div
              class="mt-6 rounded-2xl border border-brand-deep/20 bg-white/90 p-5 shadow-xs"
            >
              <p class="text-sm font-bold text-ink">
                Cần khảo sát trực tiếp tại doanh nghiệp của bạn ở Quy Nhơn?
              </p>
              <p class="mt-1 text-xs leading-relaxed text-ink-muted">
                Đội ngũ QNSOFT sẵn sàng gặp trực tiếp tại 182 Hai Bà Trưng hoặc
                đến tận cửa hàng, khách sạn, văn phòng của bạn để tư vấn cấu
                trúc web miễn phí.
              </p>
              <div class="mt-4 flex flex-wrap gap-2.5">
                <a
                  href="tel:0902599444"
                  class="inline-flex min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-xs font-bold text-white hover:bg-brand-deep transition-colors tabular-nums"
                >
                  Gọi hẹn lịch: 0902 599 444
                </a>
                <NuxtLink
                  to="/lien-he"
                  class="inline-flex min-h-10 items-center rounded-full border border-border bg-surface px-4 text-xs font-semibold text-ink hover:border-brand-deep hover:text-brand-deep transition-colors"
                >
                  Xem bản đồ văn phòng &rarr;
                </NuxtLink>
              </div>
            </div>
          </div>

          <!-- Scrolling Right 5 Local Value Cards -->
          <div class="space-y-4 lg:col-span-7">
            <article
              class="reveal-on-scroll rounded-3xl border border-border bg-white/92 p-6 shadow-xs sm:p-7"
            >
              <div class="flex items-start gap-4">
                <span
                  class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-sm font-extrabold text-brand-deep tabular-nums"
                  >01</span
                >
                <div>
                  <h3 class="text-lg font-bold text-ink">
                    Gặp gỡ trực tiếp — Chốt cấu trúc &amp; giao diện sát thực tế
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-ink-muted">
                    Trao đổi trực tiếp tại Quy Nhơn giúp QNSOFT hiểu rõ sản
                    phẩm, bảng giá, điểm mạnh dịch vụ và chân dung khách hàng
                    mục tiêu của bạn, từ đó thiết kế bố cục website đúng trọng
                    tâm bán hàng ngay từ bản dựng đầu tiên.
                  </p>
                </div>
              </div>
            </article>

            <article
              class="reveal-on-scroll rounded-3xl border border-border bg-white/92 p-6 shadow-xs sm:p-7"
            >
              <div class="flex items-start gap-4">
                <span
                  class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-sm font-extrabold text-brand-deep tabular-nums"
                  >02</span
                >
                <div>
                  <h3 class="text-lg font-bold text-ink">
                    Am hiểu hành vi tìm kiếm &amp; tối ưu SEO Local tại Quy Nhơn
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-ink-muted">
                    Tối ưu chuyên sâu bộ từ khóa tìm kiếm địa phương theo từng
                    lĩnh vực tại Quy Nhơn (như đặt phòng, tour biển, hải sản,
                    nội thất, xây dựng, phòng khám...), kết hợp Schema
                    <strong>LocalBusiness</strong> và bản đồ Google Maps giúp
                    khách hàng gần bạn tìm thấy ngay.
                  </p>
                </div>
              </div>
            </article>

            <article
              class="reveal-on-scroll rounded-3xl border border-border bg-white/92 p-6 shadow-xs sm:p-7"
            >
              <div class="flex items-start gap-4">
                <span
                  class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-sm font-extrabold text-brand-deep tabular-nums"
                  >03</span
                >
                <div>
                  <h3 class="text-lg font-bold text-ink">
                    Giao diện thiết kế riêng — Không dùng mẫu rập khuôn nặng nề
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-ink-muted">
                    Mỗi website được xây dựng theo bộ nhận diện logo, màu sắc và
                    phong cách riêng của doanh nghiệp, mã nguồn sạch giúp tốc độ
                    tải trang nhanh trên 4G/5G di động — yếu tố then chốt giữ
                    chân khách du lịch và người tìm kiếm nhanh.
                  </p>
                </div>
              </div>
            </article>

            <article
              class="reveal-on-scroll rounded-3xl border border-border bg-white/92 p-6 shadow-xs sm:p-7"
            >
              <div class="flex items-start gap-4">
                <span
                  class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-sm font-extrabold text-brand-deep tabular-nums"
                  >04</span
                >
                <div>
                  <h3 class="text-lg font-bold text-ink">
                    Hướng dẫn vận hành 1-1 &amp; hỗ trợ kỹ thuật nhanh trong
                    ngày
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-ink-muted">
                    Trang quản trị tiếng Việt trực quan giúp nhân viên tự đăng
                    sản phẩm, tin tức, thay banner trong vài phút. Khi cần cập
                    nhật tính năng, xử lý tên miền hay bảo mật, đội ngũ kỹ thuật
                    tại Quy Nhơn phản hồi trực tiếp 24/7.
                  </p>
                </div>
              </div>
            </article>

            <article
              class="reveal-on-scroll rounded-3xl border border-border bg-white/92 p-6 shadow-xs sm:p-7"
            >
              <div class="flex items-start gap-4">
                <span
                  class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-sm font-extrabold text-brand-deep tabular-nums"
                  >05</span
                >
                <div>
                  <h3 class="text-lg font-bold text-ink">
                    Bàn giao toàn quyền sở hữu — Pháp nhân minh bạch &amp; VAT
                    đầy đủ
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-ink-muted">
                    Bạn toàn quyền kiểm soát tên miền, hosting và mã nguồn
                    website. Mọi dự án ký hợp đồng rõ ràng với
                    <strong
                      >Công ty TNHH Công nghệ QNSOFT (MST: 4101597485)</strong
                    >, đảm bảo quyền lợi lâu dài cho doanh nghiệp.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 3: FULL-WIDTH ACCESSIBLE SCROLL-SNAP PORTFOLIO CAROUSEL
         ==================================================================== -->
    <section
      id="du-an-quy-nhon"
      class="qn-ocean-carousel-band w-full py-16 text-white sm:py-24"
      aria-labelledby="portfolio-carousel-heading"
    >
      <div class="qn-ocean-grid" aria-hidden="true"></div>

      <div
        class="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16"
      >
        <div
          class="qn-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-labelledby="portfolio-carousel-heading"
        >
          <!-- Header + Real HTML Previous / Next Controls (DOM order before track) -->
          <div
            class="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div class="max-w-3xl">
              <p
                class="text-xs font-bold uppercase tracking-[0.16em] text-brand"
              >
                Dự án thực tế QNSOFT đã bàn giao
              </p>
              <h2
                id="portfolio-carousel-heading"
                class="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold tracking-[-0.028em] text-white"
              >
                Trải nghiệm thực tế các website doanh nghiệp &amp; thương hiệu
                tiêu biểu
              </h2>
              <p class="mt-3 text-base text-white/75">
                Trượt ngang hoặc bấm mũi tên để xem chi tiết từng dự án website
                mà QNSOFT đã thiết kế, lập trình và bàn giao cho khách hàng.
              </p>
            </div>

            <div class="flex items-center gap-3 self-start lg:self-end">
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  class="qn-carousel-ctrl"
                  data-direction="previous"
                  aria-label="Xem dự án trước"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    aria-hidden="true"
                  >
                    <path
                      d="M15 18l-6-6 6-6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  class="qn-carousel-ctrl"
                  data-direction="next"
                  aria-label="Xem dự án tiếp theo"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 18l6-6-6-6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <NuxtLink
                to="/du-an"
                class="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Tất cả dự án &rarr;
              </NuxtLink>
            </div>
          </div>

          <!-- Native Scroll-Snap Track -->
          <div
            class="qn-carousel-track"
            tabindex="0"
            role="group"
            aria-label="Danh sách dự án website tiêu biểu"
          >
            <!-- Slide 1: Golden Life Travel -->
            <article
              role="group"
              aria-roledescription="slide"
              aria-label="Dự án 1 trên 6: Golden Life Travel"
              data-marker-name="Xem dự án 1: Golden Life Travel"
              class="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-md sm:p-8 lg:p-10"
            >
              <div
                class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div class="lg:col-span-6">
                  <div
                    class="overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl"
                  >
                    <img
                      src="/assets/projects/goldenlife.png"
                      alt="Website du lịch Quy Nhơn Golden Life Travel do QNSOFT thiết kế"
                      width="900"
                      height="900"
                      class="aspect-[4/3] w-full rounded-xl bg-[#f4f8f7] object-contain p-2"
                      decoding="async"
                    />
                  </div>
                </div>
                <div class="lg:col-span-6">
                  <span
                    class="inline-flex rounded-full bg-brand/20 px-3.5 py-1 text-xs font-bold text-brand"
                    >Du lịch · Đặt tour Quy Nhơn</span
                  >
                  <h3
                    class="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                  >
                    Golden Life Travel
                  </h3>
                  <p class="mt-3 text-base leading-relaxed text-white/80">
                    Website lữ hành và đặt tour du lịch chuyên nghiệp tại Quy
                    Nhơn, cấu trúc danh mục tour rõ ràng theo hành trình, tối ưu
                    hiển thị lịch trình trên điện thoại giúp du khách xem giá và
                    đặt tour nhanh chỉ trong vài chạm.
                  </p>
                  <ul
                    class="mt-5 grid grid-cols-1 gap-2.5 text-sm text-white/85 sm:grid-cols-2"
                  >
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Quản lý lịch trình &amp; giá tour linh hoạt
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Form đặt tour nhanh &amp; kết nối Zalo
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Chuẩn SEO nhóm từ khóa du lịch Quy Nhơn
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Tải nhanh trên mạng 4G di động
                    </li>
                  </ul>
                  <div class="mt-7 flex flex-wrap items-center gap-3">
                    <NuxtLink
                      to="/du-an/golden-life-travel"
                      class="inline-flex min-h-11 items-center rounded-full bg-brand px-6 text-sm font-bold text-ink transition-colors hover:bg-white"
                      >Xem chi tiết dự án &rarr;</NuxtLink
                    >
                    <button
                      type="button"
                      data-open-consult
                      data-consult-service="thiet-ke-website"
                      class="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                    >
                      Tư vấn web tương tự
                    </button>
                  </div>
                </div>
              </div>
            </article>

            <!-- Slide 2: Awafood JSC -->
            <article
              role="group"
              aria-roledescription="slide"
              aria-label="Dự án 2 trên 6: Awafood JSC"
              data-marker-name="Xem dự án 2: Awafood JSC"
              class="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-md sm:p-8 lg:p-10"
            >
              <div
                class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div class="lg:col-span-6">
                  <div
                    class="overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl"
                  >
                    <img
                      src="/assets/projects/awafood.png"
                      alt="Website doanh nghiệp xuất khẩu Awafood JSC do QNSOFT thiết kế"
                      width="1024"
                      height="1024"
                      class="aspect-[4/3] w-full rounded-xl bg-[#f4f8f7] object-contain p-2"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div class="lg:col-span-6">
                  <span
                    class="inline-flex rounded-full bg-brand/20 px-3.5 py-1 text-xs font-bold text-brand"
                    >Doanh nghiệp · Nông – Thủy sản Xuất khẩu</span
                  >
                  <h3
                    class="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                  >
                    Awafood JSC
                  </h3>
                  <p class="mt-3 text-base leading-relaxed text-white/80">
                    Website hồ sơ năng lực và giới thiệu dòng sản phẩm thực phẩm
                    – nông thủy sản đạt chuẩn xuất khẩu, xây dựng hình ảnh
                    thương hiệu đáng tin cậy với đối tác B2B trong nước và quốc
                    tế.
                  </p>
                  <ul
                    class="mt-5 grid grid-cols-1 gap-2.5 text-sm text-white/85 sm:grid-cols-2"
                  >
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Thiết kế nhận diện riêng theo thương hiệu
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Danh mục sản phẩm chuẩn B2B rõ quy cách
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Hỗ trợ mở rộng đa ngôn ngữ xuất khẩu
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Cấu trúc SEO On-page đạt chuẩn Google
                    </li>
                  </ul>
                  <div class="mt-7 flex flex-wrap items-center gap-3">
                    <NuxtLink
                      to="/du-an/awafood-jsc"
                      class="inline-flex min-h-11 items-center rounded-full bg-brand px-6 text-sm font-bold text-ink transition-colors hover:bg-white"
                      >Xem chi tiết dự án &rarr;</NuxtLink
                    >
                    <button
                      type="button"
                      data-open-consult
                      data-consult-service="thiet-ke-website"
                      class="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                    >
                      Tư vấn web tương tự
                    </button>
                  </div>
                </div>
              </div>
            </article>

            <!-- Slide 3: Đại Thành Furniture -->
            <article
              role="group"
              aria-roledescription="slide"
              aria-label="Dự án 3 trên 6: Đại Thành Furniture"
              data-marker-name="Xem dự án 3: Đại Thành Furniture"
              class="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-md sm:p-8 lg:p-10"
            >
              <div
                class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div class="lg:col-span-6">
                  <div
                    class="overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl"
                  >
                    <img
                      src="/assets/projects/daithanh.png"
                      alt="Website nội thất gỗ Đại Thành Furniture do QNSOFT thiết kế"
                      width="900"
                      height="900"
                      class="aspect-[4/3] w-full rounded-xl bg-[#f4f8f7] object-contain p-2"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div class="lg:col-span-6">
                  <span
                    class="inline-flex rounded-full bg-brand/20 px-3.5 py-1 text-xs font-bold text-brand"
                    >Sản xuất Gỗ · Nội thất B2B</span
                  >
                  <h3
                    class="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                  >
                    Công ty gỗ Đại Thành Furniture
                  </h3>
                  <p class="mt-3 text-base leading-relaxed text-white/80">
                    Website trưng bày bộ sưu tập đồ gỗ và năng lực nhà máy sản
                    xuất tại địa bàn Bình Định – Quy Nhơn, tôn vinh hình ảnh sản
                    phẩm tinh tế và tích hợp luồng gửi yêu cầu báo giá nhanh cho
                    đối tác thương mại.
                  </p>
                  <ul
                    class="mt-5 grid grid-cols-1 gap-2.5 text-sm text-white/85 sm:grid-cols-2"
                  >
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Catalogue nội thất sắc nét theo bộ sưu tập
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Trình bày hồ sơ nhà máy &amp; chứng chỉ chất lượng
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Biểu mẫu yêu cầu báo giá B2B tối ưu
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Quản trị cập nhật mẫu mã nhanh chóng
                    </li>
                  </ul>
                  <div class="mt-7 flex flex-wrap items-center gap-3">
                    <NuxtLink
                      to="/du-an/dai-thanh-furniture"
                      class="inline-flex min-h-11 items-center rounded-full bg-brand px-6 text-sm font-bold text-ink transition-colors hover:bg-white"
                      >Xem chi tiết dự án &rarr;</NuxtLink
                    >
                    <button
                      type="button"
                      data-open-consult
                      data-consult-service="thiet-ke-website"
                      class="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                    >
                      Tư vấn web tương tự
                    </button>
                  </div>
                </div>
              </div>
            </article>

            <!-- Slide 4: Gà Phú Quý -->
            <article
              role="group"
              aria-roledescription="slide"
              aria-label="Dự án 4 trên 6: Gà Phú Quý"
              data-marker-name="Xem dự án 4: Gà Phú Quý"
              class="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-md sm:p-8 lg:p-10"
            >
              <div
                class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div class="lg:col-span-6">
                  <div
                    class="overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl"
                  >
                    <img
                      src="/assets/projects/ga-phu-quy.png"
                      alt="Website bán hàng ẩm thực Gà Phú Quý do QNSOFT thiết kế"
                      width="1024"
                      height="1024"
                      class="aspect-[4/3] w-full rounded-xl bg-[#f4f8f7] object-contain p-2"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div class="lg:col-span-6">
                  <span
                    class="inline-flex rounded-full bg-brand/20 px-3.5 py-1 text-xs font-bold text-brand"
                    >Ẩm thực · F&amp;B · Đặt hàng Online</span
                  >
                  <h3
                    class="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                  >
                    Gà Phú Quý
                  </h3>
                  <p class="mt-3 text-base leading-relaxed text-white/80">
                    Website thương hiệu ẩm thực tập trung vào trải nghiệm đặt
                    món nhanh trên điện thoại, thực đơn trực quan hấp dẫn, kết
                    hợp nút gọi hotline và dẫn đường cửa hàng giúp tăng đơn hàng
                    trực tiếp mỗi ngày.
                  </p>
                  <ul
                    class="mt-5 grid grid-cols-1 gap-2.5 text-sm text-white/85 sm:grid-cols-2"
                  >
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Thực đơn điện tử phân nhóm trực quan
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Tối ưu đặt món 1 chạm trên di động
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Chuẩn SEO từ khóa ẩm thực địa phương
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Sẵn sàng chạy quảng cáo Google &amp; Facebook
                    </li>
                  </ul>
                  <div class="mt-7 flex flex-wrap items-center gap-3">
                    <NuxtLink
                      to="/du-an/ga-phu-quy"
                      class="inline-flex min-h-11 items-center rounded-full bg-brand px-6 text-sm font-bold text-ink transition-colors hover:bg-white"
                      >Xem chi tiết dự án &rarr;</NuxtLink
                    >
                    <button
                      type="button"
                      data-open-consult
                      data-consult-service="thiet-ke-website"
                      class="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                    >
                      Tư vấn web tương tự
                    </button>
                  </div>
                </div>
              </div>
            </article>

            <!-- Slide 5: CSI Garden -->
            <article
              role="group"
              aria-roledescription="slide"
              aria-label="Dự án 5 trên 6: CSI Garden"
              data-marker-name="Xem dự án 5: CSI Garden"
              class="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-md sm:p-8 lg:p-10"
            >
              <div
                class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div class="lg:col-span-6">
                  <div
                    class="overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl"
                  >
                    <img
                      src="/assets/projects/csigarden.png"
                      alt="Website thương mại CSI Garden do QNSOFT thiết kế"
                      width="900"
                      height="900"
                      class="aspect-[4/3] w-full rounded-xl bg-[#f4f8f7] object-contain p-2"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div class="lg:col-span-6">
                  <span
                    class="inline-flex rounded-full bg-brand/20 px-3.5 py-1 text-xs font-bold text-brand"
                    >Bán hàng · Cảnh quan &amp; Dịch vụ</span
                  >
                  <h3
                    class="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                  >
                    CSI Garden
                  </h3>
                  <p class="mt-3 text-base leading-relaxed text-white/80">
                    Website giới thiệu sản phẩm và dịch vụ xanh với giao diện
                    hiện đại, phân tách thông tin dịch vụ rõ ràng giúp khách
                    hàng dễ tìm kiếm, tham khảo dự án đã làm và gửi yêu cầu tư
                    vấn ngay trên trang.
                  </p>
                  <ul
                    class="mt-5 grid grid-cols-1 gap-2.5 text-sm text-white/85 sm:grid-cols-2"
                  >
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Trưng bày công trình &amp; sản phẩm trực quan
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Bộ lọc danh mục thông minh dễ tìm kiếm
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Tích hợp Zalo &amp; gọi nhanh cố định
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Tự đăng bài SEO dễ dàng không cần code
                    </li>
                  </ul>
                  <div class="mt-7 flex flex-wrap items-center gap-3">
                    <NuxtLink
                      to="/du-an/csi-garden"
                      class="inline-flex min-h-11 items-center rounded-full bg-brand px-6 text-sm font-bold text-ink transition-colors hover:bg-white"
                      >Xem chi tiết dự án &rarr;</NuxtLink
                    >
                    <button
                      type="button"
                      data-open-consult
                      data-consult-service="thiet-ke-website"
                      class="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                    >
                      Tư vấn web tương tự
                    </button>
                  </div>
                </div>
              </div>
            </article>

            <!-- Slide 6: Trường THPT số 1 Tuy Phước -->
            <article
              role="group"
              aria-roledescription="slide"
              aria-label="Dự án 6 trên 6: Trường THPT số 1 Tuy Phước"
              data-marker-name="Xem dự án 6: Trường THPT số 1 Tuy Phước"
              class="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-md sm:p-8 lg:p-10"
            >
              <div
                class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div class="lg:col-span-6">
                  <div
                    class="overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl"
                  >
                    <img
                      src="/assets/projects/tuyphuoc1.png"
                      alt="Cổng thông tin điện tử Trường THPT số 1 Tuy Phước do QNSOFT thiết kế"
                      width="900"
                      height="900"
                      class="aspect-[4/3] w-full rounded-xl bg-[#f4f8f7] object-contain p-2"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div class="lg:col-span-6">
                  <span
                    class="inline-flex rounded-full bg-brand/20 px-3.5 py-1 text-xs font-bold text-brand"
                    >Giáo dục · Cổng thông tin Điện tử</span
                  >
                  <h3
                    class="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                  >
                    Trường THPT số 1 Tuy Phước
                  </h3>
                  <p class="mt-3 text-base leading-relaxed text-white/80">
                    Cổng thông tin điện tử trường học có phân quyền biên tập
                    theo tổ chuyên môn, kho tài liệu – văn bản công khai, lịch
                    công tác và thông báo tuyển sinh vận hành ổn định, bảo mật
                    cao.
                  </p>
                  <ul
                    class="mt-5 grid grid-cols-1 gap-2.5 text-sm text-white/85 sm:grid-cols-2"
                  >
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Phân quyền đăng bài đa tài khoản rõ ràng
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Tra cứu văn bản, thông báo tuyển sinh nhanh
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Bảo mật hệ thống &amp; sao lưu tự động
                    </li>
                    <li class="flex items-center gap-2">
                      <span
                        class="h-1.5 w-1.5 rounded-full bg-brand"
                        aria-hidden="true"
                      ></span
                      >Bố cục chuẩn mực, dễ đọc trên mọi màn hình
                    </li>
                  </ul>
                  <div class="mt-7 flex flex-wrap items-center gap-3">
                    <NuxtLink
                      to="/du-an/thpt-so-1-tuy-phuoc"
                      class="inline-flex min-h-11 items-center rounded-full bg-brand px-6 text-sm font-bold text-ink transition-colors hover:bg-white"
                      >Xem chi tiết dự án &rarr;</NuxtLink
                    >
                    <button
                      type="button"
                      data-open-consult
                      data-consult-service="thiet-ke-website"
                      class="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                    >
                      Tư vấn web tương tự
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <!-- Visually hidden polite status region for screen readers -->
          <p
            class="visually-hidden"
            role="status"
            aria-live="polite"
            id="qn-carousel-status"
          ></p>

          <!-- Direct Slide Markers -->
          <nav
            class="qn-carousel-markers mt-6"
            aria-label="Chọn dự án hiển thị"
          ></nav>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 4: ASYMMETRIC BENTO GRID — QUY NHON WEBSITE VERTICALS
         ==================================================================== -->
    <section
      class="qn-bento-local-band w-full py-16 sm:py-24"
      aria-labelledby="industries-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          class="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div class="max-w-3xl">
            <p
              class="text-xs font-bold uppercase tracking-[0.16em] text-brand-deep"
            >
              Giải pháp theo ngành hàng trọng điểm tại Quy Nhơn
            </p>
            <h2
              id="industries-heading"
              class="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold tracking-[-0.028em] text-ink"
            >
              Thiết kế website chuyên biệt cho từng mô hình kinh doanh tại Quy
              Nhơn
            </h2>
          </div>
          <p class="max-w-md text-sm leading-relaxed text-ink-muted">
            Mỗi lĩnh vực có cách khách hàng tìm kiếm và ra quyết định khác nhau.
            QNSOFT thiết kế cấu trúc tính năng đúng trọng tâm từng ngành.
          </p>
        </div>

        <!-- Asymmetric 12-Col Bento Grid -->
        <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <!-- Featured Card 1 (Span 7): Tourism / Hotel / Tour -->
          <article
            class="reveal-on-scroll flex flex-col justify-between rounded-3xl border border-brand-deep/20 bg-white/92 p-7 shadow-xs lg:col-span-7"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span
                  class="rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold text-brand-deep"
                  >Ngành mũi nhọn Quy Nhơn</span
                >
                <span class="text-xs font-semibold text-ink-muted tabular-nums"
                  >01 / Du lịch &amp; Lưu trú</span
                >
              </div>
              <h3 class="mt-4 text-2xl font-extrabold text-ink">
                Website Du lịch, Khách sạn, Homestay &amp; Đặt Tour Quy Nhơn
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-ink-muted">
                Tối ưu trọn bộ tính năng đặt phòng, đặt tour biển đảo, thuê xe
                du lịch với giao diện hình ảnh giàu cảm xúc. Chuẩn SEO các nhóm
                từ khóa du khách tìm kiếm nhiều nhất trước và trong chuyến đi
                Quy Nhơn.
              </p>
              <div class="qn-tag-row mt-5">
                <span
                  class="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink"
                  >Booking phòng &amp; tour trực tuyến</span
                >
                <span
                  class="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink"
                  >Đa ngôn ngữ Việt – Anh – Hàn</span
                >
                <span
                  class="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink"
                  >Bảng giá theo mùa linh hoạt</span
                >
                <span
                  class="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink"
                  >Tích hợp bản đồ &amp; Zalo chốt nhanh</span
                >
              </div>
            </div>
            <div class="mt-6 border-t border-border pt-4">
              <NuxtLink
                to="/du-an/golden-life-travel"
                class="text-sm font-bold text-brand-deep hover:underline"
                >Xem dự án mẫu Golden Life Travel &rarr;</NuxtLink
              >
            </div>
          </article>

          <!-- Featured Card 2 (Span 5): F&B / Seafood / Specialty -->
          <article
            class="reveal-on-scroll flex flex-col justify-between rounded-3xl border border-border bg-white/92 p-7 shadow-xs lg:col-span-5"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span
                  class="rounded-full bg-surface px-3.5 py-1 text-xs font-bold text-ink"
                  >Chuyển đổi di động cao</span
                >
                <span class="text-xs font-semibold text-ink-muted tabular-nums"
                  >02 / Ẩm thực &amp; Đặc sản</span
                >
              </div>
              <h3 class="mt-4 text-xl font-extrabold text-ink">
                Website Nhà hàng, Hải sản, Quán Café &amp; Đặc sản Quy Nhơn
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-ink-muted">
                Hiển thị thực đơn trực quan kèm mức giá rõ ràng, tích hợp nút
                đặt bàn, gọi giao hàng nhanh và chỉ đường Google Maps 1 chạm cho
                khách địa phương lẫn khách du lịch.
              </p>
              <div class="qn-tag-row mt-5">
                <span
                  class="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink"
                  >Menu online &amp; Combo đặt bàn</span
                >
                <span
                  class="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink"
                  >Giỏ hàng đặc sản ship toàn quốc</span
                >
              </div>
            </div>
            <div class="mt-6 border-t border-border pt-4">
              <NuxtLink
                to="/du-an/ga-phu-quy"
                class="text-sm font-bold text-brand-deep hover:underline"
                >Xem dự án mẫu Gà Phú Quý &rarr;</NuxtLink
              >
            </div>
          </article>

          <!-- Card 3 (Span 4): Manufacturing / Export / B2B -->
          <article
            class="reveal-on-scroll flex flex-col justify-between rounded-3xl border border-border bg-white/92 p-7 shadow-xs lg:col-span-4"
          >
            <div>
              <span class="text-xs font-semibold text-brand-deep tabular-nums"
                >03 / Sản xuất · Xuất khẩu · Logistics</span
              >
              <h3 class="mt-3 text-xl font-extrabold text-ink">
                Website Doanh nghiệp Gỗ, Nông – Thủy sản &amp; Cảng biển
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Hồ sơ năng lực doanh nghiệp chuẩn quốc tế, trưng bày dây chuyền
                sản xuất, chứng chỉ chất lượng, catalogue sản phẩm B2B và hệ
                thống nhận yêu cầu báo giá.
              </p>
            </div>
            <div class="mt-5 border-t border-border pt-4">
              <NuxtLink
                to="/du-an/awafood-jsc"
                class="text-sm font-bold text-brand-deep hover:underline"
                >Xem dự án Awafood &amp; Đại Thành &rarr;</NuxtLink
              >
            </div>
          </article>

          <!-- Card 4 (Span 4): Real Estate / Construction / Interior -->
          <article
            class="reveal-on-scroll flex flex-col justify-between rounded-3xl border border-border bg-white/92 p-7 shadow-xs lg:col-span-4"
          >
            <div>
              <span class="text-xs font-semibold text-brand-deep tabular-nums"
                >04 / Bất động sản · Xây dựng · Nội thất</span
              >
              <h3 class="mt-3 text-xl font-extrabold text-ink">
                Website Dự án BĐS, Thi công &amp; Kiến trúc Quy Nhơn
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Trình bày dự án theo bộ lọc diện tích, khu vực, tiến độ thi
                công; tối ưu form thu thập thông tin khách hàng tiềm năng để
                chạy song song SEO &amp; Google Ads.
              </p>
            </div>
            <div class="mt-5 border-t border-border pt-4">
              <button
                type="button"
                data-open-consult
                data-consult-service="thiet-ke-website"
                class="text-sm font-bold text-brand-deep hover:underline cursor-pointer"
              >
                Nhận mẫu giao diện BĐS &amp; Xây dựng &rarr;
              </button>
            </div>
          </article>

          <!-- Card 5 (Span 4): Local Services / Medical / Education + Web App -->
          <article
            class="reveal-on-scroll qn-bento-card-dark flex flex-col justify-between rounded-3xl border border-white/10 p-7 text-white lg:col-span-4"
          >
            <div>
              <span class="text-xs font-semibold text-brand tabular-nums"
                >05 / Dịch vụ Địa phương · Web App</span
              >
              <h3 class="mt-3 text-xl font-extrabold text-white">
                Phòng khám, Nha khoa, Spa, Giáo dục &amp; Web App riêng
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-white/80">
                Website đặt lịch hẹn trực tuyến, cổng thông tin trường học/tổ
                chức và lập trình Web App quản trị CRM, bán hàng, đặt vé theo
                quy trình đặc thù của doanh nghiệp.
              </p>
            </div>
            <div class="mt-5 border-t border-white/15 pt-4">
              <NuxtLink
                to="/lap-trinh-web-app"
                class="text-sm font-bold text-brand hover:underline"
                >Khám phá giải pháp Web App &rarr;</NuxtLink
              >
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 5: BLUEPRINT TECHNICAL SEO LOCAL DELIVERABLES (CSS SUBGRID)
         ==================================================================== -->
    <section
      class="qn-blueprint-band w-full border-y border-border py-16 sm:py-24"
      aria-labelledby="seo-local-deliverables-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div class="mb-10 max-w-3xl">
          <p
            class="text-xs font-bold uppercase tracking-[0.16em] text-brand-deep"
          >
            Tiêu chuẩn kỹ thuật bàn giao tại QNSOFT
          </p>
          <h2
            id="seo-local-deliverables-heading"
            class="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold tracking-[-0.028em] text-ink"
          >
            6 tiêu chuẩn SEO Local Quy Nhơn được tích hợp sẵn trong mọi website
          </h2>
          <p class="mt-3 text-base text-ink-muted">
            Không chỉ đẹp về hình thức, website bàn giao phải là nền tảng kỹ
            thuật vững chắc giúp doanh nghiệp tại Quy Nhơn lên top bền vững và
            tối ưu chi phí quảng cáo.
          </p>
        </div>

        <!-- Subgrid-aligned cards (equal row tracks across siblings) -->
        <div class="qn-subgrid-list">
          <article
            class="qn-subgrid-card rounded-3xl border border-border bg-white/95 p-6 shadow-xs"
          >
            <span
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand-deep"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </span>
            <h3 class="text-lg font-bold text-ink">
              LocalBusiness Schema &amp; Google Maps
            </h3>
            <p class="text-sm leading-relaxed text-ink-muted">
              Cài đặt dữ liệu có cấu trúc JSON-LD (LocalBusiness, Service,
              Breadcrumb, FAQ), nhúng bản đồ chỉ đường chính xác và đồng bộ
              thông tin NAP (Tên – Địa chỉ – Hotline) với Google Business
              Profile.
            </p>
            <div
              class="border-t border-border pt-3 text-xs font-semibold text-brand-deep"
            >
              Tăng hiển thị tìm kiếm khu vực Quy Nhơn
            </div>
          </article>

          <article
            class="qn-subgrid-card rounded-3xl border border-border bg-white/95 p-6 shadow-xs"
          >
            <span
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand-deep"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </span>
            <h3 class="text-lg font-bold text-ink">
              Tốc độ tải trang &amp; Mobile-First
            </h3>
            <p class="text-sm leading-relaxed text-ink-muted">
              Tối ưu mã nguồn gọn nhẹ, nén ảnh hiện đại, hạn chế giật khung hình
              (CLS) giúp website mở nhanh trên điện thoại khi khách hàng tìm
              kiếm dịch vụ lúc đang di chuyển tại Quy Nhơn.
            </p>
            <div
              class="border-t border-border pt-3 text-xs font-semibold text-brand-deep"
            >
              Chuẩn chỉ số Core Web Vitals của Google
            </div>
          </article>

          <article
            class="qn-subgrid-card rounded-3xl border border-border bg-white/95 p-6 shadow-xs"
          >
            <span
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand-deep"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M4 6h16M4 12h10M4 18h14" />
              </svg>
            </span>
            <h3 class="text-lg font-bold text-ink">
              Cấu trúc SEO On-Page &amp; Đo lường sẵn
            </h3>
            <p class="text-sm leading-relaxed text-ink-muted">
              Phân cấp thẻ tiêu đề H1–H3 chuẩn mực, đường dẫn URL thân thiện
              tiếng Việt, Sitemap XML tự động và kết nối sẵn Google Search
              Console, Google Analytics 4 để theo dõi lượt truy cập thật.
            </p>
            <div
              class="border-t border-border pt-3 text-xs font-semibold text-brand-deep"
            >
              Sẵn sàng SEO tổng thể &amp; chạy Google Ads
            </div>
          </article>

          <article
            class="qn-subgrid-card rounded-3xl border border-border bg-white/95 p-6 shadow-xs"
          >
            <span
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand-deep"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
                />
              </svg>
            </span>
            <h3 class="text-lg font-bold text-ink">
              Phễu chuyển đổi Zalo, Hotline &amp; Form
            </h3>
            <p class="text-sm leading-relaxed text-ink-muted">
              Bố trí nút gọi trực tiếp, chat Zalo OA và biểu mẫu nhận báo giá
              tại đúng điểm ra quyết định, giúp chuyển hóa tối đa người xem
              website thành cuộc gọi và đơn hàng thực tế.
            </p>
            <div
              class="border-t border-border pt-3 text-xs font-semibold text-brand-deep"
            >
              Tối ưu tỷ lệ ra khách trên từng trang dịch vụ
            </div>
          </article>

          <article
            class="qn-subgrid-card rounded-3xl border border-border bg-white/95 p-6 shadow-xs"
          >
            <span
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand-deep"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 9h8M8 13h5" />
              </svg>
            </span>
            <h3 class="text-lg font-bold text-ink">
              Quản trị tiếng Việt &amp; Toàn quyền mã nguồn
            </h3>
            <p class="text-sm leading-relaxed text-ink-muted">
              Giao diện quản trị tinh gọn hoàn toàn bằng tiếng Việt, kèm hướng
              dẫn sử dụng chi tiết giúp nhân sự tự đăng bài, đổi hình ảnh nhanh
              chóng. Bàn giao đầy đủ quyền quản trị cao nhất.
            </p>
            <div
              class="border-t border-border pt-3 text-xs font-semibold text-brand-deep"
            >
              Không khóa mã nguồn, không lệ thuộc bên thứ 3
            </div>
          </article>

          <article
            class="qn-subgrid-card rounded-3xl border border-border bg-white/95 p-6 shadow-xs"
          >
            <span
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand-deep"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </span>
            <h3 class="text-lg font-bold text-ink">
              Bảo mật HTTPS/SSL &amp; Sao lưu định kỳ
            </h3>
            <p class="text-sm leading-relaxed text-ink-muted">
              Kích hoạt chứng chỉ bảo mật HTTPS/SSL miễn phí, thiết lập lớp bảo
              vệ chống spam/mã độc và sao lưu dữ liệu thường xuyên giúp website
              doanh nghiệp vận hành an toàn 24/7.
            </p>
            <div
              class="border-t border-border pt-3 text-xs font-semibold text-brand-deep"
            >
              Bảo hành kỹ thuật tận tâm từ QNSOFT
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 6: TRANSPARENT PRICING + @CONTAINER COMPARISON MATRIX
         ==================================================================== -->
    <section
      id="bang-gia-quy-nhon"
      class="qn-pricing-coastal-band w-full py-16 sm:py-24"
      aria-labelledby="pricing-qn-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          class="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div class="max-w-3xl">
            <p
              class="text-xs font-bold uppercase tracking-[0.16em] text-brand-deep"
            >
              Báo giá thiết kế website tại Quy Nhơn
            </p>
            <h2
              id="pricing-qn-heading"
              class="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold tracking-[-0.028em] text-ink"
            >
              Bảng giá trọn gói minh bạch, tối ưu theo quy mô doanh nghiệp
            </h2>
          </div>
          <NuxtLink
            to="/bang-gia"
            class="text-sm font-bold text-brand-deep hover:underline"
          >
            Xem bảng giá đầy đủ tất cả dịch vụ &rarr;
          </NuxtLink>
        </div>

        <!-- 3 Clear Packages -->
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <!-- Package 1 -->
          <article
            class="flex flex-col justify-between rounded-3xl border border-border bg-white p-7 shadow-xs"
          >
            <div>
              <p
                class="text-xs font-bold uppercase tracking-wider text-ink-muted"
              >
                Gói Cơ Bản
              </p>
              <p
                class="mt-3 text-4xl font-extrabold tracking-tight text-ink tabular-nums whitespace-nowrap"
              >
                6.000.000₫
              </p>
              <p class="mt-2 text-sm text-ink-muted">
                Phù hợp cửa hàng, hộ kinh doanh, dịch vụ địa phương tại Quy Nhơn
                cần ra mắt website nhanh, chuẩn SEO.
              </p>
              <ul
                class="mt-6 space-y-3 border-t border-border pt-5 text-sm text-ink"
              >
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Giao diện tinh chỉnh theo màu nhận diện thương hiệu
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Hiển thị chuẩn trên điện thoại, máy tính bảng &amp; desktop
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Chuẩn SEO On-Page cơ bản, SSL &amp; nút gọi / Chat Zalo
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Quản trị tiếng Việt dễ dùng + Bảo hành kỹ thuật
                </li>
              </ul>
            </div>
            <button
              type="button"
              data-open-consult
              data-consult-service="thiet-ke-website"
              class="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full border border-ink bg-white px-5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white cursor-pointer"
            >
              Chọn tư vấn Gói Cơ Bản
            </button>
          </article>

          <!-- Package 2 (Recommended) -->
          <article
            class="relative flex flex-col justify-between rounded-3xl border-2 border-brand-deep bg-white p-7 shadow-lg"
          >
            <span
              class="absolute -top-3.5 right-6 rounded-full bg-brand-deep px-3.5 py-1 text-xs font-bold text-white"
              >Được chọn nhiều nhất</span
            >
            <div>
              <p
                class="text-xs font-bold uppercase tracking-wider text-brand-deep"
              >
                Web Chuyên Nghiệp
              </p>
              <p
                class="mt-3 text-4xl font-extrabold tracking-tight text-ink tabular-nums whitespace-nowrap"
              >
                9.000.000₫
              </p>
              <p class="mt-2 text-sm text-ink-muted">
                Dành cho doanh nghiệp, khách sạn, tour du lịch, showroom tại Quy
                Nhơn cần giao diện độc quyền &amp; SEO Local mạnh.
              </p>
              <ul
                class="mt-6 space-y-3 border-t border-border pt-5 text-sm text-ink"
              >
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Thiết kế UI/UX độc quyền theo phong cách thương hiệu
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Tối ưu SEO Local Quy Nhơn: Schema LocalBusiness &amp; Maps
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Tích hợp giỏ hàng, đặt tour/lịch hẹn, form báo giá chuyển đổi
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Tối ưu tốc độ Core Web Vitals, GA4, Search Console
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Hướng dẫn quản trị 1-1 tại Quy Nhơn &amp; bảo hành 24/7
                </li>
              </ul>
            </div>
            <button
              type="button"
              data-open-consult
              data-consult-service="thiet-ke-website"
              class="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-deep px-5 text-sm font-bold text-white transition-colors hover:bg-brand-hover cursor-pointer"
            >
              Nhận tư vấn Gói Chuyên Nghiệp
            </button>
          </article>

          <!-- Package 3 -->
          <article
            class="flex flex-col justify-between rounded-3xl border border-border bg-white p-7 shadow-xs"
          >
            <div>
              <p
                class="text-xs font-bold uppercase tracking-wider text-ink-muted"
              >
                Web &amp; Web App Theo Yêu Cầu
              </p>
              <p
                class="mt-3 text-4xl font-extrabold tracking-tight text-ink whitespace-nowrap"
              >
                Liên hệ
              </p>
              <p class="mt-2 text-sm text-ink-muted">
                Cho doanh nghiệp xuất khẩu đa ngôn ngữ, hệ thống đặt
                phòng/booking phức tạp hoặc phần mềm Web App quản trị riêng.
              </p>
              <ul
                class="mt-6 space-y-3 border-t border-border pt-5 text-sm text-ink"
              >
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Phân tích nghiệp vụ &amp; thiết kế kiến trúc hệ thống riêng
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Lập trình tính năng CRM, quản lý đơn hàng, cổng khách hàng
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Đa ngôn ngữ, tích hợp cổng thanh toán &amp; API đối tác
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-deep"
                    aria-hidden="true"
                  ></span
                  >Bàn giao toàn bộ mã nguồn, tài liệu kỹ thuật &amp; VAT
                </li>
              </ul>
            </div>
            <button
              type="button"
              data-open-consult
              data-consult-service="lap-trinh-web-app"
              class="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full border border-ink bg-white px-5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white cursor-pointer"
            >
              Yêu cầu khảo sát &amp; báo giá
            </button>
          </article>
        </div>

        <!-- Responsive @container Comparison Matrix -->
        <div class="mt-12">
          <h3 class="mb-4 text-lg font-bold text-ink">
            So sánh nhanh hạng mục giữa các gói thiết kế website Quy Nhơn
          </h3>
          <div class="table-wrapper shadow-xs">
            <table class="qn-compare-table">
              <thead>
                <tr>
                  <th scope="col">Hạng mục kỹ thuật &amp; dịch vụ</th>
                  <th scope="col">Gói Cơ Bản (6tr)</th>
                  <th scope="col" class="text-brand-deep">
                    Web Chuyên Nghiệp (9tr)
                  </th>
                  <th scope="col">Web &amp; App Yêu Cầu</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Thiết kế giao diện UI/UX</th>
                  <td>Tùy biến theo nhận diện thương hiệu</td>
                  <td class="font-semibold text-ink">
                    Thiết kế riêng độc quyền theo ngành
                  </td>
                  <td>Thiết kế kiến trúc &amp; luồng UX riêng</td>
                </tr>
                <tr>
                  <th scope="row">Tối ưu SEO Local Quy Nhơn</th>
                  <td>Chuẩn On-Page cơ bản &amp; Sitemap</td>
                  <td class="font-semibold text-ink">
                    Full Schema LocalBusiness, Maps &amp; CTR
                  </td>
                  <td>Cấu trúc SEO nâng cao &amp; đa ngôn ngữ</td>
                </tr>
                <tr>
                  <th scope="row">Tương thích di động &amp; tốc độ</th>
                  <td>Responsive đầy đủ mọi màn hình</td>
                  <td class="font-semibold text-ink">
                    Mobile-First + tối ưu Core Web Vitals
                  </td>
                  <td>Tối ưu hiệu năng cao cho lưu lượng lớn</td>
                </tr>
                <tr>
                  <th scope="row">Tính năng chốt đơn &amp; chuyển đổi</th>
                  <td>Nút gọi Hotline, Chat Zalo, Form liên hệ</td>
                  <td class="font-semibold text-ink">
                    Giỏ hàng / Đặt tour / Đặt lịch + Tracking
                  </td>
                  <td>Tích hợp thanh toán, CRM, API riêng</td>
                </tr>
                <tr>
                  <th scope="row">Thời gian hoàn thiện dự kiến</th>
                  <td class="tabular-nums">7 – 10 ngày làm việc</td>
                  <td class="font-semibold text-ink tabular-nums">
                    10 – 15 ngày làm việc
                  </td>
                  <td class="tabular-nums">20 – 35 ngày theo tiến độ</td>
                </tr>
                <tr>
                  <th scope="row">Bàn giao, Hợp đồng &amp; VAT</th>
                  <td>Toàn quyền quản trị, Hợp đồng &amp; VAT</td>
                  <td class="font-semibold text-ink">
                    Toàn quyền source code, hướng dẫn 1-1 &amp; VAT
                  </td>
                  <td>Full source code, tài liệu &amp; bảo trì SLA</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 7: 5-STEP PROCESS + DIRECT OFFICE VISIT CARD (DARK RIBBON BAND)
         ==================================================================== -->
    <section
      class="qn-process-dark-band w-full py-16 text-white sm:py-24"
      aria-labelledby="process-qn-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div class="max-w-3xl">
          <p class="text-xs font-bold uppercase tracking-[0.16em] text-brand">
            Quy trình minh bạch tại QNSOFT
          </p>
          <h2
            id="process-qn-heading"
            class="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold tracking-[-0.028em] text-white"
          >
            5 bước triển khai website rõ ràng từ lúc gặp mặt đến khi bàn giao
          </h2>
        </div>

        <ol class="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          <li
            class="rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-sm"
          >
            <span
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-sm font-extrabold text-ink tabular-nums"
              >01</span
            >
            <h3 class="mt-4 text-base font-bold text-white">
              Khảo sát &amp; Tư vấn
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-white/75">
              Gặp trực tiếp tại Quy Nhơn hoặc gọi trao đổi để chốt mục tiêu kinh
              doanh, cấu trúc trang và báo giá trọn gói.
            </p>
          </li>
          <li
            class="rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-sm"
          >
            <span
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-sm font-extrabold text-ink tabular-nums"
              >02</span
            >
            <h3 class="mt-4 text-base font-bold text-white">
              Thiết kế giao diện UI
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-white/75">
              Lên bản thiết kế theo bộ nhận diện thương hiệu, gửi khách duyệt bố
              cục và tinh chỉnh trước khi lập trình.
            </p>
          </li>
          <li
            class="rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-sm"
          >
            <span
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-sm font-extrabold text-ink tabular-nums"
              >03</span
            >
            <h3 class="mt-4 text-base font-bold text-white">
              Lập trình chuẩn SEO
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-white/75">
              Hoàn thiện giao diện di động, tính năng đặt hàng/liên hệ, cấu trúc
              SEO Local, Schema và trang quản trị tiếng Việt.
            </p>
          </li>
          <li
            class="rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-sm"
          >
            <span
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-sm font-extrabold text-ink tabular-nums"
              >04</span
            >
            <h3 class="mt-4 text-base font-bold text-white">
              Kiểm thử &amp; Nhập liệu
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-white/75">
              Kiểm tra tốc độ tải trang, bảo mật SSL, biểu mẫu nhận khách và hỗ
              trợ nhập dữ liệu sản phẩm/bài viết mẫu.
            </p>
          </li>
          <li
            class="rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-sm"
          >
            <span
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-sm font-extrabold text-ink tabular-nums"
              >05</span
            >
            <h3 class="mt-4 text-base font-bold text-white">
              Bàn giao &amp; Đồng hành
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-white/75">
              Hướng dẫn quản trị 1-1, bàn giao toàn quyền sở hữu, kích hoạt bảo
              hành kỹ thuật 24/7 và xuất hóa đơn VAT.
            </p>
          </li>
        </ol>

        <!-- Direct Local Office CTA Banner -->
        <div
          class="mt-12 rounded-3xl border border-brand/35 bg-white/8 p-7 backdrop-blur-md sm:p-10"
        >
          <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div class="lg:col-span-8">
              <p
                class="text-xs font-bold uppercase tracking-[0.16em] text-brand"
              >
                Gặp trực tiếp đội ngũ QNSOFT tại Quy Nhơn
              </p>
              <h3
                class="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Bạn đang lên kế hoạch làm website mới hoặc nâng cấp website cũ
                tại Quy Nhơn?
              </h3>
              <p
                class="mt-3 text-sm leading-relaxed text-white/80 sm:text-base"
              >
                Ghé trực tiếp văn phòng
                <strong>182 Hai Bà Trưng, Quy Nhơn</strong> hoặc gọi ngay
                <strong>0902 599 444</strong> để nhận bản đề xuất cấu trúc
                website &amp; báo giá chi tiết hoàn toàn miễn phí trong ngày.
              </p>
            </div>
            <div class="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <button
                type="button"
                data-open-consult
                data-consult-service="thiet-ke-website"
                class="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 text-sm font-bold text-ink transition-colors hover:bg-white cursor-pointer"
              >
                Đặt lịch tư vấn miễn phí
              </button>
              <a
                href="tel:0902599444"
                class="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 text-sm font-bold text-white transition-colors hover:bg-white/20 tabular-nums"
              >
                Gọi 0902 599 444
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====================================================================
         SECTION 8: LOCAL SEO FAQ ACCORDION (::DETAILS-CONTENT + TOGGLE ALL)
         ==================================================================== -->
    <section
      class="qn-faq-band w-full py-16 sm:py-24"
      id="qn-faq-accordion"
      aria-labelledby="faq-qn-heading"
    >
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <!-- Left Heading + Expand/Collapse All Control -->
          <div class="lg:col-span-4">
            <p
              class="text-xs font-bold uppercase tracking-[0.16em] text-brand-deep"
            >
              Giải đáp câu hỏi thường gặp
            </p>
            <h2
              id="faq-qn-heading"
              class="mt-3 text-[clamp(1.75rem,2.8vw,2.5rem)] font-extrabold tracking-[-0.025em] text-ink"
            >
              Câu hỏi về dịch vụ thiết kế website tại Quy Nhơn
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-ink-muted">
              Tổng hợp các câu hỏi thực tế nhất về chi phí, lịch hẹn gặp trực
              tiếp, SEO Local và chế độ bảo hành tại QNSOFT.
            </p>

            <div class="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                commandfor="qn-faq-list"
                command="--toggle-all"
                aria-expanded="false"
                class="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-white px-4 text-xs font-bold text-ink transition-colors hover:border-brand-deep hover:text-brand-deep cursor-pointer"
              >
                <span class="acc-label-expand">Mở rộng tất cả câu hỏi</span>
                <span class="acc-label-collapse">Thu gọn tất cả câu hỏi</span>
              </button>
              <NuxtLink
                to="/chinh-sach/bao-hanh-bao-tri"
                class="text-xs font-semibold text-brand-deep hover:underline"
              >
                Xem chính sách bảo hành &rarr;
              </NuxtLink>
            </div>
          </div>

          <!-- Right Non-Exclusive Native <details> Accordion List -->
          <div id="qn-faq-list" class="space-y-3.5 lg:col-span-8">
            <details class="qn-acc-item" open>
              <summary>
                Chi phí thiết kế website tại Quy Nhơn trọn gói ở QNSOFT là bao
                nhiêu?
              </summary>
              <div class="qn-acc-body">
                QNSOFT cung cấp 3 mức ngân sách rõ ràng:
                <strong>Gói Cơ Bản 6 triệu đồng</strong> (phù hợp hộ kinh doanh,
                dịch vụ địa phương),
                <strong>Web Chuyên Nghiệp 9 triệu đồng</strong> (giao diện thiết
                kế riêng chuẩn SEO cho doanh nghiệp, du lịch, bán hàng) và
                <strong>Gói Yêu Cầu</strong> báo giá theo từng tính năng riêng
                (đa ngôn ngữ, đặt phòng/tour chuyên sâu, Web App).
              </div>
            </details>

            <details class="qn-acc-item">
              <summary>
                Tôi có thể gặp trực tiếp đội ngũ QNSOFT tại Quy Nhơn để trao đổi
                không?
              </summary>
              <div class="qn-acc-body">
                Hoàn toàn được. Khách hàng có thể ghé trực tiếp văn phòng
                <strong
                  >Công ty TNHH Công nghệ QNSOFT tại 182 Hai Bà Trưng, Quy
                  Nhơn</strong
                >
                hoặc hẹn kỹ thuật viên QNSOFT đến tận doanh nghiệp, cửa hàng,
                khách sạn của bạn tại Quy Nhơn để khảo sát và tư vấn cấu trúc
                website miễn phí.
              </div>
            </details>

            <details class="qn-acc-item">
              <summary>
                Website có được tối ưu chuẩn SEO Local để dễ lên top tìm kiếm
                tại Quy Nhơn không?
              </summary>
              <div class="qn-acc-body">
                Có. QNSOFT tối ưu đồng bộ cấu trúc
                <strong>LocalBusiness Schema JSON-LD</strong>, thẻ heading H1–H3
                chuẩn ngữ nghĩa, URL sạch, Sitemap XML, tốc độ tải trang Core
                Web Vitals, nhúng bản đồ Google Maps và hỗ trợ liên kết Google
                Business Profile giúp website dễ xuất hiện khi khách tìm dịch vụ
                tại Quy Nhơn.
              </div>
            </details>

            <details class="qn-acc-item">
              <summary>
                Thời gian hoàn thiện một website tại Quy Nhơn mất bao lâu?
              </summary>
              <div class="qn-acc-body">
                Website giới thiệu doanh nghiệp hoặc bán hàng tiêu chuẩn hoàn
                thành trong <strong>7 đến 15 ngày làm việc</strong>. Với website
                du lịch đa ngôn ngữ hoặc Web App lập trình theo quy trình riêng,
                QNSOFT lập tiến độ từng mốc rõ ràng từ 20 đến 35 ngày.
              </div>
            </details>

            <details class="qn-acc-item">
              <summary>
                Sau khi bàn giao, khách hàng có toàn quyền sở hữu website và tự
                quản trị không?
              </summary>
              <div class="qn-acc-body">
                Có. QNSOFT bàn giao đầy đủ tài khoản quản trị cao nhất, mã
                nguồn, tên miền và hướng dẫn sử dụng 1-1 trực tiếp tại Quy Nhơn
                hoặc qua video call để nhân sự của bạn chủ động đăng bài, cập
                nhật giá và hình ảnh dễ dàng.
              </div>
            </details>

            <details class="qn-acc-item">
              <summary>
                QNSOFT có ký hợp đồng kinh tế, bảo hành dài hạn và xuất hóa đơn
                VAT không?
              </summary>
              <div class="qn-acc-body">
                Có. Mọi dự án đều được ký hợp đồng trực tiếp với
                <strong>Công ty TNHH Công nghệ QNSOFT (MST: 4101597485)</strong
                >, bảo hành kỹ thuật 24/7 và xuất hóa đơn giá trị gia tăng (VAT)
                điện tử hợp lệ theo quy định.
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
