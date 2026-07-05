<template>
    <nav class="nav-container" 
    role="navigation" 
    aria-label="ເມນູຜະລິດຕະພັນ">
        <router-link 
            v-for="item in menuItems" 
            :key="item.id" 
            :to="item.path" 
            class="nav-btn"
            active-class="active-link"
            :aria-label="`ໄປຫາໜ້າ ${item.label}`"
        >
            {{ item.label }}
        </router-link>
        
    </nav>
</template>

<script setup>
// กำหนดรายการเมนูและ Link ปลายทาง
// ไม่ต้องใช้ ref() เพราะเป็น static data
const menuItems = [
    {
        id: 1,
        label: "ປະກັນຊີວິດ",
        path: "/products/life",

    },
    {
        id: 2,
        label: "ສັນຍາເພີ່ມເຕີມ ປະກັນສຸຂະພາບ",
        path: "/products/health",
    },
    {
        id: 3,
        label: "ປະກັນອຸປະຕິເຫດ",
        path: "/products/accident",
    },
];
</script>

<style scoped>
/* Container จัดกึ่งกลาง */
.nav-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5rem;
    padding: 2rem 1rem;
    flex-wrap: wrap;
    background-color: transparent;
}

/* สไตล์ปุ่มปกติ (ตอนยังไม่เลือก) */
.nav-btn {
    text-decoration: none;
    background-color: #e9a9ab;
    color: #323d4782;
    padding: 0.75rem 1.5rem;
    border-radius: 50px;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5;
    transition: all 0.3s ease;
    white-space: nowrap;
    border: 2px solid transparent;
    outline: none;
    cursor: pointer;
    user-select: none;
}

/* Hover Effect */
.nav-btn:hover {
    background-color: #eb9497;
    color: #323d4782;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(158, 158, 158, 0.3);
}

/* Focus Effect (สำหรับ keyboard navigation) */
.nav-btn:focus-visible {
    border-color: #2563EB;
    box-shadow: 0 0 0 3px rgba(158, 158, 158, 0.3);
}

/* Active Effect (ตอนกด) */
.nav-btn:active {
    transform: translateY(0);
}

/* สไตล์ตอน Active (เมื่ออยู่หน้านั้นๆ) */
.active-link {
    background-color: #EA2127 !important;
    color: white !important;
    font-weight: 600;
    box-shadow: 0 4px 12px rgba(158, 158, 158, 0.3);
}

.active-link:hover {
    background-color: #a7181d !important;
}

/* Responsive สำหรับ Tablet */
@media (max-width: 1024px) {
    .nav-container {
        gap: 3rem;
        padding: 2rem 1rem;
    }

    .nav-btn {
        padding: 0.625rem 1.25rem;
        font-size: 0.95rem;
    }
}

/* Responsive สำหรับ Mobile */
@media (max-width: 768px) {
    .nav-container {
        gap: 2rem;
        padding: 1rem 0.5rem;
    }

    .nav-btn {
        padding: 0.5rem 1rem;
        font-size: 0.875rem;
        min-width: auto;
    }
}

/* Responsive สำหรับ Mobile เล็ก */
@media (max-width: 480px) {
    .nav-container {
        flex-direction: column;
        gap: 0.5rem;
        padding: 1rem;
    }

    .nav-btn {
        width: 50%;
        max-width: 320px;
        text-align: center;
    }
}
</style>