<script setup lang="ts">
interface Props {
  title: string
  defaultOpen?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  defaultOpen: true
})

const isOpen = ref(props.defaultOpen)
</script>

<template>
  <section class="filter-group">
    <button
      type="button"
      class="filter-group__header"
      :aria-expanded="isOpen"
      @click="isOpen = !isOpen"
    >
      <span class="filter-group__title">{{ title }}</span>
      <BaseIcon
        name="chevron-down"
        :size="16"
        :class="['filter-group__icon', { 'filter-group__icon--open': isOpen }]"
      />
    </button>
    <div v-show="isOpen" class="filter-group__body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.filter-group {
  border-bottom: 1px solid var(--color-border);
  padding: var(--space-3) 0;
}

.filter-group__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  border: none;
  background: transparent;
  padding: var(--space-1) 0;
  cursor: pointer;
  color: var(--color-text);
}

.filter-group__title {
  font-size: var(--text-sm);
  font-weight: 700;
}

.filter-group__icon {
  transition: transform 0.2s ease;
}

.filter-group__icon--open {
  transform: rotate(180deg);
}

.filter-group__body {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  margin-top: var(--space-2);
}
</style>
