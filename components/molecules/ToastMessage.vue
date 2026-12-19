<script setup lang="ts">
import type { ToastNotification } from '~/types'

defineProps<{
  toast: ToastNotification
}>()

const emit = defineEmits<{
  close: [id: string]
}>()
</script>

<template>
  <div :class="['toast-msg', `toast-msg--${toast.type}`]" role="status">
    <span class="toast-msg__text">{{ toast.message }}</span>
    <button
      type="button"
      class="toast-msg__close"
      aria-label="Bildirimi kapat"
      @click="emit('close', toast.id)"
    >
      <BaseIcon name="close" :size="15" />
    </button>
  </div>
</template>

<style scoped>
.toast-msg {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  min-width: 260px;
  max-width: 380px;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  color: #ffffff;
  box-shadow: var(--shadow-md);
  font-size: var(--text-sm);
  font-weight: 500;
}

.toast-msg--success {
  background-color: var(--color-success);
}

.toast-msg--error {
  background-color: var(--color-danger);
}

.toast-msg--info {
  background-color: var(--color-info);
}

.toast-msg--warning {
  background-color: var(--color-warning);
}

.toast-msg__close {
  border: none;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
  display: inline-flex;
  padding: 0;
  opacity: 0.85;
}

.toast-msg__close:hover {
  opacity: 1;
}
</style>
