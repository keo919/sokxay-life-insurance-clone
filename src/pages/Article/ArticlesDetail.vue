//ArticlesDetails
<template>
  <div class="detail-page">
    <HomepageBanner
      :images="bannerImages"
      :auto-play-interval="5000"
      :show-indicators="true"
      :show-navigation="true"
    />

    <!-- Loading State -->
    <div v-if="loading" class="not-found">
      <div class="loading-spinner"></div>
      <p>ລໍຖ້າແປັບໜຶ່ງເດີ້...</p>
    </div>

    <!-- 404 / Not found — แสดงเฉพาะเมื่อ load เสร็จแล้วแต่ไม่มีข้อมูล -->
    <div v-else-if="!article" class="not-found">
      <p>ອຸ້ຍ! ເກີດຂໍ້ຜິດພາດ</p>
      <button @click="refetch" class="retry-button">ລອງອີກເທື່ອໜຶ່ງ</button>
      <button class="back-btn" @click="goBack"><span>←</span> ກັບ</button>
    </div>

    <!-- Article Found -->
    <template v-else>
      <div class="article-container">
        <!-- Back button -->
        <!--<button class="back-btn" @click="goBack">
          <span class="arrow-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960">
              <path
                d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"
              />
            </svg>
          </span>
          ກັບ
        </button> -->

        <!-- Title -->
        <h1 class="article-title">{{ article.title }}</h1>

        <!-- Meta Row -->
        <div class="article-meta">
          <span class="category-badge">{{ article.category }}</span>

          <span class="meta-text">
            <span class="meta-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960">
                <path
                  d="M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Zm280 240q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm-188.5-11.5Q280-423 280-440t11.5-28.5Q303-480 320-480t28.5 11.5Q360-457 360-440t-11.5 28.5Q337-400 320-400t-28.5-11.5ZM640-400q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM480-240q-17 0-28.5-11.5T440-280q0-17 11.5-28.5T480-320q17 0 28.5 11.5T520-280q0 17-11.5 28.5T480-240Zm-188.5-11.5Q280-263 280-280t11.5-28.5Q303-320 320-320t28.5 11.5Q360-297 360-280t-11.5 28.5Q337-240 320-240t-28.5-11.5ZM640-240q-17 0-28.5-11.5T600-280q0-17 11.5-28.5T640-320q17 0 28.5 11.5T680-280q0 17-11.5 28.5T640-240Z"
                />
              </svg>
            </span>
            {{ article.date }}
          </span>

          <div class="meta-right">
            <span class="meta-text">
              <span class="meta-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 -960 960 960"
                >
                  <path
                    d="M339.5-108.5q-65.5-28.5-114-77t-77-114Q120-365 120-440t28.5-140.5q28.5-65.5 77-114t114-77Q405-800 480-800t140.5 28.5q65.5 28.5 114 77t77 114Q840-515 840-440t-28.5 140.5q-28.5 65.5-77 114t-114 77Q555-80 480-80t-140.5-28.5ZM480-440Zm112 168 56-56-128-128v-184h-80v216l152 152ZM224-866l56 56-170 170-56-56 170-170Zm512 0 170 170-56 56-170-170 56-56ZM480-160q117 0 198.5-81.5T760-440q0-117-81.5-198.5T480-720q-117 0-198.5 81.5T200-440q0 117 81.5 198.5T480-160Z"
                  />
                </svg>
              </span>
              {{ article.readTime }}
            </span>
          </div>
        </div>

        <!-- Dynamic Content Renderer -->
        <div class="article-content">
          <template v-for="(block, index) in article.content" :key="index">
            <!-- Paragraph -->
            <p
              v-if="block.type === 'paragraph'"
              class="content-paragraph"
              v-html="block.text"
            ></p>

            <!-- ✅ แก้ typo: lihgtparagraph → lightparagraph -->
            <p
              v-else-if="block.type === 'lightparagraph'"
              class="content-lightparagraph"
              v-html="block.text"
            ></p>

            <!-- Bold Title -->
            <p
              v-else-if="block.type === 'boldTitle'"
              class="content-bold-title"
            >
              {{ block.text }}
            </p>

            <!-- Semibold Title -->
            <p
              v-else-if="block.type === 'semiboldTitle'"
              class="content-semibold-title"
            >
              {{ block.text }}
            </p>

            <!-- Bullet List -->
            <ul
              v-else-if="block.type === 'bulletList'"
              class="content-bullet-list"
            >
              <li v-for="(item, i) in block.items" :key="i" class="bullet-item">
                <span class="bullet-dot"></span>
                <span class="bullet-text">{{ item }}</span>
              </li>
            </ul>

            <!-- Numbered List -->
            <ol
              v-else-if="block.type === 'numberedList'"
              class="content-numbered-list"
            >
              <li
                v-for="(item, i) in block.items"
                :key="i"
                class="numbered-item"
              >
                <span class="numbered-dot">{{ i + 1 }}</span>
                <span class="numbered-text">{{ item }}</span>
              </li>
            </ol>

            <!-- Underline Paragraph -->
            <p
              v-else-if="block.type === 'underlineParagraph'"
              class="content-underline-paragraph"
            >
              {{ block.text }}
            </p>

            <!-- Image -->
            <div
              v-else-if="block.type === 'image'"
              class="content-image-wrapper"
            >
              <img
                :src="block.src"
                :alt="block.alt || ''"
                class="content-image"
              />
              <p v-if="block.caption" class="content-image-caption">
                {{ block.caption }}
              </p>
            </div>
          </template>
        </div>

        <!-- Related Articles -->
        <div class="related-section" v-if="relatedArticles.length">
          <h3 class="related-title">ບົດຄວາມທີ່ໜ້າສົນໃຈ</h3>
          <div class="related-grid">
            <div
              v-for="rel in relatedArticles"
              :key="rel.id"
              class="related-card"
              @click="goToArticle(rel.id)"
            >
              <!-- ✅ แก้: rel.image → rel.cardImageCover -->
              <img
                :src="rel.cardImageCover"
                :alt="rel.title"
                class="related-image"
              />
              <div class="related-body">
                <span class="related-badge">{{ rel.category }}</span>
                <p class="related-card-title">{{ rel.title }}</p>
                <span class="related-meta">{{ rel.readTime }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import HomepageBanner from "@/components/common/PageBanner.vue";
// ✅ แก้: import จาก useArticles แทน articlesData.js
import { useArticleById, useArticles } from "@/data/useArticles";
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import gql from "graphql-tag";
import { useQuery } from "@vue/apollo-composable";

// ─── Route + Router ──────────────────────────────────────────────────────────
const route = useRoute();
const router = useRouter();

// ─── Banner ──────────────────────────────────────────────────────────────────
const GET_BANNERS = gql`
  query GetPageBanners($slug: String!) {
    HomepageBanner_pages(where: { page_slug: { _eq: $slug } }) {
      id
      title
      banners(
        where: { is_active: { _eq: true } }
        order_by: { sort_order: asc }
      ) {
        id
        image_url
        title
        description
      }
    }
  }
`;

const { result: bannerResult } = useQuery(
  GET_BANNERS,
  { slug: "article" },
  { fetchPolicy: "network-only" }
);

const bannerImages = ref([]);

watch(
  () => bannerResult.value?.HomepageBanner_pages,
  (newData) => {
    if (newData && newData.length > 0) {
      bannerImages.value = newData[0].banners.map((banner) => ({
        url: banner.image_url,
        alt: banner.title || "Page Banner",
        title: banner.title || "",
        description: banner.description || "",
      }));
    }
  },
  { immediate: true }
);

// ─── Article Detail ───────────────────────────────────────────────────────────
// ✅ แก้: ดึงจาก composable โดยส่ง uuid จาก route โดยตรง (ไม่ต้อง Number())
const { article, loading } = useArticleById(route.params.id);

// ─── Related Articles — ดึง list แล้ว filter เอาบทความอื่น 3 รายการ ──────────
const { articles: allArticles } = useArticles();

const relatedArticles = computed(() => {
  if (!article.value) return [];
  return allArticles.value.filter((a) => a.id !== article.value.id).slice(0, 3);
});

// ─── Methods ──────────────────────────────────────────────────────────────────
function goBack() {
  router.back();
}

function goToArticle(id) {
  router.push({ name: "ArticleDetail", params: { id } });
  window.scrollTo({ top: 0, behavior: "smooth" });
}
</script>

<style scoped>
.detail-page {
  background: #f5f8fa;
  min-height: 100vh;
  font-family: "Noto Sans Lao", "Phetsarath OT", sans-serif;
}

/* ─── Loading Spinner ────────────────────────────────────────────────────── */
.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e2e8f0;
  border-top-color: #ea2127;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ─── Article Container ──────────────────────────────────────────────────── */
.article-container {
  max-width: 860px;
  margin: 3rem auto 0;
  padding: 0 24px 80px;
  position: relative;
  z-index: 1;
}

/* ─── Back Button ────────────────────────────────────────────────────────── */
.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #344873;
  color: #fff;
  border: none;
  padding: 9px 20px;
  border-radius: 50px;
  font-family: "Noto Sans Lao", sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 28px;
  transition: background 0.25s ease, transform 0.25s ease;
}

.back-btn:hover {
  background: #ea2127;
  transform: translateX(-3px);
}

.arrow-icon {
  width: 1.1rem;
  height: 1.1rem;
  fill: #ffffff;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.read-more-btn:hover .arrow-icon {
  transform: translateX(3px);
  fill: #ea2127;
}

/* ─── Title ──────────────────────────────────────────────────────────────── */
.article-title {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  color: #344873;
  line-height: 1.4;
  margin: 0 0 20px;
}

/* ─── Meta Row ───────────────────────────────────────────────────────────── */
.article-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.meta-right {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.category-badge {
  background: #ea2127;
  color: #fff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 20px;
  letter-spacing: 0.04em;
}

.meta-text {
  font-size: 0.83rem;
  color: #6b7a99;
  display: flex;
  align-items: center;
  gap: 4px;
}

.meta-icon {
  width: 1.1rem;
  height: 1.1rem;
  fill: #373e4d;
  flex-shrink: 0;
}

/* ─── Content Blocks ─────────────────────────────────────────────────────── */
.article-content {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.content-paragraph {
  font-size: 1rem;
  line-height: 1.85;
  color: #344873;
  margin: 0 0 20px;
}

.content-paragraph a,
.content-lightparagraph a {
  color: #188dd5;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: opacity 0.2s ease;
}

.content-paragraph a:hover,
.content-lightparagraph a:hover {
  opacity: 0.75;
}

.content-lightparagraph {
  font-size: 1rem;
  line-height: 1.85;
  color: #188dd5;
  margin: 0 0 20px;
}

.content-bold-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #344873;
  margin: 28px 0 14px;
  padding-left: 14px;
  border-left: 4px solid #ea2127;
  line-height: 1.45;
}

.content-semibold-title {
  font-size: 1.1rem;
  font-weight: 500;
  color: #344873;
  margin: 0 0 14px;
  line-height: 1.85;
}

.content-bullet-list {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bullet-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.bullet-dot {
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #344873;
  margin-top: 8px;
}

.bullet-text {
  font-size: 1rem;
  line-height: 1.75;
  color: #344873;
}

.content-numbered-list {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.numbered-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.numbered-dot {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  color: #344873;
  font-size: 1rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.numbered-text {
  font-size: 1rem;
  line-height: 1.75;
  color: #344873;
}

.content-underline-paragraph {
  font-size: 1.1rem;
  line-height: 1.85;
  color: #344873;
  margin: 0 0 20px;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.content-image-wrapper {
  margin: 20px 0 28px;
  border-radius: 0.75rem;
  overflow: hidden;
  isolation: isolate;
  transform: translateZ(0);
}

.content-image-wrapper img {
  border-radius: 0.75rem;
  display: block;
  width: 100%;
  height: auto;
}

.content-image {
  width: 100%;
  height: auto;
  object-fit: cover;
  display: block;
}

.content-image-caption {
  font-size: 0.82rem;
  color: #6b7a99;
  text-align: center;
  margin: 0.75rem 0 0;
  font-style: italic;
}

/* ─── Related Articles ───────────────────────────────────────────────────── */
.related-section {
  margin-top: 64px;
  padding-top: 40px;
  border-top: 2px solid #e2e8f0;
}

.related-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #344873;
  margin: 0 0 24px;
  text-align: center;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.related-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid #e2e8f0;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.related-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(52, 72, 115, 0.12);
}

.related-image {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
}

.related-body {
  padding: 14px 16px 16px;
}

.related-badge {
  background: #ea2127;
  color: #fff;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 20px;
  display: inline-block;
  margin-bottom: 8px;
}

.related-card-title {
  font-size: 0.88rem;
  font-weight: 600;
  color: #344873;
  line-height: 1.5;
  margin: 0 0 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-meta {
  font-size: 0.75rem;
  color: #6b7a99;
}

/* ─── Not Found ──────────────────────────────────────────────────────────── */
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 24px;
  font-size: 1rem;
  color: #6b7a99;
}

/* ─── Responsive ─────────────────────────────────────────────────────────── */
@media (max-width: 768px) {
  .article-container {
    margin-top: 1.5rem;
    padding: 0 16px 60px;
  }
  .related-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .article-title {
    font-size: 1.4rem;
  }
}
</style>