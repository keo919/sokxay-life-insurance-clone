<template>
  <div class="contact">
    <HomepageBanner
      :images="bannerImages"
      :auto-play-interval="5000"
      :show-indicators="true"
      :show-navigation="true"
    />

    <div class="contact-section-container">
      <!-- Contact Section -->
      <section class="contact-block" aria-labelledby="contact-title">
        <p id="contact-title" class="main-title">
          {{ contactData?.head_title || "" }}
        </p>

        <p
          class="description-text"
          v-html="
            contactData?.desc_title ||
            'ຕ້ອງການປຶກສາ ຫຼື ຄຳແນະນຳ <br /> ພວກເຮົາຍິນດີໃຫ້ບໍລິການ ພຽງແຕ່ທ່ານ ຕິດຕໍ່ຫາພວກເຮົາຜ່ານຊ່ອງທາງເຫຼົ່ານີ້'
          "
        ></p>

        <!-- Loading State -->
        <div v-if="loadingContact" class="loading-buttons">
          <div class="skeleton-button"></div>
          <div class="skeleton-button"></div>
        </div>

        <!-- Contact Buttons -->
        <div v-else-if="contactData" class="cta-buttons-wrapper">
          <!-- WhatsApp Button -->
          <a
            v-if="getWhatsAppNumbers(contactData.whatsapp_number).length > 0"
            :href="
              getWhatsAppLink(
                getWhatsAppNumbers(contactData.whatsapp_number)[0].content
              )
            "
            class="cta-btn phone-btn"
            aria-label="ໂທຫາພວກເຮົາທາງ WhatsApp"
          >
            <svg
              class="icon"
              enable-background="new 0 0 64 64"
              viewBox="0 0 64 64"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g id="guidlines" />
              <g id="FB" />
              <g id="ig" />
              <g id="yt" />
              <g id="twitter" />
              <g id="snapchat" />
              <g id="WA">
                <g>
                  <path
                    d="m5 59 12-3.3c4.3 2.7 9.5 4.3 15 4.3 15.5 0 28-12.5 28-28s-12.5-28-28-28-28 12.5-28 28c0 5.5 1.6 10.7 4.3 15z"
                    fill="#36bd49"
                    stroke="#fff"
                    stroke-miterlimit="10"
                    stroke-width="5"
                  />
                  <path
                    d="m45.9 39.6c-1.9 4-5.4 4.5-5.4 4.5-3 .6-6.8-.7-9.8-2.1-4.3-2-8-5.2-10.5-9.3-1.1-1.9-2.1-4.1-2.2-6.2 0 0-.4-3.5 3-6.3.3-.2.6-.3 1-.3h1.5c.6 0 1.2.4 1.4 1l2.3 5.6c.2.6.1 1.2-.3 1.7l-1.5 1.6c-.5.5-.5 1.2-.2 1.8.1.2.3.5.6.8 1.8 2.4 4.2 4.2 6.9 5.4.4.2.7.3 1 .4.7.2 1.3-.1 1.7-.6l1.2-1.8c.3-.5.9-.8 1.5-.7l6 .9c.6.1 1.1.6 1.3 1.2l.4 1.5c.2.2.2.6.1.9z"
                    fill="#fff"
                  />
                </g>
              </g>
              <g id="Pinterrest" />
              <g id="Layer_9" />
              <g id="Layer_10" />
              <g id="Layer_11" />
              <g id="Layer_12" />
              <g id="Layer_13" />
              <g id="Layer_14" />
              <g id="Layer_15" />
              <g id="Layer_16" />
              <g id="Layer_17" />
            </svg>
            <span>{{
              getWhatsAppNumbers(contactData.whatsapp_number)[0].content
            }}</span>
          </a>

          <!-- Facebook Button -->
          <a
            v-if="contactData.facebook_link"
            :href="contactData.facebook_link"
            target="_blank"
            rel="noopener noreferrer"
            class="cta-btn facebook-btn"
            aria-label="ໄປທີ່ເພດ Facebook ຂອງພວກເຮົາ"
          >
            <svg
              class="icon"
              enable-background="new 0 0 100 100"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g id="Layer_1" />
              <g id="Layer_2">
                <g>
                  <path
                    d="m50 2.5c-58.892 1.725-64.898 84.363-7.46 95h7.46 7.46c57.451-10.647 51.419-93.281-7.46-95z"
                    fill="#ffffff"
                  />
                  <path
                    d="m57.46 64.104h11.125l2.117-13.814h-13.242v-8.965c0-3.779 1.85-7.463 7.781-7.463h6.021v-11.761c-12.894-2.323-28.385-1.616-28.722 17.66v10.529h-12.123v13.814h12.123v33.396h7.46 7.46z"
                    fill="#1877f2"
                  />
                </g>
              </g>
            </svg>

            <span>{{
              contactData.facebook_name || "ບໍລິສັດ ໂຊກໄຊ ປະກັນຊີວິດ"
            }}</span>
          </a>
        </div>
      </section>

      <hr class="section-divider" />

      <!-- Hospital Network Section -->
      <section class="hospital-block" aria-labelledby="hospital-title">
        <p
          class="main-title"
          v-html="
            serviceData?.head_title ||
            'ໂຮງໝໍໃນເຄືອຂ່າຍ <br />ໂຮງໝໍລັດ ແລະ ໂຮງໝໍເອກະຊົນ'
          "
        ></p>

        <p class="description-text hospital-text">
          {{ serviceData?.desc_title || "" }}
        </p>

        <!-- Loading State -->
        <div v-if="loadingService" class="loading-buttons">
          <div class="skeleton-button"></div>
          <div class="skeleton-button"></div>
        </div>

        <!-- Download Buttons -->
        <div v-else-if="serviceData" class="download-buttons-wrapper">
          <a
            v-if="serviceData.link_la"
            :href="serviceData.link_la"
            class="download-btn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ດາວໂຫຼດບັນຊີໂຮງໝໍໃນລາວ"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              class="icon"
            >
              <path
                d="M480.57-317.35 260.78-536.57l59.92-59.34 117.78 118.34v-341.82h83.17v341.82l117.78-118.34 60.35 59.34-219.21 219.22ZM224.35-141.17q-33.5 0-58.34-24.84-24.84-24.84-24.84-58.34v-143h83.18v143h511.3v-143h83.74v143q0 33.52-25 58.35t-58.74 24.83h-511.3Z"
              />
            </svg>
            <span>{{ serviceData.name_link_la || "ໂຮງໝໍໃນລາວ" }}</span>
          </a>

          <a
            v-if="serviceData.link_th"
            :href="serviceData.link_th"
            class="download-btn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ດາວໂຫຼດບັນຊີໂຮງໝໍໃນປະເທດໄທ"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              class="icon"
            >
              <path
                d="M480.57-317.35 260.78-536.57l59.92-59.34 117.78 118.34v-341.82h83.17v341.82l117.78-118.34 60.35 59.34-219.21 219.22ZM224.35-141.17q-33.5 0-58.34-24.84-24.84-24.84-24.84-58.34v-143h83.18v143h511.3v-143h83.74v143q0 33.52-25 58.35t-58.74 24.83h-511.3Z"
              />
            </svg>
            <span>{{ serviceData.name_link_th || "ໂຮງໝໍໃນປະເທດໄທ" }}</span>
          </a>
        </div>
      </section>

      <hr class="section-divider" />

      <section class="page-header">
        <h1 class="main-title">ສຳນັກງານ ໂຊກໄຊ ປະກັນຊີວິດ</h1>
        <p class="description-text hospital-text">ຄົ້ນຫາສາຂາທີ່ໃກ້ທ່ານທີ່ສຸດ</p>
      </section>

      <OfficeContactCards />
    </div>
  </div>
</template>

<script setup>
import HomepageBanner from "@/components/common/PageBanner.vue";
import OfficeContactCards from "@/components/common/OfficeContactCards.vue";
import { ref, computed, watch } from "vue";
import { useQuery } from "@vue/apollo-composable";
import gql from "graphql-tag";

// Banner Images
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

// GraphQL Queries
const GET_SOCIAL_DATA = gql`
  query GetSocialData {
    Service_Social_Social(limit: 1) {
      id
      head_title
      desc_title
      whatsapp_number
      facebook_name
      facebook_link
    }
  }
`;

const GET_SERVICE_DATA = gql`
  query GetServiceData {
    Service_Social_Service(limit: 1) {
      id
      head_title
      desc_title
      name_link_la
      link_la
      name_link_th
      link_th
    }
  }
`;

// Banner Images
// เพิ่ม Query execution
const { result: bannerResult } = useQuery(
  GET_BANNERS,
  { slug: "contact-us" }, // 👈 page_slug ของหน้านี้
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

// Execute Queries
const { result: socialResult, loading: loadingContact } = useQuery(
  GET_SOCIAL_DATA,
  null,
  {
    fetchPolicy: "network-only",
  }
);

const { result: serviceResult, loading: loadingService } = useQuery(
  GET_SERVICE_DATA,
  null,
  {
    fetchPolicy: "network-only",
  }
);

// Computed Properties
const contactData = computed(() => {
  const data = socialResult.value?.Service_Social_Social?.[0];
  return data || null;
});

const serviceData = computed(() => {
  const data = serviceResult.value?.Service_Social_Service?.[0];
  return data || null;
});

// Helper Functions
const getWhatsAppNumbers = (whatsappData) => {
  if (!whatsappData) return [];

  // ถ้าเป็น string ให้ parse เป็น JSON
  if (typeof whatsappData === "string") {
    try {
      const parsed = JSON.parse(whatsappData);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Error parsing WhatsApp numbers:", error);
      return [];
    }
  }

  // ถ้าเป็น array อยู่แล้วให้ return เลย
  if (Array.isArray(whatsappData)) {
    return whatsappData;
  }

  return [];
};

const getWhatsAppLink = (phoneNumber) => {
  if (!phoneNumber) return "#";
  // ลบช่องว่างและเครื่องหมายพิเศษออก
  const cleanNumber = phoneNumber.replace(/\s/g, "");
  return `https://wa.me/856${cleanNumber.replace(/^0/, "")}`;
};
</script>

<style scoped>
.contact {
  min-height: 100vh;
  background-color: #f5f8fa;
}

.contact-section-container {
  max-width: 75rem;
  margin: 0 auto;
  padding: 2rem 1rem;
  text-align: center;
}

/* Typography */
.main-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: #344873;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.description-text {
  font-size: 1.2rem;
  color: #323d47;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.hospital-text {
  margin-bottom: 1.875rem;
}

/* CTA Buttons (Contact) */
.cta-buttons-wrapper {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.625rem;
  padding: 1rem 1.8rem;
  border-radius: 2rem;
  text-decoration: none;
  font-size: 1.125rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 0.25rem 0.5rem rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

.cta-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

.cta-btn:active {
  transform: translateY(0);
}

.cta-btn .icon {
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
}

.phone-btn {
  background-color: #36bd49;
  color: white;
}

.phone-btn:hover {
  background-color: #348a34;
}

.phone-btn:focus-visible {
  outline: none;
  border-color: #2e7d32;
  box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.3);
}

.facebook-btn {
  background-color: #1877f2;
  color: white;
}

.facebook-btn:hover {
  background-color: #1562c2;
}

.facebook-btn:focus-visible {
  outline: none;
  border-color: #0d4fa3;
  box-shadow: 0 0 0 3px rgba(24, 119, 242, 0.3);
}

/* Download Buttons (Hospital) */
.download-buttons-wrapper {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.download-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem 1.8rem;
  border-radius: 2rem;
  text-decoration: none;
  font-size: 1.125rem;
  font-weight: 600;
  transition: all 0.3s ease;
  background-color: white;
  color: #323d47;
  cursor: pointer;
  box-shadow: 0 0.25rem 0.5rem rgba(0, 0, 0, 0.1);
  fill: #323d47;
}

.download-btn .icon {
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
}

.download-btn:hover {
  background-color: #ea2127;
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 0.5rem 1rem rgba(234, 33, 39, 0.2);
  fill: #ffffff;
}

.download-btn:active {
  transform: translateY(0);
}

.download-btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(234, 33, 39, 0.3);
}

/* Loading Skeleton */
.loading-buttons {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.skeleton-button {
  width: 250px;
  height: 56px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 2rem;
}

@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

/* Section Divider */
.section-divider {
  border: none;
  height: 1.5px;
  background-color: #d9d9d9;
  margin: 2.5rem 0;
  width: 100%;
}

/* Responsive - Tablet */
@media (max-width: 64rem) {
  .contact-section-container {
    padding: 2.5rem 1rem;
  }

  .main-title {
    font-size: 2rem;
  }
}

/* Responsive - Mobile */
@media (max-width: 48rem) {
  .contact-section-container {
    padding: 2rem 1rem;
  }

  .main-title {
    font-size: 1.75rem;
    margin-bottom: 1.5rem;
  }

  .description-text {
    font-size: 1rem;
    margin-bottom: 2rem;
  }

  .cta-buttons-wrapper,
  .download-buttons-wrapper,
  .loading-buttons {
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  .cta-btn,
  .download-btn,
  .skeleton-button {
    width: 100%;
    max-width: 20rem;
    padding: 0.875rem 1.25rem;
    font-size: 1rem;
  }

  .section-divider {
    margin: 3rem 0;
  }
}

/* Responsive - Small Mobile */
@media (max-width: 30rem) {
  .main-title {
    font-size: 1.5rem;
  }

  .cta-btn,
  .download-btn {
    font-size: 0.95rem;
    padding: 0.75rem 1rem;
  }

  .cta-btn .icon,
  .download-btn .icon {
    width: 1.25rem;
    height: 1.25rem;
  }
}
</style>