<script setup lang="ts">
interface Props {
  ctaLabel?: string
  showCta?: boolean
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  ctaLabel: 'Alışverişi Tamamla',
  showCta: true,
  loading: false
})

const emit = defineEmits<{
  submit: []
}>()

const cart = useCartStore()
</script>

<template>
  <aside class="checkout-summary">
    <h2 class="checkout-summary__title">Sipariş Özeti</h2>

    <div class="checkout-summary__rows">
      <div class="checkout-summary__row">
        <span>Ürünler ({{ cart.itemCount }} adet)</span>
        <BasePrice :amount="cart.listSubtotal" size="sm" />
      </div>
      <div v-if="cart.discountTotal > 0" class="checkout-summary__row checkout-summary__row--discount">
        <span>Toplam İndirim</span>
        <span>-{{ cart.discountTotal.toFixed(2) }} TL</span>
      </div>
      <div class="checkout-summary__row">
        <span>Kargo</span>
        <span v-if="cart.shippingFee === 0" class="checkout-summary__free">Ücretsiz</span>
        <BasePrice v-else :amount="cart.shippingFee" size="sm" />
      </div>
    </div>

    <BaseDivider />

    <div class="checkout-summary__total">
      <span>Genel Toplam</span>
      <BasePrice :amount="cart.total" accent size="lg" />
    </div>

    <BaseButton
      v-if="showCta"
      variant="primary"
      size="lg"
      block
      :loading="loading"
      :disabled="cart.items.length === 0"
      @click="emit('submit')"
    >
      {{ ctaLabel }}
    </BaseButton>

    <p class="checkout-summary__note">
      <BaseIcon name="shield" :size="14" /> Gerçek ödeme alınmaz; bu adım eğitim amaçlı simüle edilir.
    </p>
  </aside>
</template>

<style scoped>
.checkout-summary {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
  position: sticky;
  top: 6rem;
}

.checkout-summary__title {
  margin: 0 0 var(--space-4);
  font-size: var(--text-lg);
}

.checkout-summary__rows {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  font-size: var(--text-sm);
}

.checkout-summary__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.checkout-summary__row--discount {
  color: var(--color-success-dark);
  font-weight: 600;
}

.checkout-summary__free {
  color: var(--color-success-dark);
  font-weight: 700;
}

.checkout-summary__total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
  margin-bottom: var(--space-4);
}

.checkout-summary__note {
  margin: var(--space-3) 0 0;
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}
</style>
