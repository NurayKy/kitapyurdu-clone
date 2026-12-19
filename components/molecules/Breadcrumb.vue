<script setup lang="ts">
export interface BreadcrumbItem {
  label: string
  to?: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Sayfa yolu">
    <ol class="breadcrumb__list">
      <li v-for="(item, index) in items" :key="`${item.label}-${index}`" class="breadcrumb__item">
        <NuxtLink v-if="item.to && index < items.length - 1" :to="item.to" class="breadcrumb__link">
          {{ item.label }}
        </NuxtLink>
        <span v-else class="breadcrumb__current" aria-current="page">{{ item.label }}</span>
        <BaseIcon
          v-if="index < items.length - 1"
          name="chevron-right"
          :size="14"
          class="breadcrumb__sep"
        />
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb {
  margin-bottom: var(--space-4);
}

.breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.breadcrumb__item {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.breadcrumb__link:hover {
  color: var(--color-primary);
  text-decoration: underline;
}

.breadcrumb__current {
  color: var(--color-text);
  font-weight: 600;
}

.breadcrumb__sep {
  color: var(--color-text-light);
}
</style>
