<template>
  <div class="about-page">
    <HomepageBanner
      :images="bannerImages"
      :auto-play-interval="5000"
      :show-indicators="true"
      :show-navigation="true"
    />

    <div class="about-page-container">
      <!-- Loading State -->
      <div v-if="loadingAllDetails" class="loading-container">
        <div class="loading-spinner"></div>
        <p>ລໍຖ້າແປັບໜຶ່ງເດີ້...</p>
      </div>

      <!-- Content when loaded -->
      <template v-else-if="allDetails">
        <!-- Header Section -->
        <section class="page-header">
          <h1 class="main-title">{{ allDetails.main_title }}</h1>
          <p class="sub-title">{{ allDetails.sub_title }}</p>
          <p class="tagline">{{ allDetails.tagline }}</p>
        </section>

        <!-- Video Section -->
        <section class="video-section" aria-label="ວິດີໂອແນະນຳບໍລິສັດ">
          <div class="video-container">
            <div class="video-wrapper">
              <!-- Video Player (YouTube/Vimeo Embed) -->
              <div v-if="isVideoPlaying" class="video-player">
                <iframe
                  v-if="videoUrl"
                  :src="getEmbedUrl"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen
                  class="video-iframe"
                  title="ວິດີໂອແນະນຳ ໂຊກໄຊ ປະກັນຊີວິດ"
                ></iframe>
                <div v-else class="video-placeholder">
                  <p>ກຳລັງໂຫຼດວິດີໂອ...</p>
                </div>
              </div>

              <!-- Video Thumbnail with Play Button -->
              <div
                v-else
                class="video-thumbnail-wrapper"
                @click="handlePlayVideo"
                @keydown.enter="handlePlayVideo"
                @keydown.space.prevent="handlePlayVideo"
                tabindex="0"
                role="button"
                aria-label="ຫຼິ້ນວິດີໂອແນະນຳບໍລິສັດ"
              >
                <img
                  :src="videoThumbnail"
                  alt="ອາຄານສຳນັກງານ ໂຊກໄຊ ປະກັນຊີວິດ"
                  class="video-thumbnail"
                  @error="handleImageError"
                />
                <div class="play-button-overlay">
                  <div class="play-icon-wrapper">
                    <svg
                      class="play-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Content Section -->
        <section class="content-section">
          <div class="content-container">
            <!-- Company Introduction -->
            <div class="intro-block">
              <div class="intro-text">
                <p>{{ allDetails.intro_text }}</p>
                <p>{{ allDetails.intro_text2 }}</p>
              </div>
            </div>

            <!-- Vision & Mission -->
            <div class="vision-mission-block">
              <div class="vm-item">
                <h3 class="section-heading">
                  <span class="heading-icon"
                    ><svg
                      class="target-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path
                        d="M12 2C12.5523 2 13 2.44772 13 3C13 3.55228 12.5523 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 11.4477 20.4477 11 21 11C21.5523 11 22 11.4477 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM12 6C12.5523 6 13 6.44772 13 7C13 7.55228 12.5523 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16C14.2091 16 16 14.2091 16 12C16 11.4477 16.4477 11 17 11C17.5523 11 18 11.4477 18 12C18 15.3137 15.3137 18 12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6ZM18.5713 2.10059C18.8474 2.1006 19.0712 2.32449 19.0713 2.60059V4.42969C19.0716 4.70553 19.2954 4.92866 19.5713 4.92871H21.3994C21.6754 4.92871 21.8992 5.15275 21.8994 5.42871V6.34375L20.0107 8.23242C19.6358 8.60719 19.1268 8.81824 18.5967 8.81836H16.5967L12.707 12.707C12.3165 13.0974 11.6835 13.0975 11.293 12.707C10.9027 12.3165 10.9026 11.6834 11.293 11.293L15.1826 7.4043V5.4043C15.1826 4.87411 15.3928 4.36526 15.7676 3.99023L17.6572 2.10059H18.5713Z"
                      ></path></svg
                  ></span>
                  {{ allDetails.mission }}
                </h3>
                <div class="vm-content">
                  <ul v-if="missionList.length > 0" class="mission-list">
                    <li v-for="item in missionList" :key="item.id">
                      <span
                        v-if="item.icon"
                        class="mission-icon"
                        v-html="item.icon"
                      ></span>
                      {{ item.mission_list }}
                    </li>
                  </ul>
                </div>
              </div>
              <div class="vm-item">
                <h3 class="section-heading">
                  <span class="heading-icon"
                    ><svg
                      class="target-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path
                        d="M12 2C12.5523 2 13 2.44772 13 3C13 3.55228 12.5523 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 11.4477 20.4477 11 21 11C21.5523 11 22 11.4477 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM12 6C12.5523 6 13 6.44772 13 7C13 7.55228 12.5523 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16C14.2091 16 16 14.2091 16 12C16 11.4477 16.4477 11 17 11C17.5523 11 18 11.4477 18 12C18 15.3137 15.3137 18 12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6ZM18.5713 2.10059C18.8474 2.1006 19.0712 2.32449 19.0713 2.60059V4.42969C19.0716 4.70553 19.2954 4.92866 19.5713 4.92871H21.3994C21.6754 4.92871 21.8992 5.15275 21.8994 5.42871V6.34375L20.0107 8.23242C19.6358 8.60719 19.1268 8.81824 18.5967 8.81836H16.5967L12.707 12.707C12.3165 13.0974 11.6835 13.0975 11.293 12.707C10.9027 12.3165 10.9026 11.6834 11.293 11.293L15.1826 7.4043V5.4043C15.1826 4.87411 15.3928 4.36526 15.7676 3.99023L17.6572 2.10059H18.5713Z"
                      ></path>
                    </svg>
                  </span>
                  {{ allDetails.vission }}
                </h3>
                <div class="vm-content">
                  <p>{{ allDetails.vission_tittle }}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Accordion Section -->
        <section class="accordion-section" aria-label="ຂໍ້ມູນເພີ່ມເຕີມ">
          <div class="accordion-container">
            <article
              v-for="(item, index) in accordionItems"
              :key="item.id"
              class="accordion-item"
              :class="{ 'is-open': item.isOpen }"
            >
              <button
                class="accordion-header"
                @click="toggleAccordion(index)"
                :aria-expanded="item.isOpen"
                :aria-controls="`accordion-content-${item.id}`"
              >
                <span class="accordion-title">{{ item.tittle }}</span>
                <span class="icon-arrow" aria-hidden="true">
                  <svg
                    class="arrow-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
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
                  :id="`accordion-content-${item.id}`"
                  class="accordion-body"
                >
                  <div class="body-content">
                    <p>{{ item.content }}</p>
                    <!-- Slot for custom content -->
                    <slot :name="`content-${item.id}`"></slot>
                  </div>
                </div>
              </transition>
            </article>
          </div>
        </section>
      </template>
    </div>
  </div>
</template>

<script setup>
import HomepageBanner from "@/components/common/PageBanner.vue";
import { ref, computed, watch } from "vue";
import gql from "graphql-tag";
import { useQuery } from "@vue/apollo-composable";

// เพิ่ม Query HomepageBanner นี้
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

const GET_ALL_DETAILS = gql`
  query GetAllDetails {
    aboutPage_allDetails(order_by: { id: asc }) {
      id
      main_title
      sub_title
      tagline
      intro_text
      intro_text2
      mission
      vission
      vission_tittle
    }
  }
`;

const GET_ACCORDION_ITEMS = gql`
  query GetAccordionDetails {
    aboutPage_accordionItems(order_by: { id: asc }) {
      id
      tittle
      content
      isOpen
    }
  }
`;

const GET_MISSION_LIST = gql`
  query GetMissionList {
    aboutPage_missionList(order_by: { id: asc }) {
      id
      icon
      mission_list
    }
  }
`;

const GET_VIDEO = gql`
  query GetVideo {
    aboutPage_videoCompanyProfile(order_by: { id: asc }) {
      id
      videoLink
    }
  }
`;

// Execute Queries
const { result: allDetailsResult, loading: loadingAllDetails } = useQuery(
  GET_ALL_DETAILS,
  null,
  {
    fetchPolicy: "network-only",
  }
);

const { result: missionListResult } = useQuery(GET_MISSION_LIST, null, {
  fetchPolicy: "network-only",
});

const { result: accordionItemsResult } = useQuery(GET_ACCORDION_ITEMS, null, {
  fetchPolicy: "network-only",
});

const { result: videoResult } = useQuery(GET_VIDEO, null, {
  fetchPolicy: "network-only",
});

// Computed properties for data
const allDetails = computed(() => {
  const data = allDetailsResult.value?.aboutPage_allDetails;
  if (data && data.length > 0) {
    return data[0];
  }
  return null;
});

// Reactive data
const missionList = ref([]);
const accordionItems = ref([]);

// Watch for mission list changes
watch(
  () => missionListResult.value?.aboutPage_missionList,
  (newData) => {
    if (newData && newData.length > 0) {
      missionList.value = newData;
    }
  },
  { immediate: true }
);

// Watch for accordion items changes
watch(
  () => accordionItemsResult.value?.aboutPage_accordionItems,
  (newData) => {
    if (newData && newData.length > 0) {
      accordionItems.value = newData.map((item) => ({
        ...item,
        isOpen: false,
      }));
    }
  },
  { immediate: true }
);

// Watch for video changes
watch(
  () => videoResult.value?.aboutPage_videoCompanyProfile,
  (newData) => {
    if (newData && newData.length > 0) {
      videoUrl.value = newData[0].videoLink;
    }
  },
  { immediate: true }
);

// Banner Images
// เพิ่ม Query execution
const { result: bannerResult } = useQuery(
  GET_BANNERS,
  { slug: "about" }, // 👈 page_slug ของหน้านี้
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

// Video Settings
const isVideoPlaying = ref(false);
const videoUrl = ref("");
const videoThumbnail = ref(require("@/assets/building-thumb.png"));

// Computed property for embed URL
const getEmbedUrl = computed(() => {
  if (!videoUrl.value) return "";

  // YouTube
  if (
    videoUrl.value.includes("youtube.com") ||
    videoUrl.value.includes("youtu.be")
  ) {
    const videoId = videoUrl.value.includes("youtu.be")
      ? videoUrl.value.split("/").pop()
      : new URL(videoUrl.value).searchParams.get("v");
    return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  }

  // Vimeo
  if (videoUrl.value.includes("vimeo.com")) {
    const videoId = videoUrl.value.split("/").pop();
    return `https://player.vimeo.com/video/${videoId}?autoplay=1`;
  }

  return videoUrl.value;
});

// Methods
const handlePlayVideo = () => {
  if (!videoUrl.value) {
    console.warn("ກະລຸນາເພີ່ມ URL ວິດີໂອ");
    return;
  }
  isVideoPlaying.value = true;
};

const handleImageError = (event) => {
  event.target.src = require("@/assets/building-thumb.png");
};

const toggleAccordion = (index) => {
  accordionItems.value[index].isOpen = !accordionItems.value[index].isOpen;
};

// Accordion Animation Methods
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

/* Base Styles - Mobile First */
.about-page {
  background-color: #f5f8fa;
  min-height: 100vh;
}

.about-page-container {
  font-family: "Noto Sans Lao", sans-serif;
  padding-bottom: 2rem;
}

/* Header Section */
.page-header {
  text-align: center;
  padding: 2rem 1.25rem;
  background-color: #f5f8fa;
}

.page-header h1.main-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #344873;
  margin: 1.5rem 0;
  line-height: 1.5;
}

.page-header p.sub-title {
  font-size: 2.2rem;
  font-weight: 600;
  color: #ea2127;
  margin: 0.5rem 0;
  line-height: 1.5;
}

.page-header p.tagline {
  font-size: 2.2rem;
  color: #344873;
  margin: 0.5rem 0;
  line-height: 1.5;
}

/* Video Section */
.video-section {
  padding: 1, 5rem 0;
  background-color: #f5f8fa;
}

.video-container {
  max-width: 75rem;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.video-wrapper {
  position: relative;
  width: 100%;
  max-width: 56rem;
  margin: 0 auto;
  aspect-ratio: 16 / 9;
  background: #000;
  border-radius: 0.25rem;
  overflow: hidden;
}

.video-thumbnail-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  cursor: pointer;
  outline: none;
  transition: all 0.3s ease;
}

.video-thumbnail-wrapper:hover,
.video-thumbnail-wrapper:focus {
  transform: scale(1.02);
}

.video-thumbnail-wrapper:focus {
  box-shadow: 0 0 0 3px rgba(174, 174, 174, 0.3);
}

.video-thumbnail {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.play-button-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  transition: all 0.3s ease;
}

.video-thumbnail-wrapper:hover .play-button-overlay {
  transform: translate(-50%, -50%) scale(1.1);
}

.play-icon-wrapper {
  width: 4rem;
  height: 4rem;
  background: rgba(246, 24, 24, 0.808);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.play-icon {
  width: 1.5rem;
  height: 1.5rem;
  color: white;
  margin-left: 0.25rem;
}

.video-player {
  width: 100%;
  height: 100%;
}

.video-iframe {
  width: 100%;
  height: 100%;
}

.video-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: white;
}

/* Content Section */
.about-page-container .content-section {
  padding: 1rem 0rem;
  background-color: #f5f8fa;
}

.about-page-container .content-container {
  max-width: 75rem;
  margin: 0 auto;
  padding: 0 1.25rem;
}

.intro-block {
  margin-bottom: 2rem;
}

.intro-block .intro-text {
  padding: 1rem 2.5rem;
}

.intro-text p {
  font-size: 1rem;
  color: #323d47;
  line-height: 1.8;
  margin-bottom: 1rem;
  text-align: justify;
}

.intro-text p:last-child {
  margin-bottom: 0;
}

/* Vision & Mission */
.vision-mission-block {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.vision-mission-block .vm-item {
  padding: 0 2.5rem;
}

.section-heading {
  font-size: 1.5rem;
  font-weight: 700;
  color: #344873;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.heading-icon {
  font-size: 1.75rem;
}

.vm-content p {
  font-size: 1rem;
  color: #323d47;
  line-height: 1.8;
  text-align: justify;
}

.mission-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.mission-list li {
  font-size: 1rem;
  color: #323d47;
  line-height: 1.8;
  margin-bottom: 1rem;
  position: relative;
  text-align: justify;
}

.mission-list li:last-child {
  margin-bottom: 0;
}

/* Accordion Section */
.about-page-container .accordion-section {
  padding: 2rem 2.5rem;
}

.accordion-container {
  max-width: 75rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.accordion-item {
  background: white;
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.accordion-item.is-open {
  box-shadow: 0 4px 16px rgba(137, 137, 137, 0.12);
}

.accordion-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 1.5rem;
  background: white;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
  border-left: 4px solid transparent;
}

.accordion-item.is-open .accordion-header {
  background: #ffffff;
  border-left-color: #ea2127;
}

.accordion-header:hover {
  background: #ffffff;
}

.accordion-header:focus {
  outline: none;
}

.accordion-header:active {
  background: rgba(0, 0, 0, 0.04);
}

.accordion-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #344873;
  line-height: 1.4;
  flex: 1;
}

.accordion-body {
  will-change: height;
}

.target-icon {
  width: 2rem;
  height: 2rem;
  fill: #ea2127;
}

.icon-arrow {
  display: flex;
  align-items: center;
  margin-left: 1rem;
}

.arrow-icon {
  width: 1.5rem;
  height: 1.5rem;
  color: #ea2127;
  transition: transform 0.3s ease;
}

.accordion-item.is-open .arrow-icon {
  transform: rotate(90deg);
}

.accordion-body {
  overflow: hidden;
  transition: height 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.body-content {
  padding: 1.5rem;
  background: #ffffff;
  border-top: 1px solid #d9d9d9;
}

.body-content p {
  font-size: 1rem;
  color: #323232;
  line-height: 1.8;
  margin: 0;
  text-align: justify;
}

/* Accordion Animation */
.accordion-enter-active,
.accordion-leave-active {
  transition: height 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.accordion-enter-from,
.accordion-leave-to {
  height: 0 !important;
  opacity: 0;
}

/* Tablet */
@media (min-width: 48rem) {
  .page-header {
    padding: 3.5rem 2rem;
  }

  .main-title {
    font-size: 2.25rem;
  }

  .sub-title {
    font-size: 1.5rem;
  }

  .tagline {
    font-size: 1.125rem;
  }

  .video-section {
    padding: 3rem 0;
  }

  .play-icon-wrapper {
    width: 5rem;
    height: 5rem;
  }

  .play-icon {
    width: 2rem;
    height: 2rem;
  }

  .intro-text {
    padding: 2.5rem;
  }

  .intro-text p {
    font-size: 1.0625rem;
  }

  .vision-mission-block {
    gap: 2.5rem;
  }

  .vm-item {
    padding: 2.5rem;
  }

  .section-heading {
    font-size: 1.75rem;
  }

  .accordion-header {
    padding: 1.5rem 2rem;
  }

  .accordion-title {
    font-size: 1.25rem;
  }
}

/* Desktop */
@media (min-width: 64rem) {
  .main-title {
    font-size: 2.5rem;
  }

  .sub-title {
    font-size: 1.75rem;
  }

  .content-section,
  .accordion-section {
    padding: 4rem 0;
  }

  .vision-mission-block {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }

  .accordion-item:hover {
    transform: translateX(8px);
  }
}
</style>