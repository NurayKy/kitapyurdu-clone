<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const route = useRoute()
const auth = useAuthStore()

const orderId = computed(() => String(route.params.id))
const order = computed(() => auth.orders.find((o) => o.id === orderId.value) || null)
</script>

<template>
  <div>
    <NuxtLink to="/hesabim/siparislerim" class="back-link">← Siparişlerime Dön</NuxtLink>

    <template v-if="order">
      <div class="detail-top">
        <h2>Sipariş #{{ order.orderNumber }}</h2>
        <BaseBadge variant="info" size="md">{{ order.status }}</BaseBadge>
      </div>
      <p class="detail-meta">
        Tarih: {{ order.createdAt.slice(0, 10) }} · Kargo: {{ order.shippingMethod }}
      </p>

      <div class="order-items">
        <div v-for="item in order.items" :key="item.bookId" class="order-item">
          <img :src="item.coverImage" :alt="item.title" class="order-item__img">
          <div class="order-item__info">
            <NuxtLink :to="`/kitap/${item.slug}`"><strong>{{ item.title }}</strong></NuxtLink>
            <p>{{ item.authorName }} · {{ item.quantity }} adet</p>
          </div>
          <BasePrice :amount="item.unitPrice * item.quantity" accent size="sm" />
        </div>
      </div>

      <BaseDivider />

      <div class="order-address">
        <h3>Teslimat Adresi</h3>
        <p>
          <strong>{{ order.shippingAddress.recipientName }}</strong> ({{ order.shippingAddress.phone }})<br>
          {{ order.shippingAddress.fullAddress }} — {{ order.shippingAddress.district }} / {{ order.shippingAddress.city }}
        </p>
      </div>

      <div class="order-total">
        <span>Genel Toplam:</span>
        <BasePrice :amount="order.total" accent size="lg" />
      </div>
    </template>

    <EmptyState
      v-else
      title="Sipariş bulunamadı"
      description="Bu sipariş kaydı mevcut değil."
      action-label="Siparişlerime Dön"
      @action="navigateTo('/hesabim/siparislerim')"
    />
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  margin-bottom: var(--space-4);
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--color-primary-dark);
}

.detail-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.detail-top h2 {
  margin: 0;
  font-size: var(--text-xl);
}

.detail-meta {
  margin: var(--space-1) 0 var(--space-4);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.order-items {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.order-item {
  display: grid;
  grid-template-columns: 52px 1fr auto;
  align-items: center;
  gap: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: var(--space-3);
}

.order-item__img {
  width: 52px;
  aspect-ratio: 3 / 4.4;
  object-fit: cover;
  border-radius: 3px;
}

.order-item__info p {
  margin: 0.2rem 0 0;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.order-address h3 {
  margin: 0 0 var(--space-1);
  font-size: var(--text-sm);
}

.order-address p {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.order-total {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-3);
  margin-top: var(--space-4);
  font-weight: 700;
}
</style>
