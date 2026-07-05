<template>
  <div class="product-details">
    <!-- Hero Banner at Top -->
    <PageBanner
      :images="pageBannerImages"
      :auto-play-interval="5000"
      :show-indicators="true"
      :show-navigation="true"
    />

    <div v-if="product" class="insurance-container">
      <!-- Header Section -->
      <header class="header">
        <div class="header-content">
          <span class="top-badge">{{ product.top_badge }}</span>
          <h3 class="type-title">{{ product.Type_product }}</h3>
          <h1 class="main-title">{{ product.Name_product }}</h1>
        </div>

        <div class="sub-titles">
          <h2 class="title-primary">{{ product.title_primary }}</h2>
          <h3 class="title-secondary">{{ product.title_secondary }}</h3>
        </div>
        <hr class="divider" />

        <button
          class="btn-download"
          type="button"
          aria-label="ດາວໂຫຼດ Brochure"
          @click="handleDownload"
        >
          <svg
            class="icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
          >
            <path
              d="M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z"
            />
          </svg>
          <span>{{ product.download_brochure }}</span>
        </button>
      </header>

      <!-- Feature Cards Section -->
      <section class="feature-cards" aria-label="ຄຸນລັກສະນະຫຼັກ">
        <article
          v-for="feature in product.features"
          :key="feature.id"
          class="card-large"
        >
          <div class="icon-circle" role="img" :aria-label="feature.title">
            <img
              :src="feature.icon"
              :alt="feature.title"
              class="icon-wrapper"
            />
          </div>
          <h4>{{ feature.title }}</h4>
          <p v-html="feature.description"></p>
        </article>
      </section>

      <!-- Conditions Section -->
      <section class="conditions-section" aria-labelledby="conditions-heading">
        <h3 id="conditions-heading" class="section-heading">
          {{ product.conditions_heading }}
        </h3>

        <div class="conditions-grid">
          <article
            v-for="item in product.conditions"
            :key="item.id"
            class="condition-item"
          >
            <div class="icon-small" role="img" :aria-label="item.title">
              <img :src="item.icon2" :alt="item.title" class="condition-icon" />
            </div>

            <div class="text-content">
              <h5>{{ item.title }}</h5>
              <p>{{ item.description }}</p>
              <small v-if="item.note" class="note">{{ item.note }}</small>
            </div>
          </article>
        </div>
      </section>

      <!-- Benefits Detail Section -->
      <section
        class="benefits-detail-container"
        aria-labelledby="benefits-heading"
      >
        <header class="detail-header">
          <h2 id="benefits-heading" class="detail-main-title">
            {{ product.benefits_heading }}
          </h2>
        </header>

        <!-- Hero Banner -->
        <!-- ✅ แทนที่ด้วยโค้ดนี้ (เรียงแนวตั้ง) -->
        <div
          v-if="product.bannerImage && product.bannerImage.length > 0"
          class="banners-vertical"
        >
          <figure
            v-for="(banner, index) in product.bannerImage"
            :key="index"
            class="hero-banner"
          >
            <img
              :src="banner.src"
              :alt="banner.alt || product.Name_product"
              :width="banner.width || 1200"
              :height="banner.height || 450"
              class="banner-image"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        <div class="benefits-content">
          <h3 class="content-title">{{ product.content_title }}</h3>

          <article
            v-for="section in product.benefitSections"
            :key="section.id"
            class="benefit-group"
          >
            <h4 class="group-subtitle">{{ section.title }}</h4>
            <p v-if="section.intro" class="group-intro">{{ section.intro }}</p>

            <ul class="benefit-list">
              <li
                v-for="(item, index) in section.items"
                :key="`${section.id}-${index}`"
                class="benefit-list-item"
              >
                <span class="bullet" aria-hidden="true">•</span>
                <span class="item-text" v-html="item"></span>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <!-- Back Button (Optional) -->
      <!-- <div class="back-section">
        <button @click="goBack" class="btn-back" type="button">
          <svg
            class="back-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span>ກັບຄືນ</span>
        </button>
      </div>-->
    </div>

    <!-- Loading State -->
    <div v-else class="loading-state">
      <div class="loading-content">
        <div class="spinner"></div>
        <p class="loading-text">ລໍຖ້າແປັບໜຶ່ງເດີ້...</p>
      </div>
    </div>
    <InsuranceForm
      v-if="product"
      :product-id="product.slug"
      :product-name="product.Name_product"
    />
  </div>
</template>

<script setup>
import PageBanner from "@/components/common/PageBanner.vue";
import { ref, computed, watch, onMounted, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import InsuranceForm from "@/components/common/InsuranceForm.vue";

// Import data from different sources
import {
  lifeInsuranceProducts,
  loadLifeInsuranceProducts,
} from "@/data/lifeInsurance.js";
import {
  healthInsuranceProducts,
  loadHealthInsuranceProducts,
} from "@/data/healthInsurance.js";
import {
  accidentInsuranceProducts,
  loadAccidentInsuranceProducts,
} from "@/data/accidentInsurance.js";

// Router
const route = useRoute();
const router = useRouter();

// State
const product = ref(null);
const isLoading = ref(true);
const error = ref(null); // เพิ่มบรรทัดนี้

// Banner Images - Use product's banner image
// ✅ แก้เป็นแบบนี้ (วนทุกรูป)
const pageBannerImages = computed(() => {
  if (!product.value) {
    return [];
  }

  // ✅ ตรวจสอบว่า PageBanner เป็น array หรือไม่
  if (product.value.PageBanner) {
    // ถ้าเป็น array ให้ map ทุกรูป
    if (Array.isArray(product.value.PageBanner)) {
      return product.value.PageBanner.map((banner) => ({
        url: banner.src,
        alt: banner.alt || product.value.Name_product,
        title: banner.title || product.value.Name_product,
        description: banner.description || product.value.title_primary,
      }));
    }

    // ถ้าเป็น object เดียว (กรณี migrate จากโค้ดเก่า)
    return [
      {
        url: product.value.PageBanner.src,
        alt: product.value.PageBanner.alt || product.value.Name_product,
        title: product.value.PageBanner.title || product.value.Name_product,
        description:
          product.value.PageBanner.description || product.value.title_primary,
      },
    ];
  }

  // Fallback to product.image
  if (product.value.image) {
    return [
      {
        url: product.value.image,
        alt: product.value.Name_product,
        title: product.value.Name_product,
        description: product.value.title_primary,
      },
    ];
  }

  return [];
});

// Combine all products
const allProducts = computed(() => {
  return [
    ...lifeInsuranceProducts,
    ...healthInsuranceProducts,
    ...accidentInsuranceProducts,
  ];
});

// Methods
const loadProduct = async () => {
  isLoading.value = true;
  error.value = null; // Reset error

  try {
    const slug = route.params.slug;
    await loadAccidentInsuranceProducts();
    await loadLifeInsuranceProducts();
    await loadHealthInsuranceProducts();

    const foundProduct = allProducts.value.find((p) => p.slug === slug);

    if (foundProduct) {
      product.value = foundProduct;
    } else {
      error.value = "ບໍ່ພົບຂໍ້ມູນຜະລິດຕະພັນ";
      router.push({ name: "Home" });
    }
  } catch (err) {
    error.value = "ເກີດຂໍ້ຜິດພາດໃນການໂຫຼດຂໍ້ມູນ";
    console.error("Error loading product:", err);
  } finally {
    isLoading.value = false;
  }
};

const handleDownload = () => {
  // Implement download logic here

  // Example: Open PDF in new tab
  // window.open('/brochures/' + product.value?.slug + '.pdf', '_blank');

  // Or trigger download
  alert("ການດາວໂຫຼດຈະເລີ່ມໃນໄວໆນີ້...");
};

/*const goBack = () => {
  // Check if there's history to go back to
  if (window.history.length > 1) {
    router.back();
  } else {
    // Otherwise go to home
    router.push({ name: "Home" });
  }
};*/

// ✅ ฟังก์ชันตรวจสอบและกำหนด scroll behavior
const setupImageScroll = () => {
  nextTick(() => {
    const isMobile = window.innerWidth <= 768;

    // 🔹 ถ้าเป็นมือถือ ให้ทำงานกับรูปทั้งหมด (รวม .banners-vertical)
    // 🔹 ถ้าเป็น desktop ให้ข้ามรูปใน .banners-vertical
    const selector = isMobile
      ? ".hero-banner"
      : ".hero-banner:not(.banners-vertical .hero-banner)";

    const banners = document.querySelectorAll(selector);

    banners.forEach((banner) => {
      const img = banner.querySelector(".banner-image");
      if (!img) return;

      img.onload = () => {
        const containerWidth = banner.clientWidth;
        const containerHeight = banner.clientHeight;
        const imgWidth = img.naturalWidth;
        const imgHeight = img.naturalHeight;

        // คำนวณ aspect ratio
        const imgRatio = imgWidth / imgHeight;
        const containerRatio = containerWidth / containerHeight;

        // ลบ class เดิมทั้งหมด
        banner.classList.remove(
          "scroll-horizontal",
          "scroll-vertical",
          "scroll-none"
        );
        img.classList.remove("landscape", "portrait", "square");

        // 📱 บนมือถือ: ให้รูปใน .banners-vertical scroll ได้
        if (isMobile && banner.closest(".banners-vertical")) {
          // ตั้งความสูงคงที่สำหรับ scroll
          banner.style.height = "300px";
          banner.style.overflow = "auto";

          // กำหนด scroll direction ตาม aspect ratio
          if (imgRatio > containerRatio * 1.1) {
            banner.classList.add("scroll-horizontal");
            img.classList.add("landscape");
          } else if (imgRatio < containerRatio * 0.9) {
            banner.classList.add("scroll-vertical");
            img.classList.add("portrait");
          } else {
            banner.classList.add("scroll-none");
            img.classList.add("square");
          }
        }
        // 🖥️ บน desktop หรือรูปนอก .banners-vertical
        else {
          // รีเซ็ตความสูงเป็น auto สำหรับ desktop
          if (!isMobile && banner.closest(".banners-vertical")) {
            banner.style.height = "auto";
            banner.style.overflow = "visible";
          }

          // 🔲 รูปกว้าง (Landscape) - imgRatio > containerRatio
          if (imgRatio > containerRatio * 1.1) {
            banner.classList.add("scroll-horizontal");
            img.classList.add("landscape");
          }
          // 🔳 รูปสูง (Portrait) - imgRatio < containerRatio
          else if (imgRatio < containerRatio * 0.9) {
            banner.classList.add("scroll-vertical");
            img.classList.add("portrait");
          }
          // ⬜ รูปสี่เหลี่ยมจัตุรัส
          else {
            banner.classList.add("scroll-none");
            img.classList.add("square");
          }
        }
      };

      // ถ้ารูปโหลดเสร็จแล้ว
      if (img.complete) {
        img.onload();
      }
    });
  });
};

// Lifecycle Hooks
onMounted(async () => {
  await loadProduct();
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Setup image scroll after component mounted
  setTimeout(() => {
    setupImageScroll();
  }, 100);

  // Listen for window resize
  window.addEventListener("resize", setupImageScroll);
});

// Watch for route changes
watch(
  () => route.params.slug,
  async () => {
    await loadProduct();
    setTimeout(() => {
      setupImageScroll();
    }, 100);
  }
);
</script>

<style scoped>
/* ============================================================================
   GLOBAL STYLES & CONTAINER
   ============================================================================ */
.product-details {
  background-color: #f5f8fa;
  overflow-x: hidden;
}

.insurance-container {
  max-width: 75rem;
  margin: 0 auto;
  padding: 3.125rem 1.875rem;
  font-family: "Noto Sans Lao", -apple-system, BlinkMacSystemFont, "Segoe UI",
    Roboto, "Helvetica Neue", Arial, sans-serif;
  color: #344873;
}

/* ============================================================================
   HEADER SECTION
   ============================================================================ */
.header {
  margin-bottom: 3.75rem;
  text-align: center;
}

.header-content {
  position: relative;
  margin-bottom: 1.875rem;
}

.type-title {
  font-size: clamp(0.9375rem, 2vw, 1.0625rem);
  font-weight: 600;
  color: #e63946;
  text-transform: uppercase;
  letter-spacing: 0.0625rem;
  margin: 0 0 0.625rem 0;
}

.main-title {
  font-size: clamp(1.75rem, 4vw, 2.1875rem);
  font-weight: 700;
  color: #344873;
  margin: 0 0 1rem 0;
  line-height: 1.2;
}

.top-badge {
  display: block;
  width: fit-content;
  margin-left: 0;
  margin-right: auto;

  background: #fafafa;
  color: #323d47;
  padding: 0.5rem 1.5rem;
  border-radius: 1.5625rem;
  font-size: 0.875rem;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(209, 209, 209, 0.3);
  letter-spacing: 0.03125rem;
}

.sub-titles {
  margin-bottom: 1.875rem;
}

.title-primary {
  font-size: clamp(1.125rem, 2.5vw, 1.375rem);
  font-weight: 700;
  color: #344873;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
}

.title-secondary {
  font-size: clamp(0.9375rem, 2vw, 1.0625rem);
  font-weight: 500;
  color: #5a6c8f;
  margin: 0;
  line-height: 1.6;
}

.divider {
  border: none;
  border-top: 2px solid #e0e7f1;
  margin: 2.1875rem 0;
  opacity: 0.6;
}

/* ============================================================================
   DOWNLOAD BUTTON
   ============================================================================ */
.btn-download {
  margin-top: 2.1875rem;
  background: #ffffff;
  color: #323d47;
  border: 1px solid #e5e5e5;
  padding: 0.75rem 1.75rem;
  border-radius: 1.875rem;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 0.625rem;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 600;
  font-family: inherit;
  font-size: 1rem;
  transform: translateZ(0);
  will-change: transform, box-shadow;
}

.btn-download:hover {
  background: #ea2127;
  color: #ffffff;
  box-shadow: 0 0.25rem 0.625rem rgba(0, 0, 0, 0.05);
  transform: translateY(-0.125rem) translateZ(0);
}

.btn-download:active {
  transform: translateY(0) translateZ(0);
}

.btn-download .icon {
  width: 1.25rem;
  height: 1.25rem;
  fill: currentColor;
}

/* ============================================================================
   FEATURE CARDS SECTION
   ============================================================================ */
.feature-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(18.75rem, 1fr));
  gap: 2.5rem;
  margin-bottom: 3rem;
}

.card-large {
  text-align: center;
  padding: 2rem;
  border-radius: 8px;
}

.icon-circle {
  width: 10rem;
  height: 10rem;
  margin: 0 auto 1.5625rem;
  background: #ffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0.5rem 1.5625rem rgba(50, 61, 71, 0.08);
}

.icon-wrapper {
  width: auto;
  height: 6rem;
  fill: #ea2127;
}

.icon-wrapper :deep(svg) {
  width: 100%;
  height: 100%;
}

.card-large h4 {
  font-size: clamp(1.0625rem, 2.5vw, 1.1875rem);
  font-weight: 700;
  color: #344873;
  margin: 0 0 0.9375rem 0;
  line-height: 1.3;
}

.card-large p {
  font-size: 1rem;
  color: #344873;
  line-height: 1.6;
  margin: 0;
}

/* ============================================================================
   CONDITIONS SECTION
   ============================================================================ */
.conditions-section {
  border-top: 0.09375rem solid var(--border-light);
  padding-top: 3.75rem;
  content-visibility: auto;
  contain-intrinsic-size: auto 600px;
}

.section-heading {
  font-size: clamp(1.5rem, 4vw, 1.625rem);
  color: #323d47;
  font-weight: 700;
  margin-bottom: 2.8125rem;
  line-height: 1.2;
}

.conditions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(18.75rem, 1fr));
  gap: 2.1875rem;
}

.condition-item {
  display: flex;
  gap: 1.125rem;
  align-items: flex-start;
  color: #344873;
}

.icon-small {
  background: #ffffff;
  width: 3.375rem;
  height: 3.375rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  contain: paint;
  box-shadow: 0 0.5rem 1.5625rem rgba(50, 61, 71, 0.08);
}

.material-symbols-outlined {
  fill: #ea2127;
  width: 2rem;
  height: 2rem;
}

.material-symbols-outlined svg {
  width: 100%;
  height: 100%;
  fill: currentColor;
}

.text-content {
  flex: 1;
  min-width: 0;
}

.text-content h5 {
  font-size: 1rem;
  font-weight: 700;
  color: #344873;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
}

.text-content p {
  font-size: 1rem;
  color: #344873;
  margin: 0;
  line-height: 1.6;
}

.note {
  display: block;
  font-size: 0.75rem;
  color: #7a8ca8;
  font-style: italic;
  line-height: 1.5;
}
.condition-icon {
  width: 55%;
  height: 55%;
  object-fit: contain;
}

/* ============================================================================
   BENEFITS DETAIL SECTION
   ============================================================================ */
.benefits-detail-container {
  padding: 2.5rem 0;
  margin-top: 3.75rem;
  content-visibility: auto;
  contain-intrinsic-size: auto 1200px;
}

.detail-header {
  margin-bottom: 2.5rem;
}

.detail-main-title {
  font-size: clamp(1.5rem, 3vw, 1.75rem);
  font-weight: 700;
  color: #323d47;
  margin: 0;
  position: relative;
  line-height: 1.2;
}

/* ============================================================================
   HERO BANNER - IMPROVED IMAGE SUPPORT
   ============================================================================ */
.hero-banner {
  width: 100%;
  max-width: 100%;
  height: 28.125rem; /* 450px */
  overflow: hidden; /* ✅ เปลี่ยนเป็น hidden ก่อน จะถูกควบคุมด้วย JS */
  margin: 0 auto 3.125rem;
  position: relative;
  background: #f5f8fa;
  scroll-behavior: smooth;
  display: flex;
  align-items: center;
  justify-content: center;
  scrollbar-width: thin;
  scrollbar-color: rgba(52, 72, 115, 0.3) transparent;
  -webkit-overflow-scrolling: touch; /* สำคัญมากสำหรับ iOS/Mobile */
}

/* Scroll modes - จะถูกเพิ่มโดย JS */
.hero-banner.scroll-horizontal {
  overflow-x: auto;
  overflow-y: hidden;
  align-items: center;

  /* ✅ เพิ่มบรรทัดนี้เข้าไปครับ */
  justify-content: flex-start;
}

.hero-banner.scroll-vertical {
  overflow-x: hidden;
  overflow-y: auto;
  align-items: flex-start;
}

.hero-banner.scroll-none {
  overflow: hidden;
}

/* Scrollbar styling */
.hero-banner::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.hero-banner::-webkit-scrollbar-track {
  background: transparent;
}

.hero-banner::-webkit-scrollbar-thumb {
  background: rgba(52, 72, 115, 0.3);
  border-radius: 4px;
}

.hero-banner::-webkit-scrollbar-thumb:hover {
  background: rgba(52, 72, 115, 0.5);
}

/* ============================================================================
   BANNERS VERTICAL LAYOUT (แสดงรูปภาพต่อกันแนวตั้ง)
   ============================================================================ */
.banners-vertical {
  display: flex;
  flex-direction: column;
  gap: 0; /* ไม่มีช่องว่างระหว่างรูป ติดกันเลย */
  margin-bottom: 2rem;
  width: 100%;
}

.banners-vertical .hero-banner {
  width: 100%;
  height: auto; /* ให้ความสูงปรับตามเนื้อหา */
  margin-bottom: 0; /* ไม่ต้องมี margin */
  overflow: visible; /* ไม่ต้อง scroll */
  border-radius: 0; /* ไม่มีมุมโค้ง */
}

.banners-vertical .hero-banner:first-child {
  border-radius: 0.9375rem 0.9375rem 0 0; /* มุมโค้งแค่ด้านบน */
}

.banners-vertical .hero-banner:last-child {
  border-radius: 0 0 0.9375rem 0.9375rem; /* มุมโค้งแค่ด้านล่าง */
  margin-bottom: 2rem; /* เว้นระยะด้านล่าง */
}

/* ถ้ามีรูปเดียว ให้มีมุมโค้งทั้ง 4 มุม */
.banners-vertical .hero-banner:only-child {
  border-radius: 0.9375rem;
}

.banners-vertical .banner-image {
  width: 100%;
  height: auto; /* ให้ความสูงปรับตามสัดส่วนรูป */
  display: block; /* ลบช่องว่างด้านล่างของ inline element */
  object-fit: contain; /* แสดงรูปเต็มไม่ถูกครอบตัด */
}

/* Mobile: เปิดการ scroll สำหรับรูปใน .banners-vertical */
@media (max-width: 768px) {
  .banners-vertical {
    gap: 0;
  }

  /* 📱 บนมือถือ: ให้แต่ละรูปสามารถ scroll ได้ */
  .banners-vertical .hero-banner {
    height: 300px !important; /* กำหนดความสูงคงที่ */
    overflow: auto !important; /* เปิดการ scroll */
    position: relative;
  }

  .banners-vertical .banner-image {
    width: 100%;
    height: auto;
    min-height: 100%; /* ให้รูปสูงพอที่จะ scroll ได้ */
  }

  /* Scrollbar สำหรับมือถือ (ถ้าต้องการซ่อน) */
  .banners-vertical .hero-banner::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }

  .banners-vertical .hero-banner::-webkit-scrollbar-thumb {
    background: rgba(52, 72, 115, 0.3);
    border-radius: 2px;
  }
}

.banner-image {
  display: block;
  max-width: none; /* ไม่จำกัดความกว้าง */
  max-height: none; /* ไม่จำกัดความสูง */
  transform: translateZ(0);
  transition: transform 0.3s ease;
}

/* ✅ Class สำหรับรูปแต่ละประเภท */
.banner-image.landscape {
  height: 100%;
  width: auto;
  object-fit: cover;
  object-position: center center;
}

.banner-image.portrait {
  width: 100%;
  height: auto;
  object-fit: cover;
  object-position: center top;
}

.banner-image.square {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}

/* Hover effect - แต่ไม่ zoom ถ้ามี scroll */
.hero-banner.scroll-none:hover .banner-image {
  transform: scale(1.02);
}

.benefits-content {
  padding: 0 0.625rem;
}

.content-title {
  font-size: clamp(1.25rem, 3vw, 1.375rem);
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.2;
  color: #323d47;
}

.benefit-group {
  margin-bottom: 1.5rem;
}

.benefit-group:last-child {
  margin-bottom: 0;
}

.group-subtitle {
  font-size: clamp(1rem, 2.5vw, 1.0625rem);
  font-weight: 700;
  color: #344873;
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.group-intro {
  font-size: 0.9375rem;
  color: #344873;
  margin-bottom: 0.5rem;
  line-height: 1.6;
}

.benefit-list {
  list-style: none;
  padding-left: 0.3125rem;
  margin: 0;
}

.benefit-list-item {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 0.625rem;
  line-height: 1.6;
  align-items: baseline;
}

.benefit-list-item:last-child {
  margin-bottom: 0;
}

.bullet {
  color: #344873;
  font-size: 1.125rem;
  line-height: 1.4;
  flex-shrink: 0;
}

.item-text {
  font-size: 1rem;
  color: #344873;
  flex: 1;
  min-width: 0;
}

/* ============================================================================
   BACK SECTION
   ============================================================================ */
.back-section {
  text-align: center;
  margin-top: 3.75rem;
  padding-top: 2.5rem;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  background: rgba(52, 72, 115, 0.05);
  color: #344873;
  border: 2px solid #e0e7f1;
  padding: 0.875rem 1.875rem;
  border-radius: 1.5625rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-back:hover {
  background: #344873;
  color: #ffffff;
  border-color: #344873;
  box-shadow: 0 6px 16px rgba(52, 72, 115, 0.2);
}

.back-icon {
  width: 1.25rem;
  height: 1.25rem;
}

/* ============================================================================
   LOADING STATE
   ============================================================================ */
.loading-state {
  min-height: 100vh;
  background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-content {
  text-align: center;
}

.spinner {
  width: 4rem;
  height: 4rem;
  border: 4px solid #fee2e4;
  border-top-color: #e63946;
  border-radius: 50%;
  margin: 0 auto 1rem;
  animation: spin 1s linear infinite;
}

.loading-text {
  font-size: 1rem;
  color: #6b7280;
  margin: 0;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ============================================================================
   RESPONSIVE: TABLET (below 1024px)
   ============================================================================ */
@media (max-width: 1024px) {
  .hero-banner {
    height: 22rem;
  }

  .feature-cards {
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  }
}

/* ============================================================================
   RESPONSIVE: MOBILE
   ============================================================================ */
@media (max-width: 768px) {
  .insurance-container {
    padding: 2rem 1rem;
  }

  .header {
    margin-bottom: 3rem;
  }

  .feature-cards {
    gap: 2rem;
    margin-bottom: 4rem;
    grid-template-columns: 1fr;
  }

  .conditions-section {
    padding: 2.5rem 1.5rem;
  }

  .section-heading {
    margin-bottom: 2rem;
  }

  .conditions-grid {
    gap: 1.5rem;
    grid-template-columns: 1fr;
  }

  .benefits-detail-container {
    padding: 1.5rem 1rem;
    margin-top: 2.5rem;
  }

  .hero-banner {
    height: 18.75rem;
  }

  .benefit-group {
    margin-bottom: 1.75rem;
  }
}

/* ProductDetails.vue — เพิ่มใน @media mobile */
@media (max-width: 640px) {
  .insurance-container {
    padding: 2rem 1rem; /* ลด padding ซ้ายขวา */
  }
}
/* ============================================================================
   RESPONSIVE: SMALL MOBILE
   ============================================================================ */
@media (max-width: 480px) {
  .insurance-container {
    padding: 1.5rem 0.875rem;
  }

  .hero-banner {
    height: 18.75rem;
    margin-bottom: 2rem;
  }

  .btn-download {
    padding: 0.625rem 1.25rem;
    font-size: 0.9375rem;
  }

  .icon-circle {
    width: 7.5rem;
    height: 7.5rem;
  }

  .icon-wrapper {
    width: auto;
    height: 3.5rem;
  }
}

/* ============================================================================
   ACCESSIBILITY & PERFORMANCE
   ============================================================================ */

/* Print Styles */
@media print {
  .btn-download,
  .btn-back {
    display: none;
  }

  .insurance-container {
    max-width: 100%;
    padding: 0;
  }

  .hero-banner {
    page-break-inside: avoid;
    height: auto;
    overflow: visible;
  }

  .banner-image {
    width: 100%;
    height: auto;
  }

  .benefit-group {
    page-break-inside: avoid;
  }
}

/* Reduced Motion Support */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  .btn-download,
  .icon-circle {
    will-change: auto;
  }

  .hero-banner {
    scroll-behavior: auto !important;
  }
}

/* High Contrast Mode Support */
@media (prefers-contrast: high) {
  .top-badge {
    border: 1px solid currentColor;
  }

  .btn-download {
    border: 2px solid currentColor;
  }

  .icon-small {
    border: 1px solid currentColor;
  }

  .hero-banner {
    border: 2px solid currentColor;
  }
}
</style>