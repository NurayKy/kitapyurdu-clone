<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const auth = useAuthStore()

const statusLabel = (status: string) => {
  switch (status) {
    case 'hazirlaniyor': return 'Hazırlanıyor'
    case 'kargoda': return 'Kargoda'
    case 'teslim-edildi': return 'Teslim Edildi'
    case 'iptal-edildi': return 'İptal Edildi'
    default: return status
  }
}
</script>

<template>
  <div class="orders-section">
    <h2 class="section-title">Siparişlerim</h2>

    <div v-if="auth.orders.length" class="order-list">
      <NuxtLink
        v-for="order in auth.orders"
        :key="order.id"
        :to="`/hesabim/siparislerim/${order.id}`"
        class="order-card"
      >
        <div>
          <strong>{{ order.orderNumber }}</strong>
          <p class="order-card__date">{{ order.createdAt.slice(0, 10) }} · {{ order.items.length }} ürün</p>
        </div>
        <div class="order-card__right">
          <BaseBadge variant="info" size="md">{{ statusLabel(order.status) }}</BaseBadge>
          <BasePrice :amount="order.total" accent size="md" />
        </div>
      </NuxtLink>
    </div>

    <EmptyState
      v-else
      title="Henüz siparişiniz bulunmuyor"
      description="Sepetinize kitap ekleyip ödeme adımını tamamlayarak örnek sipariş oluşturabilirsiniz."
      action-label="Alışverişe Başla"
      @action="navigateTo('/')"
    />
  </div>
</template>

<style scoped>
.section-title {
  margin: 0 0 var(--space-5);
  font-size: var(--text-xl);
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.order-card {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  transition: border-color 0.15s ease;
}

.order-card:hover {
  border-color: var(--color-primary);
}

.order-card__date {
  margin: 0.25rem 0 0;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.order-card__right {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}
</style>
