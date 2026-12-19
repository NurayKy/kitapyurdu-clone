<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

withDefaults(defineProps<Props>(), {
  size: 'md',
  label: 'Yükleniyor...'
})
</script>

<template>
  <span class="base-spinner-wrap" role="status" :aria-label="label">
    <span :class="['base-spinner', `base-spinner--${size}`]" />
  </span>
</template>

<style scoped>
.base-spinner-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.base-spinner {
  border-radius: 50%;
  border-style: solid;
  border-color: var(--color-border);
  border-top-color: var(--color-primary);
  animation: spin 0.75s linear infinite;
}

.base-spinner--sm {
  width: 1rem;
  height: 1rem;
  border-width: 2px;
}

.base-spinner--md {
  width: 1.75rem;
  height: 1.75rem;
  border-width: 3px;
}

.base-spinner--lg {
  width: 2.5rem;
  height: 2.5rem;
  border-width: 4px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
