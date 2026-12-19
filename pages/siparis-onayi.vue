<script setup lang="ts">
definePageMeta({
  layout: 'checkout'
})

const route = useRoute()
const orderNumber = computed(() =>
  typeof route.query.no === 'string' ? route.query.no : 'KY-000000'
)
</script>

<template>
  <section class="confirm-card">
    <div class="confirm-card__icon">
      <BaseIcon name="check" :size="36" />
    </div>
    <h1 class="confirm-card__title">Siparişiniz Alındı!</h1>
    <p class="confirm-card__desc">
      Sipariş Numaranız: <strong>{{ orderNumber }}</strong>
    </p>
    <p class="confirm-card__note">
      Bu işlem eğitim amaçlı bir simülasyondur. Gerçek ödeme alınmamış ve gerçek kargo çıkışı
      oluşturulmamıştır.
    </p>
    <div class="confirm-card__actions">
      <NuxtLink to="/hesabim/siparislerim">
        <BaseButton variant="primary" size="lg">Siparişlerime Git</BaseButton>
      </NuxtLink>
      <NuxtLink to="/">
        <BaseButton variant="outline" size="lg">Ana Sayfaya Dön</BaseButton>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.confirm-card {
  max-width: 560px;
  margin: var(--space-6) auto;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-8);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
}

.confirm-card__icon {
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 50%;
  background-color: #eaf6ea;
  color: var(--color-success-dark);
  display: flex;
  align-items: center;
  justify-content: center;
}

.confirm-card__title {
  margin: 0;
  font-size: var(--text-2xl);
}

.confirm-card__desc {
  margin: 0;
  font-size: var(--text-base);
}

.confirm-card__note {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.confirm-card__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-3);
}
</style>
