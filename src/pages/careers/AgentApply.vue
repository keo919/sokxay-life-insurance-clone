<template>
  <div class="agent-apply">
    <HomepageBanner
      v-if="bannerImages.length > 0"
      :images="bannerImages"
      :auto-play-interval="5000"
      :show-indicators="true"
      :show-navigation="true"
    />

    <div class="benefits-container">
      <!-- Loading State for Main Title -->
      <div v-if="loadingMainTitle" class="loading-container">
        <div class="loading-spinner"></div>
        <p>ກຳລັງໂຫຼດຂໍ້ມູນ...</p>
      </div>

      <!-- Header Section -->
      <header v-else-if="mainTitle" class="benefits-header">
        <h1 class="main-title">{{ mainTitle.main_tittle }}</h1>
        <p class="sub-title">
          {{ mainTitle.sub_tittle }}
        </p>
        <hr class="section-divider" />

        <p class="heading-title">{{ mainTitle.heading_tittle }}</p>
      </header>

      <!-- Loading State for Benefits -->
      <div v-if="loadingBenefits" class="loading-container">
        <div class="loading-spinner"></div>
        <p>ກຳລັງໂຫຼດຂໍ້ມູນ...</p>
      </div>

      <!-- Benefits List -->
      <section
        v-else
        class="benefits-section"
        aria-label="ສິດທິປະໂຫຍດຕົວແທນຂາຍ"
      >
        <div class="benefits-list-wrapper">
          <article
            v-for="(item, index) in benefits"
            :key="item.id"
            class="benefit-item"
            :class="{ 'is-open': item.isOpen }"
          >
            <button
              class="item-header"
              @click="toggleAccordion(index)"
              :aria-expanded="item.isOpen"
              :aria-controls="`benefit-content-${item.id}`"
              :aria-label="`${item.head_tittle} - ${
                item.isOpen ? 'ປິດລາຍລະອຽດ' : 'ເປີດລາຍລະອຽດ'
              }`"
            >
              <span class="icon-check" aria-hidden="true">
                <span v-html="item.icon"></span>
              </span>

              <span class="item-title">{{ item.head_tittle }}</span>

              <span class="icon-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline
                    points="6 9 12 15 18 9"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
            </button>

            <transition
              name="accordion"
              @before-enter="onBeforeEnter"
              @enter="onEnter"
              @after-enter="onAfterEnter"
              @before-leave="onBeforeLeave"
              @leave="onLeave"
            >
              <div
                v-show="item.isOpen"
                :id="`benefit-content-${item.id}`"
                class="item-content"
                role="region"
              >
                <div class="content-text">
                  <p>{{ item.tittle }}</p>
                </div>
              </div>
            </transition>
          </article>
        </div>
      </section>

      <hr class="section-divider" />

      <!-- ✅ CTA Section - แก้ไขแล้ว -->
      <section v-if="mainTitle" class="cta-section">
        <h2 class="cta-title">
          {{ mainTitle?.contact_sect || "ຕິດຕໍ່ພວກເຮົາ" }}
        </h2>
      </section>

      <OfficeContactCards />
    </div>
  </div>
</template>

<script setup>
import HomepageBanner from "@/components/common/PageBanner.vue";
import OfficeContactCards from "@/components/common/OfficeContactCards.vue";
import { ref, watch, computed } from "vue";
import { useQuery } from "@vue/apollo-composable";
import gql from "graphql-tag";

// Banner Images - reactive state
// เพิ่ม Query นี้เข้าไป (ใช้ slug ว่า 'about' ตามที่เห็นในตาราง pages)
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

const GET_AGENT_BENEFITS = gql`
  query GetAgentBenefits {
    work_with_us_agent_benefits(order_by: { id: asc }) {
      id
      icon
      head_tittle
      tittle
    }
  }
`;

const GET_MAIN_TITLE = gql`
  query GetMainTitle {
    work_with_us_mainTittle(order_by: { id: asc }) {
      id
      main_tittle
      sub_tittle
      heading_tittle
      contact_sect
    }
  }
`;

// Execute Queries
const { result: mainTitleResult, loading: loadingMainTitle } = useQuery(
  GET_MAIN_TITLE,
  null,
  {
    fetchPolicy: "network-only",
  }
);

// eslint-disable-next-line no-unused-vars
const { result: benefitsResult, loading: loadingBenefits } = useQuery(
  GET_AGENT_BENEFITS,
  null,
  {
    fetchPolicy: "network-only",
  }
);

// Reactive benefits data
const benefits = ref([]);

// Computed property for main title
const mainTitle = computed(() => {
  const data = mainTitleResult.value?.work_with_us_mainTittle;
  if (data && data.length > 0) {
    return data[0];
  }
  return null;
});

// Banner Images
// เพิ่ม Query execution
const { result: bannerResult } = useQuery(
  GET_BANNERS,
  { slug: "agent-recruit" }, // 👈 page_slug ของหน้านี้
  { fetchPolicy: "network-only" }
);

// เปลี่ยน bannerImages จาก ref hardcode เป็น ref ว่างๆ
const bannerImages = ref([]);

// เพิ่ม watch ดึงข้อมูล banner
watch(
  () => bannerResult.value?.HomepageBanner_pages,
  (newData) => {
    if (newData && newData.length > 0) {
      const rawBanners = newData[0].banners;
      bannerImages.value = rawBanners.map((banner) => ({
        url: banner.image_url,
        alt: banner.title || "Page Banner",
        title: banner.title || "",
        description: banner.description || "",
      }));
    }
  },
  { immediate: true }
);

// Watch for data changes and update benefits
watch(
  () => benefitsResult.value?.work_with_us_agent_benefits,
  (newData) => {
    if (newData && newData.length > 0) {
      benefits.value = newData.map((item) => ({
        ...item,
        isOpen: false,
      }));
    }
  },
  { immediate: true }
);

// Methods
const toggleAccordion = (index) => {
  benefits.value[index].isOpen = !benefits.value[index].isOpen;
};

// Smooth Accordion Animation Methods
const onBeforeEnter = (el) => {
  el.style.height = "0";
  el.style.opacity = "0";
  el.style.overflow = "hidden";
};

const onEnter = (el) => {
  requestAnimationFrame(() => {
    el.style.height = el.scrollHeight + "px";
    el.style.opacity = "1";
  });
};

const onAfterEnter = (el) => {
  el.style.height = "auto";
  el.style.overflow = "";
};

const onBeforeLeave = (el) => {
  el.style.height = el.scrollHeight + "px";
  el.style.overflow = "hidden";
};

const onLeave = (el) => {
  requestAnimationFrame(() => {
    el.style.height = "0";
    el.style.opacity = "0";
  });
};
</script>

<style scoped>
/* Loading State */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  min-height: 300px;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #ea2127;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* Icon styling for SVG from database */
.icon-check svg {
  width: 24px;
  height: 24px;
}

/* Base Styles */
.agent-apply {
  min-height: 100vh;
  background: #f5f8fa;
}

.benefits-container {
  max-width: 75rem;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: "Noto Sans Lao", sans-serif;
}

/* Header Section */
.benefits-container .benefits-header {
  text-align: center;
  margin-bottom: 2rem;
}

.main-title {
  font-size: 2rem;
  font-weight: 700;
  color: #344873;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.sub-title {
  font-size: 1.125rem;
  color: #323d47;
  max-width: 48rem;
  margin: 0 auto 2rem;
  line-height: 1.7;
}

.heading-title {
  font-size: 2rem;
  font-weight: 600;
  color: #344873;
  margin: 0;
}

/* Benefits Section */
.benefits-section {
  margin-bottom: 3rem;
}

.benefits-list-wrapper {
  max-width: 56rem;
  margin: 0 auto;
  overflow: hidden;
}

.benefit-item {
  border-bottom: 2px solid #323d4715;
  transition: all 0.3s ease;
}

.benefit-item:last-child {
  border-bottom: none;
}

.benefit-item.is-open {
  background: #ffffff00;
}
.benefit-item.is-open p {
  padding: 0.5rem 0;
}
.item-header {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.benefit-item.is-open .item-header {
  background: #ffffff00;
}

.icon-check {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  color: #22c55e;
}

.icon-check svg {
  width: 2rem;
  height: 2rem;
}

.item-title {
  font-size: 1.0625rem;
  font-weight: 600;
  color: #323d47;
  flex: 1;
  line-height: 1.5;
}

.icon-arrow {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  color: #323d47;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transform: rotate(-90deg);
}

.icon-arrow svg {
  width: 1.5rem;
  height: 1.5rem;
}

.benefit-item.is-open .icon-arrow {
  transform: rotate(0deg);
}

/* Accordion Content */
.item-content {
  overflow: hidden;
  transition: height 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.content-text {
  padding: 0 1rem 1rem 2rem;
}

.content-text p {
  font-size: 1rem;
  color: #473232;
  line-height: 1.7;
  margin: 0;
}

/* Section Divider */
.section-divider {
  border: none;
  height: 2px;
  background: #323d4715;
  margin: 3rem 0;
}

/* CTA Section */
.cta-section {
  text-align: center;
  margin: 3rem 0 2rem;
}

.cta-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #344873;
  line-height: 1.4;
  max-width: 48rem;
  margin: 0 auto;
}

/* Tablet */
@media (min-width: 48rem) {
  .benefits-container {
    padding: 3rem 2rem;
  }

  .main-title {
    font-size: 2.5rem;
  }

  .sub-title {
    font-size: 1.25rem;
  }

  .section-heading h2 {
    font-size: 1.5rem;
  }

  .item-header {
    padding: 1.5rem 2rem;
  }

  .item-title {
    font-size: 1.125rem;
  }

  .content-text {
    padding: 0 2rem 2rem 5.5rem;
  }

  .content-text p {
    font-size: 1.0625rem;
  }

  .cta-title {
    font-size: 2rem;
  }
}

/* Desktop */
@media (min-width: 64rem) {
  .benefits-container {
    padding: 4rem 2rem;
  }

  .main-title {
    font-size: 2.75rem;
  }

  .benefits-header {
    margin-bottom: 4rem;
  }

  .benefit-item:hover {
    transform: translateX(8px);
  }

  .cta-title {
    font-size: 2.25rem;
  }
}

/* Small Mobile */
@media (max-width: 30rem) {
  .main-title {
    font-size: 1.5rem;
  }

  .sub-title {
    font-size: 1rem;
  }

  .section-heading {
    padding: 1rem 1.5rem;
  }

  .section-heading h2 {
    font-size: 1rem;
  }

  .item-header {
    padding: 1rem 1.25rem;
    gap: 0.75rem;
  }

  .item-title {
    font-size: 0.9375rem;
  }

  .content-text {
    padding: 0 1.25rem 1.25rem 3.5rem;
  }

  .content-text p {
    font-size: 0.9375rem;
  }

  .cta-title {
    font-size: 1.5rem;
  }
}
</style>
