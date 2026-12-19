<script setup lang="ts">
interface Props {
  label?: string
}

withDefaults(defineProps<Props>(), {
  label: undefined
})
</script>

<template>
  <div class="base-divider" role="separator">
    <span v-if="label" class="base-divider__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.base-divider {
  display: flex;
  align-items: center;
  width: 100%;
  gap: var(--space-3);
  margin: var(--space-4) 0;
}

.base-divider::before,
.base-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background-color: var(--color-border);
}

.base-divider__label {
  font-size: var(--text-xs);
  color: var(--color-text-light);
  white-space: nowrap;
}
</style>
