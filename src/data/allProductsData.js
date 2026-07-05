// src/data/allProductsData.js
import { lifeInsuranceProducts } from "./lifeInsurance.js";
import { healthInsuranceProducts } from "./healthInsurance.js";
import { accidentInsuranceProducts } from "./accidentInsurance.js";

// รวมข้อมูลทั้งหมด
export const allProducts = {
  life: lifeInsuranceProducts,
  health: healthInsuranceProducts,
  accident: accidentInsuranceProducts,
};

// ฟังก์ชันช่วยเหลือ
export const getProductsByType = (type) => {
  return allProducts[type] || [];
};

export const getProductBySlug = (slug) => {
  const allProductsList = [
    ...lifeInsuranceProducts,
    ...healthInsuranceProducts,
    ...accidentInsuranceProducts,
  ];
  return allProductsList.find((product) => product.slug === slug);
};

export const getAllProductsList = () => {
  return [
    ...lifeInsuranceProducts,
    ...healthInsuranceProducts,
    ...accidentInsuranceProducts,
  ];
};

// นับจำนวนผลิตภัณฑ์แต่ละประเภท
export const getProductCount = () => {
  return {
    life: lifeInsuranceProducts.length,
    health: healthInsuranceProducts.length,
    accident: accidentInsuranceProducts.length,
    total:
      lifeInsuranceProducts.length +
      healthInsuranceProducts.length +
      accidentInsuranceProducts.length,
  };
};
