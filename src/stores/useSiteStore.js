import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSiteStore = defineStore('site', () => {
  // State: เช่น การเปิดปิดเมนูในมือถือ (Mobile Menu) หรือเช็คว่า user อยู่หน้าไหน
  const isMobileMenuOpen = ref(false)
  
  // ตัวอย่าง State ข้อมูลผลิตภัณฑ์ (เพื่อให้ Header และ หน้า Product ใช้ข้อมูลชุดเดียวกัน)
  const productCategories = ref([
    { name: 'ประกันชีวิต', path: '/products/life' },
    { name: 'ประกันสุขภาพ', path: '/products/health' },
    { name: 'ประกันอุบัติเหตุ', path: '/products/accident' }
  ])

  // Actions: ฟังก์ชันสั่งงาน
  function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  return { isMobileMenuOpen, productCategories, toggleMobileMenu }
})