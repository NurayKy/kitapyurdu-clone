<script setup lang="ts">
const ui = useUiStore()
const cart = useCartStore()

const goToCart = async () => {
  ui.closeMiniCart()
  await navigateTo('/sepet')
}

const goToCheckout = async () => {
  ui.closeMiniCart()
  await navigateTo('/odeme')
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && ui.isMiniCartOpen) {
    ui.closeMiniCart()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div v-if="ui.isMiniCartOpen" class="drawer-overlay" @click="ui.closeMiniCart()" />
  <aside
    :class="['mini-cart', { 'mini-cart--open': ui.isMiniCartOpen }]"
    aria-label="Mini sepet"
  >
    <div class="mini-cart__header">
      <h2 class="mini-cart__title">Sepetim ({{ cart.itemCount }})</h2>
      <button type="button" class="mini-cart__close" aria-label="Sepeti kapat" @click="ui.closeMiniCart()">
        <BaseIcon name="close" :size="20" />
      </button>
    </div>

    <div v-if="cart.items.length" class="mini-cart__shipping">
      <BaseIcon name="truck" :size="16" />
      <span v-if="cart.remainingForFreeShipping > 0">
        Ücretsiz kargo için <strong>{{ cart.remainingForFreeShipping.toFixed(2) }} TL</strong> daha ekleyin.
      </span>
      <span v-else>
        <strong>Tebrikler!</strong> Siparişiniz ücretsiz kargo kapsamında.
      </span>
    </div>

    <div class="mini-cart__body">
      <template v-if="cart.items.length">
        <CartItemRow
          v-for="item in cart.items"
          :key="`${item.bookId}-${item.variantId || 'std'}`"
          :item="item"
          compact
          @update-quantity="cart.updateQuantity(item.bookId, $event, item.variantId)"
          @remove="cart.removeItem(item.bookId, item.variantId)"
        />
      </template>
      <EmptyState
        v-else
        title="Sepetiniz boş"
        description="Beğendiğiniz kitapları sepete ekleyerek alışverişe başlayabilirsiniz."
      />
    </div>

    <div v-if="cart.items.length" class="mini-cart__footer">
      <div class="mini-cart__summary">
        <span>Ara Toplam</span>
        <BasePrice :amount="cart.subtotal" accent size="lg" />
      </div>
      <BaseButton variant="primary" block size="lg" @click="goToCheckout">
        Ödemeye Geç
      </BaseButton>
      <BaseButton variant="outline" block @click="goToCart">
        Sepete Git
      </BaseButton>
    </div>
  </aside>
</template>

<style scoped>
.drawer-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  z-index: 80;
}

.mini-cart {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(400px, 92vw);
  background-color: var(--color-surface);
  z-index: 90;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-md);
  transform: translateX(100%);
  transition: transform 0.25s ease;
}

.mini-cart--open {
  transform: translateX(0);
}

.mini-cart__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.mini-cart__title {
  margin: 0;
  font-size: var(--text-lg);
}

.mini-cart__close {
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0.25rem;
}

.mini-cart__shipping {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem var(--space-4);
  background-color: #eaf6ea;
  color: var(--color-success-dark);
  font-size: var(--text-xs);
}

.mini-cart__body {
  flex: 1;
  overflow-y: auto;
  padding: 0 var(--space-4);
}

.mini-cart__footer {
  padding: var(--space-4);
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.mini-cart__summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-2);
  font-weight: 600;
}
</style>
