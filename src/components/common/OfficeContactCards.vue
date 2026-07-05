<template>
  <div class="office-locations-container">
    <!-- Loading State -->
    <div v-if="loading" class="loading-grid">
      <div v-for="n in 5" :key="n" class="skeleton-card">
        <div class="skeleton-image"></div>
        <div class="skeleton-content">
          <div class="skeleton-title"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-button"></div>
        </div>
      </div>
    </div>

    <!-- Office Grid -->
    <div
      v-else-if="sortedOffices && sortedOffices.length > 0"
      class="office-grid"
    >
      <article
        v-for="office in sortedOffices"
        :key="office.id"
        class="office-card"
        :aria-label="`ຂໍ້ມູນ ${office.branch_name}`"
      >
        <div class="card-image-wrapper">
          <img
            :src="office.office_image || fallbackImage"
            :alt="`ຮູບພາບສາຂາ ${office.branch_name}`"
            class="office-image"
            loading="lazy"
            @error="handleImageError"
          />
          <div class="image-overlay">
            <span class="branch-badge">{{
              getBranchType(office.branch_badge)
            }}</span>
          </div>
        </div>

        <div class="card-content">
          <h2 class="branch-name">{{ office.branch_name }}</h2>

          <div class="info-section">
            <!-- Phone Numbers -->
            <div
              class="contact-info phone-info"
              v-if="getPhoneNumbers(office.phone_number).length > 0"
            >
              <svg
                class="icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 -960 960 960"
              >
                <path
                  d="M798.48-111.87q-126.44 0-249.87-55.1-123.44-55.1-224.87-156.29Q222.3-424.7 167.21-548.25q-55.1-123.55-55.1-249.99 0-21.35 14.15-35.62 14.15-14.27 35.5-14.27h161.76q19.5 0 33.37 11.53 13.87 11.53 17.31 29.56l25.76 134.97q2.95 19.59-.88 33.22-3.84 13.63-14.71 23.78l-98.44 96.09q19.05 34.37 45.11 66.96 26.07 32.59 58.11 63.63 29.81 29.8 61.42 54.63 31.6 24.83 66.26 44.91l95.67-94.95q11.63-11.4 28.52-16.37 16.89-4.98 34.48-2.03l131.54 27.29q19.03 5.43 30.06 18.44 11.03 13.01 11.03 31.04v163.67q0 21.35-14.27 35.62-14.27 14.27-35.38 14.27Z"
                />
              </svg>
              <div class="info-text">
                <a
                  v-for="(phoneObj, index) in getPhoneNumbers(
                    office.phone_number
                  )"
                  :key="index"
                  :href="`tel:${phoneObj.phone.replace(/\s/g, '')}`"
                  class="phone-link"
                >
                  {{ phoneObj.phone }}
                </a>
              </div>
            </div>

            <!-- Opening Hours -->
            <div class="contact-info hours-info" v-if="office.opening_house">
              <svg
                class="icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 -960 960 960"
              >
                <path
                  d="m608.41-290.57 61.5-61.02-146.32-146.32V-678.8h-87.18v216.13l172 172.1ZM480-71.87q-84.91 0-159.34-32.12-74.44-32.12-129.5-87.17-55.05-55.06-87.17-129.5Q71.87-395.09 71.87-480t32.12-159.34q32.12-74.44 87.17-129.5 55.06-55.05 129.5-87.17 74.43-32.12 159.34-32.12t159.34 32.12q74.44 32.12 129.5 87.17 55.05 55.06 87.17 129.5 32.12 74.43 32.12 159.34t-32.12 159.34q-32.12 74.44-87.17 129.5-55.06 55.05-129.5 87.17Q564.91-71.87 480-71.87Z"
                />
              </svg>
              <span class="info-text">{{ office.opening_house }}</span>
            </div>

            <!-- Address -->
            <div class="contact-info address-info" v-if="office.location">
              <svg
                class="icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 -960 960 960"
              >
                <path
                  d="M480-477.61q34.2 0 58.29-24.1 24.1-24.09 24.1-58.29t-24.1-58.29q-24.09-24.1-58.29-24.1t-58.29 24.1q-24.1 24.09-24.1 58.29t24.1 58.29q24.09 24.1 58.29 24.1Zm0 405.74Q315.17-211.26 233.52-329.36q-81.65-118.1-81.65-223.6 0-153.28 98.95-244.22 98.95-90.95 229.18-90.95 130.23 0 229.18 90.95 98.95 90.94 98.95 244.22 0 105.5-81.65 223.6T480-71.87Z"
                />
              </svg>
              <span class="info-text">{{ office.location }}</span>
            </div>
          </div>

          <!-- Map Link -->
          <a
            v-if="office.link_google_map && office.link_google_map !== '#'"
            :href="office.link_google_map"
            target="_blank"
            rel="noopener noreferrer"
            class="map-link"
            :aria-label="`ເປີດແຜນທີ່ສາຂາ ${office.branch_name}`"
          >
            <span>ເບິ່ງແຜນທີ່</span>
            <svg
              class="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </article>
    </div>

    <!-- No Data -->
    <div v-else class="no-data">
      <svg
        class="no-data-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>
      <p>ບໍ່ມີຂໍ້ມູນສຳນັກງານ</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useQuery } from "@vue/apollo-composable";
import gql from "graphql-tag";

// Fallback Image
const fallbackImage =
  "https://sokxaylifeinsurance.com/images/branch-image/VTE.jpg";

// GraphQL Query
// เนื่องจาก table อยู่ใน schema "contact"
// Hasura จะสร้าง GraphQL query name เป็น: contact_detail_contact
const GET_OFFICES = gql`
  query GetOffices {
    contact_detail_contact(order_by: { id: asc }) {
      id
      office_image
      branch_badge
      branch_name
      phone_number
      opening_house
      location
      link_google_map
      number
    }
  }
`;

// Execute Query
const { result, loading, error } = useQuery(GET_OFFICES, null, {
  fetchPolicy: "network-only", // บังคับให้ดึงข้อมูลใหม่ทุกครั้ง ไม่ใช้ cache
});

// Computed
const offices = computed(() => result.value?.contact_detail_contact || []);

const sortedOffices = computed(() => {
  if (!offices.value || offices.value.length === 0) return [];

  // สร้าง array ใหม่และเรียงตาม number จากน้อยไปมาก (1, 2, 3, 4, 5)
  return [...offices.value].sort((a, b) => {
    const numA = a.number || 999; // ถ้าไม่มี number ให้เอาไปไว้ท้ายสุด
    const numB = b.number || 999;
    return numA - numB;
  });
});

// Debug: แสดง error ถ้ามี
if (error.value) {
  console.error("GraphQL Error:", error.value);
}

// Helper Functions
const getPhoneNumbers = (phoneNumberData) => {
  // ตรวจสอบว่ามีข้อมูลหรือไม่
  if (!phoneNumberData) return [];

  // ถ้าเป็น string ให้ parse เป็น JSON
  if (typeof phoneNumberData === "string") {
    try {
      const parsed = JSON.parse(phoneNumberData);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Error parsing phone numbers:", error);
      return [];
    }
  }

  // ถ้าเป็น array อยู่แล้วให้ return เลย
  if (Array.isArray(phoneNumberData)) {
    return phoneNumberData;
  }

  return [];
};

const getBranchType = (branchBadge) => {
  // ใช้ค่าจาก branch_badge ใน database โดยตรง
  return branchBadge || "ສາຂາ";
};

const handleImageError = (event) => {
  event.target.src = fallbackImage;
};
</script>

<style scoped>
/* Container */
.office-locations-container {
  max-width: 75rem;
  margin: 0 auto;
  padding: 1rem 0;
  background: #f5f8fa;
  min-height: 80vh;
}

/* Grid */
.office-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(22rem, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

/* Card */
.office-card {
  background: white;
  border-radius: 1.25rem;
  overflow: hidden;
  box-shadow: 0 0.625rem 0.9375rem -0.1875rem rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.office-card:hover {
  transform: translateY(-0.75rem);
  box-shadow: 0 1.25rem 1.5625rem -0.3125rem rgba(0, 0, 0, 0.1);
}

/* Image Section */
.card-image-wrapper {
  position: relative;
  width: 100%;
  height: 14rem;
  overflow: hidden;
  background: linear-gradient(135deg, #ea2127 0%, #c91c22 100%);
}

.office-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.office-card:hover .office-image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 1rem;
  right: 1rem;
}

.branch-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.95);
  color: #ea2127;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* Content */
.card-content {
  padding: 0 1.5rem 1.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.branch-name {
  font-size: 1.4rem;
  font-weight: 700;
  color: #344873;
  margin-bottom: 1.25rem;
  margin-top: 0.5rem;
  line-height: 1.3;
}

/* Info Section */
.info-section {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 0.5rem;
}

.contact-info {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  color: #323d47;
  font-size: 1.1rem;
  line-height: 1.6;
}

.contact-info .icon {
  flex-shrink: 0;
  width: 1.4rem;
  height: 1.4rem;
  margin-top: 0.1rem;
  color: #ea2127;
  fill: #ea2127;
}

.info-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  text-align: left;
}

.phone-link {
  color: #ea2127;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: 600;
  transition: all 0.2s ease;
}

.phone-link:hover {
  color: #c91c22;
  text-decoration: underline;
}

/* Map Link */
.map-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #ea2127 0%, #c91c22 100%);
  color: white;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.2rem;
  border-radius: 2rem;
  transition: all 0.3s ease;
  margin-top: auto;
}

.map-link:hover {
  background: linear-gradient(135deg, #c91c22 0%, #a01419 100%);
  transform: translateY(-2px);
}

.map-link:active {
  transform: translateY(0);
}

.map-link .icon {
  width: 1.125rem;
  height: 1.125rem;
  color: white;
  fill: none;
}

/* Loading Skeleton */
.loading-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(22rem, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.skeleton-card {
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.skeleton-image {
  width: 100%;
  height: 14rem;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

.skeleton-content {
  padding: 1.5rem;
}

.skeleton-title {
  height: 1.5rem;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
}

.skeleton-line {
  height: 1rem;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 0.5rem;
  margin-bottom: 0.75rem;
}

.skeleton-button {
  height: 2.5rem;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 2rem;
  margin-top: 1rem;
}

@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

/* No Data */
.no-data {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 80px 20px;
  color: #718096;
}

.no-data-icon {
  width: 80px;
  height: 80px;
  color: #cbd5e0;
  margin-bottom: 20px;
  stroke-width: 1.5;
}

.no-data p {
  font-size: 1.2rem;
}

/* Responsive - Large Desktop */
@media (min-width: 90rem) {
  .office-grid,
  .loading-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Responsive - Tablet */
@media (max-width: 64rem) {
  .office-grid,
  .loading-grid {
    gap: 1.5rem;
  }
}

/* Responsive - Mobile */
@media (max-width: 48rem) {
  .office-locations-container {
    padding: 2rem 1rem;
  }

  .office-grid,
  .loading-grid {
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }

  .card-image-wrapper,
  .skeleton-image {
    height: 12rem;
  }

  .branch-name {
    font-size: 1.25rem;
  }

  .contact-info {
    font-size: 0.875rem;
  }

  .phone-link {
    font-size: 1.25rem;
  }

  .map-link {
    padding: 0.625rem 1.25rem;
    font-size: 0.875rem;
  }
}

@media (max-width: 36rem) {
  .office-grid,
  .loading-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>