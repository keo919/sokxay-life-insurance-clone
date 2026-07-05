<template>
  <div class="products-page">
    <div class="container">
      <!-- Products Grid -->
      <div v-if="products && products.length > 0" class="products-grid">
        <ProductCard
          v-for="(product, index) in sortedProducts"
          :key="product.id"
          :product="product"
          :animation-delay="`${index * 0.1}s`"
          :button-text="buttonText"
          :max-features="maxFeatures"
          @click="navigateToDetail(product)"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="empty-state">
        <div class="empty-icon">
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
        </div>
        <p class="empty-text">{{ emptyText }}</p>
        <p class="empty-subtext">{{ emptySubtext }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import ProductCard from "./ProductCard.vue";

// Props
const props = defineProps({
  products: {
    type: Array,
    required: true,
    default: () => [],
  },
  routeName: {
    type: String,
    default: "ProductDetail",
  },
  buttonText: {
    type: String,
    default: "ລາຍລະອຽດເພີ່ມເຕີມ",
  },
  maxFeatures: {
    type: Number,
    default: 4,
  },
  emptyText: {
    type: String,
    default: "ບໍ່ມີຜະລິດຕະພັນໃນປະເພດນີ້",
  },
  emptySubtext: {
    type: String,
    default: "ກະລຸນາກັບມາກວດສອບໃນພາຍຫຼັງ",
  },
});

// Emits
const emit = defineEmits(["product-click"]);

// Router
const router = useRouter();

// ⭐ เพิ่มส่วนนี้: เรียงลำดับ products ตาม rankProduct
const sortedProducts = computed(() => {
  if (!props.products || props.products.length === 0) {
    return [];
  }

  // Copy array และเรียงลำดับ
  return [...props.products].sort((a, b) => {
    const rankA = a.rankProduct || 999; // ถ้าไม่มี rank ให้เป็น 999 (อยู่ท้าย)
    const rankB = b.rankProduct || 999;
    return rankA - rankB; // เรียงจากน้อยไปมาก (1, 2, 3, 4)
  });
});

// Methods
const navigateToDetail = (product) => {
  // Emit event for parent component
  emit("product-click", product);

  // Navigate to detail page
  router.push({
    name: props.routeName,
    params: { slug: product.slug },
  });
};
</script>

<style scoped>
/* ============================================================================
   PRODUCT LIST CONTAINER
   ============================================================================ */

@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Lao:wght@300;400;500;600;700&display=swap");

/* ============================================================================
   CSS CUSTOM PROPERTIES (Variables)
   ============================================================================ */
.products-page {
  /* Colors */
  --bg-soft: #f5f8fa;

  /* Spacing */
  --spacing-xl: 2rem; /* 32px */
  --spacing-2xl: 3rem; /* 48px */

  /* Font family */
  font-family: "Noto Sans Lao", -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;

  /* Page styling */
  background-color: var(--bg-soft);
  min-height: 80vh;
  padding: var(--spacing-2xl) 1.25rem; /* 48px 20px */
}

/* ============================================================================
   CONTAINER
   ============================================================================ */
.container {
  max-width: 75rem; /* 1200px */
  margin: 0 auto;
  width: 100%;
}

/* ============================================================================
   PRODUCTS GRID
   ============================================================================ */
.products-grid {
  display: grid;
  gap: var(--spacing-xl); /* 32px */
  grid-template-columns: repeat(3, 1fr);
}

/* ============================================================================
   EMPTY STATE
   ============================================================================ */
.empty-state {
  text-align: center;
  padding: 6rem 2rem;
  animation: fadeIn 0.6s ease-out;
}

.empty-icon {
  width: 7.5rem; /* 120px */
  height: 7.5rem;
  margin: 0 auto 2rem;
  color: #cbd5e0;
  animation: float 3s ease-in-out infinite;
}

.empty-icon svg {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0.25rem 0.375rem rgba(0, 0, 0, 0.1));
}

.empty-text {
  font-size: 1.5rem;
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 0.5rem;
}

.empty-subtext {
  font-size: 1rem;
  color: #a0aec0;
}

/* ============================================================================
   ANIMATIONS
   ============================================================================ */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-0.625rem); /* -10px */
  }
}

/* ============================================================================
   RESPONSIVE DESIGN - TABLET
   ============================================================================ */
@media (max-width: 64rem) {
  /* 1024px */
  .products-page {
    padding: var(--spacing-xl) 1rem; /* 32px 16px */
  }

  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr)); /* 320px */
    gap: 1.5rem; /* 24px */
  }
}

/* ============================================================================
   RESPONSIVE DESIGN - MOBILE
   ============================================================================ */
@media (max-width: 40rem) {
  /* 640px */
  .products-page {
    padding: 1.5rem 0.75rem; /* 24px 12px */
  }

  .products-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem; /* 24px */
  }

  .empty-state {
    padding: 4rem 1rem;
  }

  .empty-icon {
    width: 6rem; /* 96px */
    height: 6rem;
  }

  .empty-text {
    font-size: 1.25rem;
  }

  .empty-subtext {
    font-size: 0.875rem;
  }
}

/* ============================================================================
   ACCESSIBILITY
   ============================================================================ */

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* ============================================================================
   PRINT STYLES
   ============================================================================ */
@media print {
  .products-page {
    background: white;
    padding: 0;
  }

  .empty-state {
    display: none;
  }
}
</style>