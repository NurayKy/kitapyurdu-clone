<script setup lang="ts">
interface Props {
  page: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  change: [page: number]
}>()

const visiblePages = computed(() => {
  const pages: number[] = []
  const start = Math.max(1, props.page - 2)
  const end = Math.min(props.totalPages, props.page + 2)
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

const goTo = (target: number) => {
  if (target >= 1 && target <= props.totalPages && target !== props.page) {
    emit('change', target)
  }
}
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalama">
    <BaseButton
      variant="outline"
      size="sm"
      :disabled="page <= 1"
      aria-label="Önceki sayfa"
      @click="goTo(page - 1)"
    >
      <BaseIcon name="chevron-left" :size="15" />
    </BaseButton>

    <BaseButton
      v-for="p in visiblePages"
      :key="p"
      :variant="p === page ? 'primary' : 'outline'"
      size="sm"
      :aria-current="p === page ? 'page' : undefined"
      @click="goTo(p)"
    >
      {{ p }}
    </BaseButton>

    <BaseButton
      variant="outline"
      size="sm"
      :disabled="page >= totalPages"
      aria-label="Sonraki sayfa"
      @click="goTo(page + 1)"
    >
      <BaseIcon name="chevron-right" :size="15" />
    </BaseButton>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  margin-top: var(--space-6);
}
</style>
