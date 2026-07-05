<template>
  <!-- ════════════════════════════════════════════════════════════════
       ArticlesList.vue
       ໜ້າສະແດງ card ບົດຄວາມ — Grid 3 columns + "ເພີ່ມເຕີມ" pagination
  ════════════════════════════════════════════════════════════════ -->
  <section class="articles-section">
    <!-- Section Header -->
    <div class="section-header">
      <h2 class="section-title">ບົດຄວາມທີ່ໜ້າສົນໃຈ</h2>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading-container">
      <div class="loading-spinner"></div>
      <p>ລໍຖ້າແປັບໜຶ່ງເດີ້...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-container">
      <p>ອຸ້ຍ! ເກີດຂໍ້ຜິດພາດ: {{ error.message }}</p>
    </div>

    <!-- Card Grid -->
    <template v-else>
      <div class="articles-grid">
        <article
          v-for="article in visibleArticles"
          :key="article.id"
          class="article-card"
          @click="goToDetail(article.id)"
        >
          <!-- Thumbnail with overlay badge -->
          <div class="card-image-wrapper">
            <img
              :src="article.cardImageCover"
              :alt="article.title"
              class="card-image"
              loading="lazy"
            />
            <!-- Category badge -->
            <span class="category-badge">{{ article.category }}</span>
          </div>

          <!-- Card Content -->
          <div class="card-body">
            <h3 class="card-title">{{ article.title }}</h3>
            <p class="card-excerpt">{{ article.excerpt }}</p>

            <!-- Footer: read-time + read-more link -->
            <div class="card-footer">
              <div class="card-meta">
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
                <span class="meta-text">{{ article.readTime }}</span>
              </div>
              <button
                class="read-more-btn"
                @click.stop="goToDetail(article.id)"
              >
                ອ່ານເພີ່ມເຕີມ
                <span class="arrow-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 -960 960 960"
                  >
                    <path
                      d="m560-240-56-58 142-142H160v-80h486L504-662l56-58 240 240-240 240Z"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </article>
      </div>

      <!-- Load-more button -->
      <div class="load-more-wrapper" v-if="hasMore">
        <button class="load-more-btn" @click="loadMore">
          <span class="chevron-icon"
            ><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960">
              <path
                d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"
              /></svg
          ></span>
          ເພີ່ມເຕີມ
        </button>
      </div>
    </template>
  </section>
</template>

<script setup>
// ✅ แก้: import จาก useArticles แทน articlesData.js
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useArticles } from "@/data/useArticles";

// ─── Router ────────────────────────────────────────────────────────────────
const router = useRouter();

// ✅ แก้: ดึงข้อมูลจาก composable
const { articles, loading, error } = useArticles();

// ─── State ─────────────────────────────────────────────────────────────────
const INITIAL_COUNT = 6;
const LOAD_MORE_COUNT = 3;
const displayCount = ref(INITIAL_COUNT);

// ─── Computed ───────────────────────────────────────────────────────────────
// ✅ แก้: อ้างถึง articles จาก composable (เป็น computed ref อยู่แล้ว)
const visibleArticles = computed(() =>
  articles.value.slice(0, displayCount.value)
);

const hasMore = computed(() => displayCount.value < articles.value.length);

// ─── Methods ────────────────────────────────────────────────────────────────
function loadMore() {
  displayCount.value = Math.min(
    displayCount.value + LOAD_MORE_COUNT,
    articles.value.length
  );
}

function goToDetail(id) {
  router.push({ name: "ArticleDetail", params: { id } });
}
</script>

<style scoped>
/* ─── CSS Variables ──────────────────────────────────────────────────────── */
:root {
  --color-primary: #344873;
  --color-accent: #ea2127;
  --color-bg: #f5f8fa;
  --color-white: #ffffff;
  --color-text: #1a2340;
  --color-text-muted: #6b7a99;
  --color-border: #e2e8f0;
  --radius-card: 16px;
  --shadow-card: 0 4px 20px rgba(52, 72, 115, 0.08);
  --shadow-card-hover: 0 12px 40px rgba(52, 72, 115, 0.18);
  --transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* ─── Section Wrapper ───────────────────────────────────────────────────── */
.articles-section {
  background-color: #f5f8fa;
  padding: 80px 24px;
  max-width: 1280px;
  margin: 0 auto;
}

/* ─── Loading / Error ────────────────────────────────────────────────────── */
.loading-container,
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  gap: 16px;
  color: #6b7a99;
  font-family: "Noto Sans Lao", sans-serif;
}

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

/* ─── Section Header ────────────────────────────────────────────────────── */
.section-header {
  text-align: center;
  margin-bottom: 56px;
}

.section-title {
  font-family: "Noto Sans Lao", "Phetsarath OT", sans-serif;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  color: #344873;
  letter-spacing: -0.01em;
  margin: 0 0 16px;
}

/* ─── Grid ──────────────────────────────────────────────────────────────── */
.articles-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

@media (max-width: 1024px) {
  .articles-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .articles-section {
    padding: 48px 16px;
  }
  .articles-grid {
    grid-template-columns: 1fr;
  }
}

/* ─── Card ──────────────────────────────────────────────────────────────── */
.article-card {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(52, 72, 115, 0.08);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.article-card:hover {
  transform: translateY(-0.75rem);
  box-shadow: 0 12px 40px rgba(52, 72, 115, 0.18);
}

/* ─── Card Image ────────────────────────────────────────────────────────── */
.card-image-wrapper {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 9;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
  background: #e2e8f0;
}

.article-card:hover .card-image {
  transform: scale(1.05);
}

.category-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: #ea2127;
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  letter-spacing: 0.04em;
  font-family: "Noto Sans Lao", sans-serif;
}

/* ─── Card Body ─────────────────────────────────────────────────────────── */
.card-body {
  padding: 22px 22px 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.card-title {
  font-family: "Noto Sans Lao", "Phetsarath OT", sans-serif;
  font-size: 1rem;
  font-weight: 700;
  color: #344873;
  line-height: 1.55;
  margin: 0 0 10px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-excerpt {
  font-family: "Noto Sans Lao", sans-serif;
  font-size: 0.875rem;
  color: #6b7a99;
  line-height: 1.65;
  margin: 0 0 16px;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ─── Card Footer ───────────────────────────────────────────────────────── */
.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px solid #e2e8f0;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 5px;
}

.meta-icon {
  width: 1.1rem;
  height: 1.1rem;
  fill: #373e4d;
  flex-shrink: 0;
}

.meta-text {
  font-family: "Noto Sans Lao", sans-serif;
  font-size: 0.78rem;
  color: #6b7a99;
}

.read-more-btn {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  font-family: "Noto Sans Lao", sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  color: #344873;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: color 0.3s ease;
}

.read-more-btn:hover {
  color: #ea2127;
}

.arrow-icon {
  width: 1.1rem;
  height: 1.1rem;
  fill: #344873;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.read-more-btn:hover .arrow-icon {
  transform: translateX(3px);
  fill: #ea2127;
}

/* ─── Load-More Button ──────────────────────────────────────────────────── */
.load-more-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 48px;
}

.load-more-btn {
  background: #ea2127;
  color: #ffffff;
  border: none;
  padding: 14px 40px;
  border-radius: 50px;
  font-family: "Noto Sans Lao", sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
  letter-spacing: 0.02em;
}

.load-more-btn:hover {
  background: #c71a1f;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(234, 33, 39, 0.35);
}

.chevron-icon {
  width: 1.5rem;
  height: 1.5rem;
  fill: #ffffff;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}
</style>