// src/data/healthInsurance.js
import { apolloClient } from "@/apollo";
import { gql } from "@apollo/client/core";

/**
 * GraphQL Query for fetching health insurance products
 */
const GET_HEALTH_PRODUCTS = gql`
  query GetHealthProducts {
    products_health_product(order_by: { id: asc }) {
      id
      slug
      Type_product
      Name_product
      top_badge
      title_primary
      title_secondary
      download_brochure
      conditions_heading
      benefits_heading
      content_title
      cardCoverImage
      bannerImage
      PageBanner
      rankProduct

      features(order_by: { id: asc }) {
        id
        title
        description
        icon
      }

      conditions(order_by: { id: asc }) {
        id
        title
        description
        icon
        conditions_Icon {
          id
          url
          name
        }
      }

      benefitSections(order_by: { id: asc }) {
        id
        title
        intro
        items
      }
    }
  }
`;

/**
 * Fetch health insurance products from Hasura Database via Apollo Client
 * @returns {Promise<Array>} Array of health insurance products
 */
async function fetchProductsFromDatabase() {
  try {
    const { data } = await apolloClient.query({
      query: GET_HEALTH_PRODUCTS,
      fetchPolicy: "network-only",
    });

    if (!data || !data.products_health_product) {
      console.warn("No health products found in database");
      return [];
    }

    // Transform data to match original structure
    return data.products_health_product.map((product) => ({
      id: product.id,
      slug: product.slug,
      Type_product: product.Type_product,
      Name_product: product.Name_product,
      top_badge: product.top_badge,
      title_primary: product.title_primary,
      title_secondary: product.title_secondary,
      download_brochure: product.download_brochure,
      conditions_heading: product.conditions_heading,
      benefits_heading: product.benefits_heading,
      content_title: product.content_title,
      rankProduct: product.rankProduct,

      // Map cardCoverImage to image
      image: product.cardCoverImage,

      // Features array
      features: product.features || [],

      // Conditions array
      conditions: (product.conditions || []).map((condition) => ({
        id: condition.id,
        title: condition.title,
        description: condition.description,
        icon: condition.icon,
        icon2: condition.conditions_Icon?.url || null, // ✅ เปลี่ยนจาก icon2 เป็น conditions_Icon
      })),
      // Benefit sections array
      benefitSections: product.benefitSections || [],

      // Parse banner images (if they're JSON strings)
      bannerImage: (() => {
        if (typeof product.bannerImage === "string") {
          return JSON.parse(product.bannerImage); // เอา array ทั้งหมด
        }
        return product.bannerImage; // ถ้าเป็น array อยู่แล้วก็ return ตรงๆ
      })(),

      PageBanner: (() => {
        if (typeof product.PageBanner === "string") {
          return JSON.parse(product.PageBanner); // เอา array ทั้งหมด
        }
        return product.PageBanner; // ถ้าเป็น array อยู่แล้วก็ return ตรงๆ
      })(),
    }));
  } catch (error) {
    console.error("Error fetching health insurance products:", error);
    // Return empty array on error (ไม่ให้ระบบ crash)
    return [];
  }
}

/**
 * Export healthInsuranceProducts (Compatible กับโค้ดเดิม)
 * นี่คือ array ที่ไฟล์อื่นๆ import ไปใช้
 *
 * หมายเหตุ: เนื่องจากข้อมูลมาจาก Apollo Client จะเป็น empty array ตอนแรก
 * ต้องรอให้ loadHealthInsuranceProducts() ทำงานเสร็จก่อน
 */
export const healthInsuranceProducts = [];

/**
 * Loading state tracker
 */
let isLoading = false;
let isLoaded = false;

/**
 * Load health insurance products and populate the array
 * @returns {Promise<Array>} The populated array
 */
export async function loadHealthInsuranceProducts() {
  // ถ้ากำลังโหลดอยู่หรือโหลดเสร็จแล้ว ให้ return array ที่มีอยู่
  if (isLoading) {
    // รอให้การโหลดปัจจุบันเสร็จก่อน
    return new Promise((resolve) => {
      const checkInterval = setInterval(() => {
        if (!isLoading) {
          clearInterval(checkInterval);
          resolve(healthInsuranceProducts);
        }
      }, 100);
    });
  }

  // ถ้าโหลดไปแล้วและมีข้อมูล ให้ return ทันที
  if (isLoaded && healthInsuranceProducts.length > 0) {
    return healthInsuranceProducts;
  }

  isLoading = true;

  try {
    const products = await fetchProductsFromDatabase();

    // Clear และเพิ่มข้อมูลใหม่ลงใน array (maintain reference)
    healthInsuranceProducts.splice(0, healthInsuranceProducts.length);
    healthInsuranceProducts.push(...products);

    isLoaded = true;
    return healthInsuranceProducts;
  } catch (error) {
    console.error("Failed to load health insurance products:", error);
    return healthInsuranceProducts;
  } finally {
    isLoading = false;
  }
}

/**
 * Force reload products (bypass cache)
 * @returns {Promise<Array>} The refreshed array
 */
export async function reloadHealthInsuranceProducts() {
  isLoaded = false;
  return loadHealthInsuranceProducts();
}

/**
 * Get a single product by ID
 * @param {string} productId - Product ID to find
 * @returns {Object|null} Product object or null if not found
 */
export function getHealthProductById(productId) {
  return (
    healthInsuranceProducts.find((product) => product.id === productId) || null
  );
}

/**
 * Get a single product by slug
 * @param {string} slug - Product slug to find
 * @returns {Object|null} Product object or null if not found
 */
export function getHealthProductBySlug(slug) {
  return (
    healthInsuranceProducts.find((product) => product.slug === slug) || null
  );
}

// Auto-load when module is imported
// loadHealthInsuranceProducts(); // Disabled: Let components load manually
