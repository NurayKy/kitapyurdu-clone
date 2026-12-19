<script setup lang="ts">
export interface FilterValues {
  publisher: string
  minPrice: string
  maxPrice: string
  inStock: boolean
}

const props = defineProps<{
  modelValue: FilterValues
}>()

const emit = defineEmits<{
  'update:modelValue': [value: FilterValues]
  apply: []
  reset: []
}>()

const catalog = useCatalogStore()
const ui = useUiStore()

const updateField = <K extends keyof FilterValues>(key: K, value: FilterValues[K]) => {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}

const applyAndClose = () => {
  emit('apply')
  ui.closeFilterDrawer()
}
</script>

<template>
  <aside
    :class="['filter-sidebar', { 'filter-sidebar--open': ui.isFilterDrawerOpen }]"
    aria-label="Filtreler"
  >
    <div class="filter-sidebar__header">
      <h2 class="filter-sidebar__title">Filtreler</h2>
      <button
        type="button"
        class="filter-sidebar__close"
        aria-label="Filtre panelini kapat"
        @click="ui.closeFilterDrawer()"
      >
        <BaseIcon name="close" :size="20" />
      </button>
    </div>

    <FilterGroup title="Yayınevi">
      <BaseRadio
        :model-value="modelValue.publisher"
        name="publisher-filter"
        value=""
        label="Tümü"
        @update:model-value="updateField('publisher', $event)"
      />
      <BaseRadio
        v-for="pub in catalog.publishers"
        :key="pub.id"
        :model-value="modelValue.publisher"
        name="publisher-filter"
        :value="pub.slug"
        :label="`${pub.name} (${pub.bookCount})`"
        @update:model-value="updateField('publisher', $event)"
      />
    </FilterGroup>

    <FilterGroup title="Fiyat Aralığı (TL)">
      <div class="filter-price-row">
        <BaseInput
          :model-value="modelValue.minPrice"
          type="number"
          placeholder="En az"
          @update:model-value="updateField('minPrice', $event)"
        />
        <BaseInput
          :model-value="modelValue.maxPrice"
          type="number"
          placeholder="En çok"
          @update:model-value="updateField('maxPrice', $event)"
        />
      </div>
    </FilterGroup>

    <FilterGroup title="Stok Durumu">
      <BaseCheckbox
        :model-value="modelValue.inStock"
        label="Sadece stokta olanlar"
        @update:model-value="updateField('inStock', $event)"
      />
    </FilterGroup>

    <div class="filter-sidebar__actions">
      <BaseButton variant="primary" block @click="applyAndClose">
        Filtreleri Uygula
      </BaseButton>
      <BaseButton variant="outline" block @click="emit('reset')">
        Temizle
      </BaseButton>
    </div>
  </aside>
  <div
    v-if="ui.isFilterDrawerOpen"
    class="filter-backdrop"
    @click="ui.closeFilterDrawer()"
  />
</template>

<style scoped>
.filter-sidebar {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
}

.filter-sidebar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-2);
}

.filter-sidebar__title {
  margin: 0;
  font-size: var(--text-base);
}

.filter-sidebar__close {
  display: none;
  border: none;
  background: transparent;
  cursor: pointer;
}

.filter-price-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2);
}

.filter-sidebar__actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.filter-backdrop {
  display: none;
}

@media (max-width: 900px) {
  .filter-sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: min(320px, 88vw);
    border-radius: 0;
    z-index: 90;
    overflow-y: auto;
    transform: translateX(-100%);
    transition: transform 0.25s ease;
  }

  .filter-sidebar--open {
    transform: translateX(0);
  }

  .filter-sidebar__close {
    display: inline-flex;
  }

  .filter-backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.45);
    z-index: 80;
  }
}
</style>
