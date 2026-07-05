// src/data/accidentInsurance.js
import { apolloClient } from "@/apollo";
import { gql } from "@apollo/client/core";

/**
 * GraphQL Query for fetching accident insurance products
 */
const GET_ACCIDENT_PRODUCTS = gql`
  query GetAccidentProducts {
    products_accident_product(order_by: { id: asc }) {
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
 * Fetch accident insurance products from Hasura Database via Apollo Client
 * @returns {Promise<Array>} Array of accident insurance products
 */
async function fetchProductsFromDatabase() {
  try {
    const { data } = await apolloClient.query({
      query: GET_ACCIDENT_PRODUCTS,
      fetchPolicy: "network-only", // ดึงข้อมูลใหม่ทุกครั้ง (สามารถเปลี่ยนเป็น "cache-first" ได้)
    });

    if (!data || !data.products_accident_product) {
      return [];
    }

    // Transform data to match original structure
    return data.products_accident_product.map((product) => ({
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

      // Map cardCoverImage to image (เหมือนโค้ดเดิม)
      image: product.cardCoverImage,

      // Features array
      features: product.features || [],

      // Conditions array
      // Conditions array - Transform icon2 to be safely accessible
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
      // ✅ bannerImage - Return array ทั้งหมด
      bannerImage: (() => {
        if (typeof product.bannerImage === "string") {
          return JSON.parse(product.bannerImage);
        }
        return product.bannerImage;
      })(),

      // ✅ PageBanner - Return array ทั้งหมด
      PageBanner: (() => {
        if (typeof product.PageBanner === "string") {
          return JSON.parse(product.PageBanner);
        }
        return product.PageBanner;
      })(),
    }));
  } catch (error) {
    // Return empty array on error (ไม่ให้ระบบ crash)
    return [];
  }
}

/**
 * Export accidentInsuranceProducts (Compatible กับโค้ดเดิม)
 * นี่คือ array ที่ไฟล์อื่นๆ import ไปใช้
 *
 * หมายเหตุ: เนื่องจากข้อมูลมาจาก Apollo Client จะเป็น empty array ตอนแรก
 * ต้องรอให้ loadAccidentInsuranceProducts() ทำงานเสร็จก่อน
 */
export const accidentInsuranceProducts = [];

/**
 * Loading state tracker
 */
let isLoading = false;
let isLoaded = false;

/**
 * Load accident insurance products and populate the array
 * @returns {Promise<Array>} The populated array
 */
export async function loadAccidentInsuranceProducts() {
  // ถ้ากำลังโหลดอยู่หรือโหลดเสร็จแล้ว ให้ return array ที่มีอยู่
  if (isLoading) {
    // รอให้การโหลดปัจจุบันเสร็จก่อน
    return new Promise((resolve) => {
      const checkInterval = setInterval(() => {
        if (!isLoading) {
          clearInterval(checkInterval);
          resolve(accidentInsuranceProducts);
        }
      }, 100);
    });
  }

  // ถ้าโหลดไปแล้วและมีข้อมูล ให้ return ทันที
  if (isLoaded && accidentInsuranceProducts.length > 0) {
    return accidentInsuranceProducts;
  }

  isLoading = true;

  try {
    const products = await fetchProductsFromDatabase();

    accidentInsuranceProducts.splice(0, accidentInsuranceProducts.length);
    accidentInsuranceProducts.push(...products);

    isLoaded = true;
    return accidentInsuranceProducts;
  } catch (error) {
    return accidentInsuranceProducts;
  } finally {
    isLoading = false;
  }
}

/**
 * Force reload products (bypass cache)
 * @returns {Promise<Array>} The refreshed array
 */
export async function reloadAccidentInsuranceProducts() {
  isLoaded = false;
  return loadAccidentInsuranceProducts();
}

/**
 * Get a single product by ID
 * @param {string} productId - Product ID to find
 * @returns {Object|null} Product object or null if not found
 */
export function getAccidentProductById(productId) {
  return (
    accidentInsuranceProducts.find((product) => product.id === productId) ||
    null
  );
}

/**
 * Get a single product by slug
 * @param {string} slug - Product slug to find
 * @returns {Object|null} Product object or null if not found
 */
export function getAccidentProductBySlug(slug) {
  return (
    accidentInsuranceProducts.find((product) => product.slug === slug) || null
  );
}

// Auto-load when module is imported
//loadAccidentInsuranceProducts(); // Disabled: Let components load manually
