<template>
  <section class="insurance-form">
    <!-- Header -->
    <div class="form-header">
      <h2 class="form-title">ສົນໃຈປະກັນໄພ</h2>
      <div class="header-accent" />
      <p class="form-subtitle">
        ກະລຸນາປ້ອນຂໍ້ມູນ ທີມງານໂຊກໄຊ ປະກັນຊີວິດຈະຕິດຕໍ່ຫາທ່ານໂດຍໄວ
      </p>
    </div>

    <!-- Success State -->
    <transition name="pop">
      <div v-if="submitted" class="success-box">
        <div class="success-icon">✓</div>
        <h3>ສົ່ງຂໍ້ມູນສຳເລັດແລ້ວ!</h3>
        <p>ທີມງານໂຊກໄຊ ປະກັນຊີວິດຈະຕິດຕໍ່ຫາທ່ານໃນໄວໆນີ້</p>
        <button class="btn-reset" @click="resetForm">ສົ່ງຂໍ້ມູນໃໝ່</button>
      </div>
    </transition>

    <!-- Form -->
    <transition name="fade">
      <div v-if="!submitted" class="form-body">
        <!-- Row 1: ຊື່ + ນາມສະກຸນ -->
        <div class="form-row">
          <div
            class="field-wrap"
            :class="{ 'field-wrap--error': errors.first_name }"
          >
            <input
              v-model="form.first_name"
              type="text"
              class="field-input"
              placeholder=" "
              @blur="validate('first_name')"
            />
            <label class="field-label"
              >ຊື່ <span class="required">*</span></label
            >
            <span v-if="errors.first_name" class="field-error">{{
              errors.first_name
            }}</span>
          </div>

          <div
            class="field-wrap"
            :class="{ 'field-wrap--error': errors.last_name }"
          >
            <input
              v-model="form.last_name"
              type="text"
              class="field-input"
              placeholder=" "
              @blur="validate('last_name')"
            />
            <label class="field-label">ນາມສະກຸນ </label>
          </div>
        </div>

        <!-- Row 2: ເບີໂທ + ແຂວງ -->
        <div class="form-row">
          <div
            class="field-wrap"
            :class="{ 'field-wrap--error': errors.phone }"
          >
            <input
              v-model="form.phone"
              type="tel"
              class="field-input"
              placeholder=""
              @blur="validate('phone')"
            />
            <label class="field-label"
              >ເບີໂທ <span class="required">*</span>
              <span class="field-hint">ຕົວຢ່າງ: 02059595242</span>
            </label>
            <span v-if="errors.phone" class="field-error">{{
              errors.phone
            }}</span>
          </div>

          <div class="field-wrap">
            <div class="select-wrap">
              <select v-model="form.province" class="field-input field-select">
                <option value="" disabled>ແຂວງ *</option>
                <option value="ນະຄອນຫຼວງວຽງຈັນ">ນະຄອນຫຼວງວຽງຈັນ</option>
                <option value="ວຽງຈັນ">ວຽງຈັນ</option>
                <option value="ຜົ້ງສາລີ">ຜົ້ງສາລີ</option>
                <option value="ຫຼວງນໍ້າທາ">ຫຼວງນໍ້າທາ</option>
                <option value="ອຸດົມໄຊ">ອຸດົມໄຊ</option>
                <option value="ບໍ່ແກ້ວ">ບໍ່ແກ້ວ</option>
                <option value="ຫຼວງພະບາງ">ຫຼວງພະບາງ</option>
                <option value="ຫົວພັນ">ຫົວພັນ</option>
                <option value="ໄຊຍະບູລີ">ໄຊຍະບູລີ</option>
                <option value="ຊຽງຂວາງ">ຊຽງຂວາງ</option>
                <option value="ບໍລິຄໍາໄຊ">ບໍລິຄໍາໄຊ</option>
                <option value="ຄໍາມ່ວນ">ຄໍາມ່ວນ</option>
                <option value="ສະຫວັນນະເຂດ">ສະຫວັນນະເຂດ</option>
                <option value="ສາລະວັນ">ສາລະວັນ</option>
                <option value="ເຊກອງ">ເຊກອງ</option>
                <option value="ຈໍາປາສັກ">ຈໍາປາສັກ</option>
                <option value="ອັດຕະປື">ອັດຕະປື</option>
                <option value="ໄຊສົມບູນ">ໄຊສົມບູນ</option>
              </select>
              <span class="select-arrow">▾</span>
            </div>
            <span v-if="errors.province" class="field-error">{{
              errors.province
            }}</span>
          </div>
        </div>

        <!-- Row 3: ເມືອງ + ເວລາ -->
        <div class="form-row">
          <div class="field-wrap">
            <input
              v-model="form.district"
              type="text"
              class="field-input"
              placeholder=" "
            />
            <label class="field-label">ເມືອງ</label>
          </div>

          <div
            class="field-wrap"
            :class="{ 'field-wrap--error': errors.contact_time }"
          >
            <div class="select-wrap">
              <select
                v-model="form.contact_time"
                class="field-input field-select"
                @blur="validate('contact_time')"
              >
                <option value="" disabled>ເວລາທີ່ສະດວກຕິດຕໍ່ *</option>
                <option value="08:00-12:00">ສະດວກຕິດຕໍ່ 08:00 - 12:00</option>
                <option value="13:00-17:00">ສະດວກຕິດຕໍ່ 13:00 - 17:00</option>
              </select>
              <span class="select-arrow">▾</span>
            </div>

            <span v-if="errors.contact_time" class="field-error">{{
              errors.contact_time
            }}</span>
          </div>
        </div>

        <!-- Consent -->
        <div
          class="consent-wrap"
          :class="{ 'consent-wrap--error': errors.consent }"
        >
          <label class="consent-label">
            <input
              v-model="form.consent"
              type="checkbox"
              class="consent-check"
              @change="validate('consent')"
            />
            <span class="consent-box">
              <span class="consent-tick">✓</span>
            </span>
            <span class="consent-text">
              ຂ້າພະເຈົ້າຍິນຍອມໃຫ້ບໍລິສັດ ໂຊກໄຊ ປະກັນຊີວິດ ຈຳກັດ ຜູ້ດຽວ ຈັດເກັບ
              ຮວບຮວມ ແລະ ນຳໃຊ້ຂໍ້ມູນສ່ວນຕົວ ຂອງຂ້າພະເຈົ້າຂ້າງເທິງ
              ເພື່ອຈຸດປະສົງໃນການຕິດຕໍ່ ສົ່ງເນື້ອຫາ ແລະ
              ໃຫ້ຄຳແນະນຳກ່ຽວກັບຜະລິດຕະພັນ ແລະ ການບໍລິການ
              ລວມເຖິງການສະໝັກເປັນຕົວແທນປະກັນຊີວິດ ການຈ້າງງານ ການຝຶກອົບຮົມ
              ທີ່ຂ້າພະເຈົ້າສົນໃຈ ຫຼື ບໍລິສັດເຫັນວ່າເປັນປະໂຫຍດຕໍ່ຂ້າພະເຈົ້າ,
              ໂດຍຂ້າພະເຈົ້າ ຖືເອົາການຕິກເຄື່ອງໝາຍ "ຖືກ" ໃນກ່ອງສີ່ຫຼຽມ ເປັນການ
              ສະແດງອອກເຖິງຄວາມສະໝັກໃຈຂອງຂ້າພະເຈົ້າແທນການເຊັນຊື່ເປັນຫຼັກຖານ.
            </span>
          </label>
          <span v-if="errors.consent" class="field-error">{{
            errors.consent
          }}</span>
        </div>

        <!-- reCAPTCHA notice -->
        <p class="recaptcha-notice">
          ຟອມນີ້ປ້ອງກັນດ້ວຍ reCAPTCHA v3 —
          <a href="https://policies.google.com/privacy" target="_blank"
            >ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ</a
          >
        </p>

        <!-- Submit -->
        <button
          class="btn-submit"
          :class="{ 'btn-submit--loading': loading }"
          :disabled="loading"
          @click="handleSubmit"
        >
          <span v-if="!loading">ສົ່ງຂໍ້ມູນ</span>
          <span v-else class="btn-spinner" />
        </button>

        <!-- Error message -->
        <transition name="fade">
          <p v-if="submitError" class="submit-error">{{ submitError }}</p>
        </transition>
      </div>
    </transition>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from "vue";
import { useMutation } from "@vue/apollo-composable";
import emailjs from "@emailjs/browser";
import gql from "graphql-tag";

// ===== PROPS =====
const props = defineProps({
  productId: { type: String, default: null },
  productName: { type: String, default: "" },
});

// ===== ENV =====
const EMAILJS_SERVICE_ID = process.env.VUE_APP_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.VUE_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.VUE_APP_EMAILJS_PUBLIC_KEY;
const RECAPTCHA_SITE_KEY = process.env.VUE_APP_RECAPTCHA_SITE_KEY;

// ===== GRAPHQL MUTATION =====
const INSERT_SUBMISSION = gql`
  mutation InsertSubmission(
    $first_name: String!
    $last_name: String!
    $phone: String!
    $province: String
    $district: String
    $contact_time: String!
    $product_id: String
  ) {
    insert_submissions_contactForm_one(
      object: {
        first_name: $first_name
        last_name: $last_name
        phone: $phone
        province: $province
        district: $district
        contact_time: $contact_time
        product_id: $product_id
        status: "pending"
      }
    ) {
      id
    }
  }
`;

const { mutate } = useMutation(INSERT_SUBMISSION);

// ===== STATE =====
const submitted = ref(false);
const loading = ref(false);
const submitError = ref("");

const form = reactive({
  first_name: "",
  last_name: "",
  phone: "",
  province: "",
  district: "",
  contact_time: "",
  consent: false,
});

const errors = reactive({
  first_name: "",
  province: "",
  phone: "",
  contact_time: "",
  consent: "",
});

// ===== VALIDATION =====
function validate(field) {
  switch (field) {
    case "first_name":
      errors.first_name = form.first_name.trim() ? "" : "ກະລຸນາໃສ່ຊື່";
      break;
    case "province":
      errors.province = form.province ? "" : "ກະລຸນາເລືອກແຂວງ";
      break;
    case "phone": {
      const phone = form.phone.trim();
      const is020 = /^020[2579]\d{7}$/.test(phone); // 020 + [2579] + 7 ตัว = 11 หลัก
      const is030 = /^030[2579]\d{6}$/.test(phone); // 030 + [2579] + 6 ตัว = 10 หลัก
      errors.phone =
        is020 || is030
          ? ""
          : "ເບີໂທບໍ່ຖືກຕ້ອງ ຕົວຢ່າງ: 020XXXXXXXX ຫຼື 030XXXXXXX";
      break;
    }
    case "contact_time":
      errors.contact_time = form.contact_time ? "" : "ກະລຸນາເລືອກເວລາທີ່ສະດວກ";
      break;
    case "consent":
      errors.consent = form.consent ? "" : "ກະລຸນາຍິນຍອມເງື່ອນໄຂ";
      break;
  }
}

function validateAll() {
  ["first_name", "province", "phone", "contact_time", "consent"].forEach(
    validate
  );
  return !Object.values(errors).some((e) => e);
}

// ===== reCAPTCHA v3 =====
function getRecaptchaToken() {
  return new Promise((resolve, reject) => {
    if (!window.grecaptcha) return reject(new Error("reCAPTCHA not loaded"));
    window.grecaptcha.ready(() => {
      window.grecaptcha
        .execute(RECAPTCHA_SITE_KEY, { action: "submit_form" })
        .then(resolve)
        .catch(reject);
    });
  });
}

// ===== SUBMIT =====
async function handleSubmit() {
  if (!validateAll()) return;

  loading.value = true;
  submitError.value = "";

  try {
    // 1. reCAPTCHA
    const token = await getRecaptchaToken();
    if (!token) throw new Error("reCAPTCHA ບໍ່ຜ່ານ ກະລຸນາລອງໃໝ່");

    // 2. GraphQL Mutation → บันทึก DB
    await mutate({
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      phone: form.phone.trim(),
      province: form.province.trim() || null,
      district: form.district.trim() || null,
      contact_time: form.contact_time,
      product_id: props.productId || null,
    });

    // 3. EmailJS → แจ้ง Team Sales
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        first_name: form.first_name,
        last_name: form.last_name,
        phone: form.phone,
        province: form.province || "-",
        district: form.district || "-",
        contact_time: form.contact_time,
        product_name: props.productName || "-",
      },
      EMAILJS_PUBLIC_KEY
    );

    submitted.value = true;
  } catch (err) {
    console.error("[InsuranceForm]", err);
    submitError.value = "ເກີດຂໍ້ຜິດພາດ ກະລຸນາລອງໃໝ່ອີກຄັ້ງ";
  } finally {
    loading.value = false;
  }
}

// ===== RESET =====
function resetForm() {
  Object.assign(form, {
    first_name: "",
    last_name: "",
    phone: "",
    province: "",
    district: "",
    contact_time: "",
    consent: false,
  });
  Object.keys(errors).forEach((k) => (errors[k] = ""));
  submitted.value = false;
  submitError.value = "";
}

onMounted(() => {
  const script = document.createElement("script");
  script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
  document.head.appendChild(script);
});

onUnmounted(() => {
  // ลบ script ออกเมื่อออกจากหน้า
  const script = document.querySelector('script[src*="recaptcha"]');
  if (script) script.remove();
  // ซ่อน badge
  const badge = document.querySelector(".grecaptcha-badge");
  if (badge) badge.remove();
});
</script>

<style scoped>
/* ===== Variables ===== */
.insurance-form {
  --red: #ea2127;
  --dred: #840c10;
  --navy: #344873;
  --dark: #343d47;
  --gray: #8a95a3;
  --light: #f5f6f8;
  --border: #dde1e8;
  --radius: 14px;
  --shadow: 0 8px 32px rgba(52, 72, 115, 0.1);
  --transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  width: 100%;
  max-width: 1024px;
  margin: 0 auto 8rem auto;
  padding: 2rem 1.5rem 2.5rem;
  background: #fff;
  border-radius: 24px;
  box-shadow: var(--shadow);
  font-family: "Phetsarath OT", "Noto Sans Lao", "Sarabun", sans-serif;
  position: relative;
  overflow: hidden;
}

/* top accent bar */
.insurance-form::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: linear-gradient(90deg, var(--dred), var(--red));
}

/* ===== Header ===== */
.form-header {
  text-align: center;
  margin-bottom: 36px;
  position: relative;
}

.header-accent {
  width: 9rem;
  height: 3px;
  background: var(--red);
  border-radius: 2px;
  margin: 0 auto 16px;
}

.form-title {
  font-size: 1.7rem;
  font-weight: 700;
  color: var(--navy);
  margin: 0 0 8px;
}

.form-subtitle {
  font-size: 0.95rem;
  color: var(--gray);
  margin: 0;
}

/* ===== Form Grid ===== */
.form-body {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

/* ===== Floating Label Field ===== */
.field-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
}

.field-input {
  width: 100%;
  padding: 18px 16px 8px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius);
  font-size: 0.97rem;
  font-family: inherit;
  color: var(--dark);
  background: var(--light);
  outline: none;
  transition: border-color var(--transition), background var(--transition),
    box-shadow var(--transition);
  appearance: none;
  box-sizing: border-box;
}

.field-input:focus {
  border-color: var(--navy);
  background: #fff;
  box-shadow: 0 0 0 3px rgba(52, 72, 115, 0.08);
}

/* Floating Label */
.field-label {
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translateY(-50%);
  font-size: 0.95rem;
  color: var(--gray);
  pointer-events: none;
  transition: all var(--transition);
  transform-origin: left top;
}

.field-input:focus ~ .field-label,
.field-input:not(:placeholder-shown) ~ .field-label {
  top: 8px;
  transform: translateY(0) scale(0.78);
  color: var(--navy);
}

/* Error state */
.field-wrap--error .field-input {
  border-color: var(--red);
  background: #fff5f5;
}

.field-error {
  font-size: 0.78rem;
  color: var(--red);
  margin-top: 4px;
  padding-left: 4px;
}

.required {
  color: var(--red);
}

.field-hint {
  font-size: 0.95rem;
  color: var(--gray);
  font-weight: 400;
  margin-left: 6px;
  opacity: 0;
  transition: opacity var(--transition);
}

/* แสดง hint เฉพาะตอนที่ยังไม่ได้พิม */
.field-input:placeholder-shown ~ .field-label .field-hint {
  opacity: 1;
}
.field-input:not(:placeholder-shown) ~ .field-label .field-hint {
  opacity: 0;
}
.field-input:focus ~ .field-label .field-hint {
  opacity: 0;
}

/* ===== Select ===== */
.select-wrap {
  position: relative;
  width: 100%;
}

.field-select {
  cursor: pointer;
  padding: 14px 36px 14px 16px; /* บน ขวา ล่าง ซ้าย */
}
/* ===== Select placeholder option ===== */
.field-select option:first-child {
  color: var(--gray);
}

/* ตัวเลือกอื่นๆ ให้สีปกติ */
.field-select option:not(:first-child) {
  color: var(--dark);
}

.select-arrow {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--gray);
  pointer-events: none;
  font-size: 1rem;
}

/* ===== Consent ===== */
.consent-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.consent-label {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
}

.consent-check {
  display: none;
}

.consent-box {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border: 2px solid var(--border);
  border-radius: 6px;
  background: var(--light);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
  transition: all var(--transition);
}

.consent-tick {
  font-size: 0.75rem;
  color: #fff;
  opacity: 0;
  transition: opacity var(--transition);
}

.consent-check:checked + .consent-box {
  background: var(--red);
  border-color: var(--red);
}

.consent-check:checked + .consent-box .consent-tick {
  opacity: 1;
}

.consent-text {
  font-size: 0.85rem;
  color: var(--gray);
  line-height: 1.6;
}

.consent-wrap--error .consent-box {
  border-color: var(--red);
}

/* ===== reCAPTCHA notice ===== */
.recaptcha-notice {
  font-size: 0.75rem;
  color: #b0b8c4;
  text-align: center;
  margin: 0;
}

.recaptcha-notice a {
  color: #b0b8c4;
  text-decoration: none;
}

/* ===== Submit Button ===== */
.btn-submit {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, var(--red), #c41a1f);
  color: #fff;
  border: none;
  border-radius: 50px;
  font-size: 1.05rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  letter-spacing: 0.03em;
  transition: transform var(--transition), box-shadow var(--transition),
    opacity var(--transition);
  box-shadow: 0 6px 20px rgba(234, 33, 39, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 28px rgba(234, 33, 39, 0.38);
}

.btn-submit:active:not(:disabled) {
  transform: translateY(0);
}
.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-spinner {
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ===== Submit Error ===== */
.submit-error {
  text-align: center;
  color: var(--red);
  font-size: 0.88rem;
  margin: 0;
}

/* ===== Success Box ===== */
.success-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 48px 24px;
  text-align: center;
}

.success-icon {
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--red), var(--dred));
  color: #fff;
  font-size: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(52, 72, 115, 0.25);
}

.success-box h3 {
  font-size: 1.6rem;
  color: var(--red);
  margin: 0;
}

.success-box p {
  color: var(--gray);
  margin: 0;
  font-size: 0.95rem;
}

.btn-reset {
  margin-top: 8px;
  padding: 10px 28px;
  border: 2px solid var(--red);
  border-radius: 50px;
  background: transparent;
  color: var(--red);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition);
  box-shadow: 0 8px 32px rgba(52, 72, 115, 0.1);
}

.btn-reset:hover {
  background: var(--red);
  color: #fff;
}

/* ===== Transitions ===== */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.pop-enter-active {
  animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes popIn {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@media (max-width: 1024px) {
  .insurance-form {
    max-width: 720px;
  }
}

/* ===== Responsive — Tablet ===== */
@media (max-width: 768px) {
  .insurance-form {
    max-width: 560px;
    padding: 36px 28px 40px;
    border-radius: 20px;
  }
  .form-title {
    font-size: 1.5rem;
  }
  .form-subtitle {
    font-size: 0.9rem;
  }
}

/* ===== Responsive — Tablet ===== */
@media (max-width: 640px) {
  .insurance-form {
    max-width: 360px;
    padding: 24px 16px 28px;
    border-radius: 16px;
    margin: 0 auto 4rem;
  }
  .form-title {
    font-size: 1.25rem;
  }
  .form-subtitle {
    font-size: 0.85rem;
  }
  .form-body {
    gap: 14px;
  }
  .field-input {
    font-size: 0.9rem;
    padding: 14px 12px 6px;
  }
  .btn-submit {
    padding: 13px;
    font-size: 0.95rem;
  }
  .form-row {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .form-title {
    font-size: 1.4rem;
  }
}

@media (max-width: 380px) {
  .insurance-form {
    max-width: 300px;

    padding: 28px 14px 32px;
    border-radius: 16px;
  }
  .form-title {
    font-size: 1.2rem;
  }
}
</style>