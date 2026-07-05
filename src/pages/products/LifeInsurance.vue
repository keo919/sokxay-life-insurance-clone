<template>
  <div class="Life-page">
    <PageBanner
      :images="bannerImages"
      :auto-play-interval="5000"
      :show-indicators="true"
      :show-navigation="true"
    />

    <div class="life-page-container">
      <ProductNav />

      <div class="page-description">
        <p>
          ປະກັນຄຸ້ມຄອງຊີວິດ ຈາກໂຊກໄຊ ປະກັນຊີວິດ ສ້າງຫຼັກປະກັນໃຫ້ຄອບຄົວ ແລະ
          ຄົນທີ່ເຮົາຮັກ, ການອອມເງິນຜ່ານປະກັນຊີວິດ ຜົນຕອບແທນສູງໄລຍະສັ້ນ
          ຮັບປະກັນຕັ້ງແຕ່ອາຍຸ 30ວັນ ຈົນເຖິງ ອາຍຸ75ປີ ແລະ ຄຸ້ມຄອງຈົນເຖິງ ອາຍຸ
          90ປີ, ສາມາດເຮັດປະກັນໄດ້ງ່າຍ ບໍ່ຕ້ອງຕອບຄຳຖາມ ຫຼື ກວດສຸຂະພາບ
        </p>
      </div>
      <hr class="divider" />

      <!-- Loading State -->
      <div v-if="loading" class="loading-state">
        <div class="loading-spinner"></div>
        <p>ລໍຖ້າແປັບໜຶ່ງເດີ້...</p>
      </div>

      <!-- Product List -->
      <ProductList v-else :products="products" :route-name="routeName" />
    </div>
  </div>
</template>

<script setup>
import PageBanner from "@/components/common/PageBanner.vue";
import { ref, onMounted } from "vue";
import ProductNav from "@/components/common/ProductNav.vue";
import ProductList from "@/components/Product/ProductList.vue";
import { loadLifeInsuranceProducts } from "@/data/lifeInsurance.js";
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
  { slug: "product-life" }, // 👈 page_slug ของหน้านี้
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

const routeName = ref("life-insurance-detail");
const loading = ref(true);
const products = ref([]);

onMounted(async () => {
  try {
    loading.value = true;

    const data = await loadLifeInsuranceProducts();

    if (data && Array.isArray(data) && data.length > 0) {
      products.value = [...data];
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
.Life-page {
  min-height: 100vh;
  background-color: #f5f8fa;
}
.life-page-container {
  max-width: 1200px; /* กำหนดความกว้างสูงสุด */
  margin: 0 auto; /* จัดกึ่งกลาง */
  padding: 2rem 1rem; /* เพิ่มระยะห่างรอบขอบ */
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