<script setup lang="ts">
import type { SelectOption } from '~/components/atoms/BaseSelect.vue'

interface Props {
  modelValue: string
  options?: SelectOption[]
}

withDefaults(defineProps<Props>(), {
  options: () => [
    { label: 'En Popüler', value: 'popular' },
    { label: 'Fiyat: Düşükten Yükseğe', value: 'price-asc' },
    { label: 'Fiyat: Yüksekten Düşüğe', value: 'price-desc' },
    { label: 'En Yüksek Puan', value: 'rating' },
    { label: 'En Yeni Baskılar', value: 'newest' }
  ]
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="sort-dropdown">
    <span class="sort-dropdown__label">Sırala:</span>
    <BaseSelect
      :model-value="modelValue"
      :options="options"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </div>
</template>

<style scoped>
.sort-dropdown {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.sort-dropdown__label {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  white-space: nowrap;
}

.sort-dropdown :deep(.base-select) {
  min-width: 190px;
}
</style>
