<script setup lang="ts">
interface Props {
  price: number
  listPrice: number
  discountRate: number
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  size: 'md'
})
</script>

<template>
  <div class="book-price">
    <BaseBadge v-if="discountRate > 0" variant="danger" size="sm">
      -%{{ discountRate }}
    </BaseBadge>
    <div class="book-price__values">
      <BasePrice v-if="listPrice > price" :amount="listPrice" strikethrough size="sm" />
      <BasePrice :amount="price" accent :size="size" />
    </div>
  </div>
</template>

<style scoped>
.book-price {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.book-price__values {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
</style>
