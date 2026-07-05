<template>
  <div class="health-page">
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
          ປະກັນຄຸ້ມຄອງສຸຂະພາບ ຈາກໂຊກໄຊ ປະກັນຊີວິດ ຊ່ວຍຈ່າຍຄ່າປິ່ນປົວແທນ
          ໃນຍາມເຈັບປ່ວຍ ນອນ ຫຼື ບໍ່ນອນ ໂຮງໝໍ ຄຸ້ມຄອງຄ່າຜ່າຕັດ ຄ່າຫ້ອງ ຄ່າຢາ ແລະ
          ຄ່າໃຊ້ຈ່າຍອື່ນໆ, ມີຫຼາຍແບບແຜນໃຫ້ເລືອກ ຄວາມຄຸ້ມຄອງຕັ້ງແຕ່ 100ລ້ານ ຫາ
          2ຕື້ກີບ ຄ່າຫ້ອງ ຄ່າຍາ ແລະ ຄ່າໃຊ້ຈ່າຍອື່ນໆ, ມີຫຼາຍແບບແຜນໃຫ້ເລືອກ
          ຄວາມຄຸ້ມຄອງຕັ້ງແຕ່ 100ລ້ານ ຫາ 2ຕື້ກີບ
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
import PageBanner from "@/components/common/PageBanner.vue";
import { ref, onMounted } from "vue";
import ProductNav from "@/components/common/ProductNav.vue";
import ProductList from "@/components/Product/ProductList.vue";
import {
  healthInsuranceProducts,
  loadHealthInsuranceProducts,
} from "@/data/healthInsurance.js";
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
  { slug: "product-health" }, // 👈 page_slug ของหน้านี้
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

const routeName = ref("health-insurance-detail"); // ⬅️ เพิ่มบรรทัดนี้
const loading = ref(true);
const products = ref([]);

onMounted(async () => {
  try {
    loading.value = true;

    await loadHealthInsuranceProducts();

    if (healthInsuranceProducts && healthInsuranceProducts.length > 0) {
      products.value = [...healthInsuranceProducts];
    }
  } catch (error) {
    console.error("Error:", error);
  } finally {
    loading.value = false;
  }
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
/* --- Layout หลัก --- */
.health-page {
  min-height: 100vh;
  background-color: #f5f8fa;
}
.health-page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: "Noto Sans Lao", sans-serif; /* แนะนำให้ใช้ Font ลาว */
}

/* --- Description Text --- */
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
</style>