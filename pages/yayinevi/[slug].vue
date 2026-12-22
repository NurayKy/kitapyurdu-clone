<script setup lang="ts">
import type { ApiResponse, Publisher } from '~/types'

const route = useRoute()
const config = useRuntimeConfig()
const { fetchBooks } = useBooks()

const slug = computed(() => String(route.params.slug))
const currentPage = ref(1)

const { data, pending, error, refresh } = await useAsyncData(
  () => `publisher-${slug.value}-${currentPage.value}`,
  async () => {
    const [pubRes, booksRes] = await Promise.all([
      $fetch<ApiResponse<Publisher>>(`${config.public.apiBaseUrl}/publishers/${encodeURIComponent(slug.value)}`),
      fetchBooks({ publisher: slug.value, page: currentPage.value, limit: 12 })
    ])
    return { publisher: pubRes.data, books: booksRes }
  },
  { watch: [slug] }
)

useSeoMeta({
  title: () => `${data.value?.publisher.name || 'Yayınevi'} Kitapları — KitapYurdu Klon`,
  description: () => data.value?.publisher.description || 'Yayınevi kitapları.',
  ogTitle: () => `${data.value?.publisher.name || 'Yayınevi'} Kitapları — KitapYurdu Klon`,
  ogDescription: () => data.value?.publisher.description || 'Yayınevi kitapları.',
  ogType: 'website'
})

const handlePage = async (page: number) => {
  currentPage.value = page
  await refresh()
}
</script>

<template>
  <div class="container">
    <ErrorState v-if="error" message="Yayınevi bilgileri yüklenemedi." @retry="refresh" />
    <template v-else>
      <Breadcrumb
        :items="[
          { label: 'Ana Sayfa', to: '/' },
          { label: data?.publisher.name || slug }
        ]"
      />

      <header v-if="data?.publisher" class="entity-header">
        <div class="entity-header__badge">{{ data.publisher.logoText }}</div>
        <div>
          <h1 class="entity-header__title">{{ data.publisher.name }}</h1>
          <p class="entity-header__desc">{{ data.publisher.description }}</p>
          <p class="entity-header__meta">
            Kuruluş: {{ data.publisher.foundedYear || '—' }} · {{ data.books.meta?.total || 0 }} kitap
          </p>
        </div>
      </header>

      <BookGrid :books="data?.books.data || []" :loading="pending" />
      <PaginationBar
        :page="data?.books.meta?.page || 1"
        :total-pages="data?.books.meta?.totalPages || 1"
        @change="handlePage"
      />
    </template>
  </div>
</template>

<style scoped>
.entity-header {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  margin-bottom: var(--space-5);
}

.entity-header__badge {
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 50%;
  background-color: var(--color-primary-light);
  color: var(--color-primary-dark);
  font-size: var(--text-2xl);
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.entity-header__title {
  margin: 0;
  font-size: var(--text-2xl);
}

.entity-header__desc {
  margin: var(--space-1) 0;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.entity-header__meta {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-text-light);
}
</style>
