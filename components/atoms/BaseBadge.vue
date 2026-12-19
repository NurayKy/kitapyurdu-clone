<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral'
  size?: 'sm' | 'md'
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'sm'
})
</script>

<template>
  <span :class="['base-badge', `base-badge--${variant}`, `base-badge--${size}`]">
    <slot />
  </span>
</template>

<style scoped>
.base-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
}

.base-badge--sm {
  padding: 0.2rem 0.45rem;
  font-size: 0.7rem;
}

.base-badge--md {
  padding: 0.3rem 0.6rem;
  font-size: var(--text-xs);
}

.base-badge--primary {
  background-color: var(--color-primary);
  color: #ffffff;
}

.base-badge--success {
  background-color: var(--color-success);
  color: #ffffff;
}

.base-badge--danger {
  background-color: var(--color-danger);
  color: #ffffff;
}

.base-badge--warning {
  background-color: var(--color-warning);
  color: #ffffff;
}

.base-badge--info {
  background-color: var(--color-info);
  color: #ffffff;
}

.base-badge--neutral {
  background-color: #ececec;
  color: var(--color-text);
}
</style>
