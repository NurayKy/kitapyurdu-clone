<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div v-if="ui.toasts.length" class="toast-container" aria-live="polite">
    <ToastMessage
      v-for="toast in ui.toasts"
      :key="toast.id"
      :toast="toast"
      @close="ui.removeToast"
    />
  </div>
</template>

<style scoped>
.toast-container {
  position: fixed;
  bottom: var(--space-5);
  right: var(--space-5);
  z-index: 120;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

@media (max-width: 480px) {
  .toast-container {
    left: var(--space-4);
    right: var(--space-4);
    bottom: var(--space-4);
  }
}
</style>
