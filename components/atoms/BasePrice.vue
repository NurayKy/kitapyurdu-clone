<script setup lang="ts">
interface Props {
  amount: number
  strikethrough?: boolean
  size?: 'sm' | 'md' | 'lg'
  accent?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  strikethrough: false,
  size: 'md',
  accent: false
})

const formatted = computed(() => {
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(props.amount)
})
</script>

<template>
  <span
    :class="[
      'base-price',
      `base-price--${size}`,
      { 'base-price--strike': strikethrough, 'base-price--accent': accent }
    ]"
  >
    {{ formatted }} TL
  </span>
</template>

<style scoped>
.base-price {
  font-weight: 700;
  color: var(--color-text);
  white-space: nowrap;
}

.base-price--sm {
  font-size: var(--text-xs);
}

.base-price--md {
  font-size: var(--text-base);
}

.base-price--lg {
  font-size: var(--text-xl);
}

.base-price--strike {
  font-weight: 400;
  color: var(--color-text-light);
  text-decoration: line-through;
}

.base-price--accent {
  color: var(--color-primary-dark);
}
</style>
