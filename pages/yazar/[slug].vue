<script setup lang="ts">
import type { ApiResponse, Author } from '~/types'

const route = useRoute()
const config = useRuntimeConfig()
const { fetchBooks } = useBooks()

const slug = computed(() => String(route.params.slug))

const { data, pending, error, refresh } = await useAsyncData(
  () => `author-${slug.value}`,
  async () => {
    const [authorRes, booksRes] = await Promise.all([
      $fetch<ApiResponse<Author>>(`${config.public.apiBaseUrl}/authors/${encodeURIComponent(slug.value)}`),
      fetchBooks({ author: slug.value, limit: 24 })
    ])
    return { author: authorRes.data, books: booksRes.data }
  },
  { watch: [slug] }
)

useSeoMeta({
  title: () => `${data.value?.author.name || 'Yazar'} Kitapları — KitapYurdu Klon`,
  description: () => data.value?.author.bio || 'Yazar biyografisi ve kitapları.',
  ogTitle: () => `${data.value?.author.name || 'Yazar'} Kitapları — KitapYurdu Klon`,
  ogDescription: () => data.value?.author.bio || 'Yazar biyografisi ve kitapları.',
  ogType: 'profile'
})
</script>

<template>
  <div class="container">
    <ErrorState v-if="error" message="Yazar bilgileri yüklenemedi." @retry="refresh" />
    <template v-else>
      <Breadcrumb
        :items="[
          { label: 'Ana Sayfa', to: '/' },
          { label: data?.author.name || slug }
        ]"
      />

      <header v-if="data?.author" class="author-header">
        <BaseAvatar :name="data.author.name" size="lg" />
        <div>
          <h1 class="author-header__title">{{ data.author.name }}</h1>
          <p class="author-header__bio">{{ data.author.bio }}</p>
          <p class="author-header__meta">{{ data.author.country }} · {{ data.books.length }} kitap</p>
        </div>
      </header>

      <BookGrid :books="data?.books || []" :loading="pending" />
    </template>
  </div>
</template>

<style scoped>
.author-header {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  margin-bottom: var(--space-5);
}

.author-header__title {
  margin: 0;
  font-size: var(--text-2xl);
}

.author-header__bio {
  margin: var(--space-1) 0;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.author-header__meta {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-text-light);
}
</style>
