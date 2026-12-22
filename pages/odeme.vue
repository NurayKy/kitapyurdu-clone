<script setup lang="ts">
definePageMeta({
  layout: 'checkout',
  middleware: 'cart-not-empty'
})

useHead({ title: 'Ödeme — KitapYurdu Klon' })

const cart = useCartStore()
const auth = useAuthStore()
const toast = useToast()
const { errors, required, phone, minLength, validateAll } = useFormValidation()

const currentStep = ref<1 | 2 | 3>(1)

// Adım 1: Adres bilgileri
const addressForm = ref({
  title: 'Ev Adresim',
  recipientName: auth.user?.displayName || '',
  phone: '',
  city: 'İstanbul',
  district: '',
  neighborhood: '',
  fullAddress: ''
})

// Adım 2: Kargo
const shippingMethod = ref('yurtici-standart')
const shippingOptions = [
  { value: 'yurtici-standart', label: 'Standart Kargo (2-3 iş günü)' },
  { value: 'hizli-kurye', label: 'Hızlı Teslimat Kurye (1 iş günü)' },
  { value: 'subeden-al', label: 'Gel-Al Noktasından Teslim' }
]

// Adım 3: Ödeme (Simülasyon)
const paymentMethod = ref<'kredi-karti' | 'havale' | 'kapida-odeme'>('kredi-karti')
const cardHolder = ref('')
const cardNumber = ref('')
const cardExpiry = ref('')
const cardCvv = ref('')
const isSubmitting = ref(false)

const goToShippingStep = () => {
  const valid = validateAll([
    { field: 'recipientName', value: addressForm.value.recipientName, rules: [required('Alıcı adı')] },
    { field: 'phone', value: addressForm.value.phone, rules: [required('Telefon'), phone] },
    { field: 'district', value: addressForm.value.district, rules: [required('İlçe')] },
    { field: 'fullAddress', value: addressForm.value.fullAddress, rules: [required('Açık adres'), minLength('Açık adres', 10)] }
  ])
  if (valid) currentStep.value = 2
}

const completeOrder = async () => {
  if (paymentMethod.value === 'kredi-karti') {
    const valid = validateAll([
      { field: 'cardHolder', value: cardHolder.value, rules: [required('Kart üzerindeki isim')] },
      { field: 'cardNumber', value: cardNumber.value, rules: [required('Kart numarası'), minLength('Kart numarası', 16)] },
      { field: 'cardExpiry', value: cardExpiry.value, rules: [required('Son kullanma tarihi')] },
      { field: 'cardCvv', value: cardCvv.value, rules: [required('CVV'), minLength('CVV', 3)] }
    ])
    if (!valid) return
  }

  isSubmitting.value = true
  try {
    const savedAddress = auth.addAddress({
      ...addressForm.value,
      isDefault: auth.addresses.length === 0
    })

    const createdOrder = auth.addOrder({
      items: cart.items.map((i) => ({
        bookId: i.bookId,
        slug: i.slug,
        title: i.title,
        authorName: i.authorName,
        coverImage: i.coverImage,
        unitPrice: i.unitPrice,
        quantity: i.quantity
      })),
      subtotal: cart.subtotal,
      shippingFee: cart.shippingFee,
      discountTotal: cart.discountTotal,
      total: cart.total,
      shippingAddress: savedAddress,
      shippingMethod: shippingMethod.value,
      paymentMethod: paymentMethod.value,
      status: 'hazirlaniyor'
    })

    cart.clear()
    toast.success('Siparişiniz başarıyla oluşturuldu (simülasyon)!')
    await navigateTo({ path: '/siparis-onayi', query: { no: createdOrder.orderNumber } })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="checkout-layout">
    <section class="checkout-panel">
      <!-- Adım 1 -->
      <div v-if="currentStep === 1" class="step-card">
        <h2>1. Teslimat Adresi</h2>
        <div class="form-grid">
          <FormField label="Adres Başlığı" for-id="addr-title">
            <BaseInput id="addr-title" v-model="addressForm.title" />
          </FormField>
          <FormField label="Alıcı Adı Soyadı" for-id="addr-name" :error="errors.recipientName" required>
            <BaseInput id="addr-name" v-model="addressForm.recipientName" :invalid="Boolean(errors.recipientName)" />
          </FormField>
          <FormField label="Telefon" for-id="addr-phone" :error="errors.phone" required>
            <BaseInput id="addr-phone" v-model="addressForm.phone" type="tel" placeholder="05XX XXX XX XX" :invalid="Boolean(errors.phone)" />
          </FormField>
          <FormField label="İl" for-id="addr-city">
            <BaseInput id="addr-city" v-model="addressForm.city" />
          </FormField>
          <FormField label="İlçe" for-id="addr-district" :error="errors.district" required>
            <BaseInput id="addr-district" v-model="addressForm.district" :invalid="Boolean(errors.district)" />
          </FormField>
          <FormField label="Mahalle" for-id="addr-nbh">
            <BaseInput id="addr-nbh" v-model="addressForm.neighborhood" />
          </FormField>
        </div>
        <FormField label="Açık Adres" for-id="addr-full" :error="errors.fullAddress" required>
          <BaseTextarea id="addr-full" v-model="addressForm.fullAddress" :rows="3" :invalid="Boolean(errors.fullAddress)" />
        </FormField>
        <div class="step-actions">
          <BaseButton variant="primary" size="lg" @click="goToShippingStep">
            Kargo Seçimine Geç →
          </BaseButton>
        </div>
      </div>

      <!-- Adım 2 -->
      <div v-else-if="currentStep === 2" class="step-card">
        <h2>2. Kargo Seçimi</h2>
        <div class="option-list">
          <label
            v-for="opt in shippingOptions"
            :key="opt.value"
            :class="['option-card', { 'option-card--active': shippingMethod === opt.value }]"
          >
            <BaseRadio v-model="shippingMethod" name="shipping" :value="opt.value" :label="opt.label" />
          </label>
        </div>
        <div class="step-actions">
          <BaseButton variant="outline" @click="currentStep = 1">← Geri</BaseButton>
          <BaseButton variant="primary" size="lg" @click="currentStep = 3">
            Ödeme Adımına Geç →
          </BaseButton>
        </div>
      </div>

      <!-- Adım 3 -->
      <div v-else class="step-card">
        <h2>3. Ödeme Bilgileri (Simülasyon)</h2>
        <div class="option-list">
          <label class="option-card">
            <BaseRadio v-model="paymentMethod" name="payment" value="kredi-karti" label="Kredi / Banka Kartı (Demo)" />
          </label>
          <label class="option-card">
            <BaseRadio v-model="paymentMethod" name="payment" value="havale" label="Havale / EFT" />
          </label>
          <label class="option-card">
            <BaseRadio v-model="paymentMethod" name="payment" value="kapida-odeme" label="Kapıda Ödeme" />
          </label>
        </div>

        <div v-if="paymentMethod === 'kredi-karti'" class="form-grid">
          <FormField label="Kart Üzerindeki İsim" for-id="card-holder" :error="errors.cardHolder" required>
            <BaseInput id="card-holder" v-model="cardHolder" placeholder="AD SOYAD" :invalid="Boolean(errors.cardHolder)" />
          </FormField>
          <FormField label="Kart Numarası (Demo)" for-id="card-number" :error="errors.cardNumber" required>
            <BaseInput id="card-number" v-model="cardNumber" placeholder="4111 1111 1111 1111" :invalid="Boolean(errors.cardNumber)" />
          </FormField>
          <FormField label="Son Kullanma (AA/YY)" for-id="card-expiry" :error="errors.cardExpiry" required>
            <BaseInput id="card-expiry" v-model="cardExpiry" placeholder="12/28" :invalid="Boolean(errors.cardExpiry)" />
          </FormField>
          <FormField label="CVV" for-id="card-cvv" :error="errors.cardCvv" required>
            <BaseInput id="card-cvv" v-model="cardCvv" placeholder="123" :invalid="Boolean(errors.cardCvv)" />
          </FormField>
        </div>

        <div class="step-actions">
          <BaseButton variant="outline" @click="currentStep = 2">← Geri</BaseButton>
          <BaseButton variant="success" size="lg" :loading="isSubmitting" @click="completeOrder">
            Siparişi Onayla (Simülasyon)
          </BaseButton>
        </div>
      </div>
    </section>

    <CheckoutSummary :show-cta="false" />
  </div>
</template>

<style scoped>
.checkout-layout {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: var(--space-5);
  align-items: start;
}

.step-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.step-card h2 {
  margin: 0;
  font-size: var(--text-xl);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}

.option-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.option-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: var(--space-3) var(--space-4);
  cursor: pointer;
}

.option-card--active {
  border-color: var(--color-primary);
  background-color: var(--color-primary-light);
}

.step-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

@media (max-width: 900px) {
  .checkout-layout,
  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
