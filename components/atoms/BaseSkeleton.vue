<script setup lang="ts">
interface Props {
  width?: string
  height?: string
  rounded?: boolean
}

withDefaults(defineProps<Props>(), {
  width: '100%',
  height: '1rem',
  rounded: false
})
</script>

<template>
  <div
    :class="['base-skeleton', { 'base-skeleton--rounded': rounded }]"
    :style="{ width, height }"
    aria-hidden="true"
  />
</template>

<style scoped>
.base-skeleton {
  background: linear-gradient(90deg, #eeeeee 25%, #f7f7f7 50%, #eeeeee 75%);
  background-size: 200% 100%;
  border-radius: var(--radius-sm);
  animation: shimmer 1.2s ease-in-out infinite;
}

.base-skeleton--rounded {
  border-radius: var(--radius-pill);
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
