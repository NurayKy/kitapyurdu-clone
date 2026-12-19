<script setup lang="ts">
import type { Book } from '~/types'

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const favorites = useFavoritesStore()
const { fetchBooks } = useBooks()

const favoriteBooks = ref<Book[]>([])
const loading = ref(true)

const loadFavorites = async () => {
  loading.value = true
  try {
    const res = await fetchBooks({ limit: 48 })
    favoriteBooks.value = res.data.filter((b) => favorites.isFavorite(b.id))
  } catch {
    favoriteBooks.value = []
  } finally {
    loading.value = false
  }
}

onMounted(loadFavorites)
watch(() => favorites.bookIds.length, loadFavorites)
</script>

<template>
  <div>
    <h2 class="section-title">Favorilerim ({{ favorites.count }})</h2>
    <BookGrid
      :books="favoriteBooks"
      :loading="loading"
      :skeleton-count="4"
      empty-title="Henüz favori kitabınız yok"
      empty-description="Beğendiğiniz kitapların kalp ikonuna tıklayarak favori listenize ekleyebilirsiniz."
    />
  </div>
</template>

<style scoped>
.section-title {
  margin: 0 0 var(--space-5);
  font-size: var(--text-xl);
}
</style>
