<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  block: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="['base-btn', `base-btn--${variant}`, `base-btn--${size}`, { 'base-btn--block': block }]"
    @click="emit('click', $event)"
  >
    <span v-if="loading" class="base-btn__spinner" aria-hidden="true" />
    <slot />
  </button>
</template>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
  white-space: nowrap;
}

.base-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.base-btn--block {
  width: 100%;
}

.base-btn--sm {
  padding: 0.35rem 0.7rem;
  font-size: var(--text-xs);
}

.base-btn--md {
  padding: 0.6rem 1.1rem;
  font-size: var(--text-sm);
}

.base-btn--lg {
  padding: 0.8rem 1.5rem;
  font-size: var(--text-base);
}

.base-btn--primary {
  background-color: var(--color-primary);
  color: #ffffff;
}

.base-btn--primary:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
}

.base-btn--secondary {
  background-color: var(--color-header-dark);
  color: #ffffff;
}

.base-btn--secondary:hover:not(:disabled) {
  background-color: #1f1f1f;
}

.base-btn--success {
  background-color: var(--color-success);
  color: #ffffff;
}

.base-btn--success:hover:not(:disabled) {
  background-color: var(--color-success-dark);
}

.base-btn--danger {
  background-color: var(--color-danger);
  color: #ffffff;
}

.base-btn--danger:hover:not(:disabled) {
  background-color: #b52b27;
}

.base-btn--outline {
  background-color: var(--color-surface);
  border-color: var(--color-border-strong);
  color: var(--color-text);
}

.base-btn--outline:hover:not(:disabled) {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.base-btn--ghost {
  background-color: transparent;
  color: var(--color-text);
}

.base-btn--ghost:hover:not(:disabled) {
  background-color: rgba(0, 0, 0, 0.05);
}

.base-btn__spinner {
  width: 0.9rem;
  height: 0.9rem;
  border: 2px solid rgba(255, 255, 255, 0.45);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: btn-spin 0.7s linear infinite;
}

@keyframes btn-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
