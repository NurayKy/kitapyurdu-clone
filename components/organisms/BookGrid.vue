<script setup lang="ts">
import type { Book } from '~/types'

interface Props {
  books: Book[]
  loading?: boolean
  skeletonCount?: number
  emptyTitle?: string
  emptyDescription?: string
}

withDefaults(defineProps<Props>(), {
  loading: false,
  skeletonCount: 8,
  emptyTitle: 'Kitap bulunamadı',
  emptyDescription: 'Filtrelerinizi değiştirerek veya farklı bir arama yaparak tekrar deneyebilirsiniz.'
})
</script>

<template>
  <div v-if="loading" class="book-grid">
    <div v-for="n in skeletonCount" :key="n" class="book-skeleton-card">
      <BaseSkeleton height="190px" />
      <BaseSkeleton height="1rem" />
      <BaseSkeleton width="65%" height="0.85rem" />
      <BaseSkeleton width="50%" height="1.2rem" />
      <BaseSkeleton height="2rem" />
    </div>
  </div>
  <div v-else-if="books.length" class="book-grid">
    <BookCard v-for="book in books" :key="book.id" :book="book" />
  </div>
  <EmptyState v-else :title="emptyTitle" :description="emptyDescription" />
</template>

<style scoped>
.book-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-4);
}

.book-skeleton-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-3);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

@media (max-width: 1024px) {
  .book-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .book-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-3);
  }
}
</style>
