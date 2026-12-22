<script setup lang="ts">
definePageMeta({
  layout: 'checkout'
})

useHead({ title: 'Sepetim — KitapYurdu Klon' })

const cart = useCartStore()
</script>

<template>
  <div class="cart-page">
    <h1 class="cart-page__title">Sepetim ({{ cart.itemCount }} Ürün)</h1>

    <div v-if="cart.items.length" class="cart-layout">
      <section class="cart-items-card">
        <CartItemRow
          v-for="item in cart.items"
          :key="`${item.bookId}-${item.variantId || 'std'}`"
          :item="item"
          @update-quantity="cart.updateQuantity(item.bookId, $event, item.variantId)"
          @remove="cart.removeItem(item.bookId, item.variantId)"
        />
        <div class="cart-items-card__footer">
          <NuxtLink to="/">
            <BaseButton variant="outline">← Alışverişe Devam Et</BaseButton>
          </NuxtLink>
          <BaseButton variant="ghost" @click="cart.clear()">Sepeti Temizle</BaseButton>
        </div>
      </section>

      <CheckoutSummary cta-label="Ödemeye Geç" @submit="navigateTo('/odeme')" />
    </div>

    <EmptyState
      v-else
      title="Sepetinizde ürün bulunmuyor"
      description="Binlerce kitap arasından beğendiklerinizi sepete ekleyerek başlayabilirsiniz."
      action-label="Kitapları Keşfet"
      @action="navigateTo('/')"
    />
  </div>
</template>

<style scoped>
.cart-page__title {
  margin: 0 0 var(--space-5);
  font-size: var(--text-2xl);
}

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: var(--space-5);
  align-items: start;
}

.cart-items-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 0 var(--space-5) var(--space-5);
}

.cart-items-card__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--space-4);
}

@media (max-width: 900px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }
}
</style>
