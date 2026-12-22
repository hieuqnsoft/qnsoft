<script setup lang="ts">
import { ref, computed } from "vue";
import type { ProjectItem } from "~/types/api";

const props = defineProps<{
  projects?: ProjectItem[];
}>();

interface NormalizedProject {
  slug: string;
  titleText: string;
  titleHtml: string;
  categoryHtml: string;
  group: "corp" | "service" | "edu";
  image: string;
  descHtml: string;
}

const fallbackProjects: NormalizedProject[] = [
  {
    slug: "awafood-jsc",
    titleText: "Awafood JSC",
    titleHtml: "Awafood JSC",
    categoryHtml: "Nông sản &amp; Xuất khẩu",
    group: "corp",
    image: "/assets/projects/awafood.png",
    descHtml:
      "Website doanh nghiệp xuất khẩu chuẩn quốc tế, tối ưu hiển thị danh mục sản phẩm.",
  },
  {
    slug: "golden-life-travel",
    titleText: "Golden Life Travel",
    titleHtml: "Golden Life Travel",
    categoryHtml: "Du lịch &amp; Lữ hành",
    group: "service",
    image: "/assets/projects/goldenlife.png",
    descHtml:
      "Cổng thông tin du lịch &amp; đặt tour trực tuyến cho doanh nghiệp lữ hành tại Quy Nhơn.",
  },
  {
    slug: "dai-thanh-furniture",
    titleText: "Đại Thành Furniture",
    titleHtml: "Đại Thành Furniture",
    categoryHtml: "Nội thất &amp; Gỗ xuất khẩu",
    group: "corp",
    image: "/assets/projects/daithanh.png",
    descHtml:
      "Website giới thiệu năng lực sản xuất và bộ sưu tập nội thất gỗ xuất khẩu.",
  },
  {
    slug: "ga-phu-quy",
    titleText: "Gà Phú Quý Đà Nẵng",
    titleHtml: "Gà Phú Quý Đà Nẵng",
    categoryHtml: "Chuỗi F&amp;B",
    group: "service",
    image: "/assets/projects/ga-phu-quy.png",
    descHtml:
      "Website chuỗi ẩm thực tối ưu thực đơn, đặt món nhanh trên thiết bị di động.",
  },
  {
    slug: "csi-garden",
    titleText: "Website CSI Garden",
    titleHtml: "Website CSI Garden",
    categoryHtml: "Bất động sản &amp; Cảnh quan",
    group: "edu",
    image: "/assets/projects/csigarden.png",
    descHtml:
      "Không gian trưng bày dự án trực quan với hệ thống bộ lọc và đăng ký tham quan.",
  },
  {
    slug: "thpt-so-1-tuy-phuoc",
    titleText: "Trường THPT số 1 Tuy Phước",
    titleHtml: "Trường THPT số 1 Tuy Phước",
    categoryHtml: "Giáo dục",
    group: "edu",
    image: "/assets/projects/tuyphuoc1.png",
    descHtml:
      "Cổng thông tin điện tử nhà trường quản lý tin tức, thông báo và tài liệu học tập.",
  },
];

const resolveGroup = (p: ProjectItem): "corp" | "service" | "edu" => {
  const catType = (p.scf?.category_type || "").toLowerCase();
  if (catType === "corp" || catType === "service" || catType === "edu")
    return catType;
  const termSlug = p.categories_detail?.[0]?.slug?.toLowerCase() || "";
  if (termSlug.includes("du-lich") || termSlug.includes("fb")) return "service";
  if (termSlug.includes("bat-dong-san") || termSlug.includes("giao-duc"))
    return "edu";
  return "corp";
};

const normalizedProjects = computed<NormalizedProject[]>(() => {
  if (props.projects && props.projects.length > 0) {
    return props.projects.slice(0, 6).map((p: any) => ({
      slug: p.slug,
      titleText: toPlainText(p.title),
      titleHtml: toInlineHtml(p.title),
      categoryHtml: toInlineHtml(
        p.scf?.industry_label ||
          p.categories_detail?.[0]?.name ||
          "Dự án QNSOFT",
      ),
      group: resolveGroup(p),
      image: p.featured_image?.full || "/assets/projects/awafood.png",
      descHtml: toInlineHtml(p.excerpt),
    }));
  }
  return fallbackProjects;
});

const activeTab = ref<"all" | "corp" | "service" | "edu">("all");

const tabs = computed(() => [
  { id: "all" as const, label: `Tất cả (${normalizedProjects.value.length})` },
  { id: "corp" as const, label: "Doanh nghiệp & Xuất khẩu" },
  { id: "service" as const, label: "Du lịch & F&B" },
  { id: "edu" as const, label: "Bất động sản & Giáo dục" },
]);

const visibleProjects = computed(() => {
  if (activeTab.value === "all") return normalizedProjects.value;
  return normalizedProjects.value.filter((p) => p.group === activeTab.value);
});
</script>

<template>
  <section
    id="projects"
    class="qn-portfolio-bg py-12 sm:py-20 lg:py-24"
    aria-labelledby="portfolio-heading"
  >
    <div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div class="max-w-2xl">
          <p
            class="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep"
          >
            Dự án đã bàn giao
          </p>
          <h2
            id="portfolio-heading"
            class="mt-2.5 text-[clamp(1.75rem,2.7vw,2.5rem)] font-bold leading-tight tracking-[-0.025em] text-ink"
          >
            Dự án tiêu biểu
          </h2>
        </div>
        <NuxtLink
          to="/du-an"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline"
        >
          <span>Xem toàn bộ dự án</span>
          <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </div>

      <!-- Accessible Tablist -->
      <div class="mt-8">
        <div
          class="portfolio-tablist"
          role="tablist"
          aria-label="Phân loại dự án QNSOFT"
        >
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            role="tab"
            class="portfolio-tab"
            :aria-selected="activeTab === tab.id ? 'true' : 'false'"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="mt-5 sm:mt-8">
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 qn-mobile-snap">
            <article
              v-for="item in visibleProjects"
              :key="item.slug"
              class="group overflow-hidden rounded-2xl border border-border bg-canvas transition-shadow hover:shadow-lg"
            >
              <NuxtLink :to="`/du-an/${item.slug}`" class="block">
                <div class="aspect-[16/9] overflow-hidden bg-surface">
                  <NuxtImg
                    :src="item.image"
                    :alt="`Website ${item.titleText}`"
                    width="1672"
                    height="941"
                    sizes="sm:85vw md:45vw lg:400px"
                    format="webp"
                    quality="75"
                    loading="lazy"
                    decoding="async"
                    class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div class="p-5">
                  <span
                    class="tabular-nums text-[11px] font-medium uppercase tracking-wider text-brand-deep"
                    v-html="item.categoryHtml"
                  />
                  <h3
                    class="mt-1.5 text-lg font-bold text-ink group-hover:text-brand-deep"
                    v-html="item.titleHtml"
                  />
                  <div
                    class="mt-1.5 text-sm text-ink-muted line-clamp-2"
                    v-html="item.descHtml"
                  />
                </div>
              </NuxtLink>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
