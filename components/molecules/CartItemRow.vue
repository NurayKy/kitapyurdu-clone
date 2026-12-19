<script setup lang="ts">
import type { CartItem } from '~/types'

interface Props {
  item: CartItem
  compact?: boolean
}

withDefaults(defineProps<Props>(), {
  compact: false
})

const emit = defineEmits<{
  updateQuantity: [quantity: number]
  remove: []
}>()
</script>

<template>
  <article :class="['cart-row', { 'cart-row--compact': compact }]">
    <NuxtLink :to="`/kitap/${item.slug}`" class="cart-row__cover-link">
      <img :src="item.coverImage" :alt="item.title" class="cart-row__cover">
    </NuxtLink>
    <div class="cart-row__info">
      <NuxtLink :to="`/kitap/${item.slug}`" class="cart-row__title">{{ item.title }}</NuxtLink>
      <p class="cart-row__meta">{{ item.authorName }} · {{ item.publisherName }}</p>
      <BaseTag v-if="item.variantLabel">{{ item.variantLabel }}</BaseTag>
      <div class="cart-row__controls">
        <QuantitySelector
          :model-value="item.quantity"
          :max="item.maxStock || 99"
          @update:model-value="emit('updateQuantity', $event)"
        />
        <BaseButton variant="ghost" size="sm" aria-label="Ürünü kaldır" @click="emit('remove')">
          <BaseIcon name="trash" :size="15" />
        </BaseButton>
      </div>
    </div>
    <div class="cart-row__price">
      <BasePrice :amount="item.unitPrice * item.quantity" accent :size="compact ? 'sm' : 'md'" />
      <BasePrice
        v-if="!compact && item.listPrice > item.unitPrice"
        :amount="item.listPrice * item.quantity"
        strikethrough
        size="sm"
      />
    </div>
  </article>
</template>

<style scoped>
.cart-row {
  display: grid;
  grid-template-columns: 72px 1fr auto;
  gap: var(--space-4);
  align-items: start;
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--color-border);
}

.cart-row--compact {
  grid-template-columns: 52px 1fr auto;
  gap: var(--space-3);
  padding: var(--space-3) 0;
}

.cart-row__cover {
  width: 100%;
  aspect-ratio: 3 / 4.4;
  object-fit: cover;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
}

.cart-row__info {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  align-items: flex-start;
}

.cart-row__title {
  font-weight: 700;
  font-size: var(--text-sm);
  color: var(--color-text);
}

.cart-row__title:hover {
  color: var(--color-primary);
}

.cart-row__meta {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.cart-row__controls {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-1);
}

.cart-row__price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.15rem;
}
</style>
