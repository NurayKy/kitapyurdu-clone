<script setup lang="ts">
interface Props {
  active?: boolean
  removable?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false,
  removable: false
})

const emit = defineEmits<{
  click: []
  remove: []
}>()
</script>

<template>
  <span :class="['base-tag', { 'base-tag--active': active }]" @click="emit('click')">
    <slot />
    <button
      v-if="removable"
      type="button"
      class="base-tag__remove"
      aria-label="Etiketi kaldır"
      @click.stop="emit('remove')"
    >
      ×
    </button>
  </span>
</template>

<style scoped>
.base-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-surface);
  color: var(--color-text);
  font-size: var(--text-xs);
  cursor: pointer;
  transition: all 0.15s ease;
}

.base-tag--active,
.base-tag:hover {
  border-color: var(--color-primary);
  background-color: var(--color-primary-light);
  color: var(--color-primary-dark);
}

.base-tag__remove {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 0.95rem;
  line-height: 1;
  cursor: pointer;
  padding: 0;
}
</style>
