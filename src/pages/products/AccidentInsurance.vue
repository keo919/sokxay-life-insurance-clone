<template>
  <div class="accident-page">
    <PageBanner
      :images="bannerImages"
      :auto-play-interval="5000"
      :show-indicators="true"
      :show-navigation="true"
    />

    <div class="health-page-container">
      <ProductNav />

      <div class="page-description">
        <p>
          ປະກັນຄຸ້ມຄອງອຸປະຕິເຫດ ຈາກໂຊກໄຊ ປະກັນຊີວິດ ຊ່ວຍແບ່ງເບົາຄ່າໃຊ້ຈ່າຍ
          ເມື່ອເກີດເຫດບໍ່ຄາດຄິດ ບໍ່ວ່າຈະເປັນຄ່າປິ່ນປົວຈາກອຸປະຕິເຫດ
          ຄ່າຊົດເຊີຍລາຍໄດ້, ມີຫຼາຍແບບແຜນໃຫ້ເລືອກ ຈ່າຍຫຼັກແສນ ຄຸ້ມຄອງຫຼັກຮ້ອຍລ້ານ
        </p>
      </div>

      <hr class="divider" />

      <!-- Loading State -->
      <div v-if="loading" class="loading-state">
        <div class="loading-spinner"></div>
        <p>ລໍຖ້າແປັບໜຶ່ງເດີ້...</p>
      </div>

      <!-- Product List -->
      <ProductList
        v-else-if="products.length > 0"
        :products="products"
        :route-name="routeName"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import PageBanner from "@/components/common/PageBanner.vue";
import ProductNav from "@/components/common/ProductNav.vue";
import ProductList from "@/components/Product/ProductList.vue";
import {
  accidentInsuranceProducts,
  loadAccidentInsuranceProducts,
} from "@/data/accidentInsurance.js";
import { watch } from "vue";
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

// Banner Images
// เพิ่ม Query execution
const { result: bannerResult } = useQuery(
  GET_BANNERS,
  { slug: "product-accident" }, // 👈 page_slug ของหน้านี้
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

const routeName = ref("accident-insurance-detail");
const loading = ref(true);
const products = ref([]);

onMounted(async () => {
  loading.value = true;

  await loadAccidentInsuranceProducts();

  if (accidentInsuranceProducts && accidentInsuranceProducts.length > 0) {
    products.value = [...accidentInsuranceProducts];
  }

  loading.value = false;
});
</script>

<style scoped>
.loading-state {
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

.accident-page {
  min-height: 100vh;
  background-color: #f5f8fa;
}

.health-page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: "Noto Sans Lao", sans-serif;
}

.page-description {
  text-align: center;
  margin: 1rem auto;
  color: #323d47;
  line-height: 1.6;
  font-size: 1.2rem;
}

.divider {
  border: 0;
  height: 1.5px;
  background: #d9d9d9;
  margin: 1rem auto;
  max-width: 100%;
}

/* Loading State */

.loading-state p {
  font-size: 1.1rem;
  font-weight: 500;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: #374d7a;
}

.empty-state p {
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.empty-subtext {
  font-size: 1rem;
  color: #718096;
  font-weight: 400;
}

/* Animation */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>