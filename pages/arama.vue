<script setup lang="ts">
import type { BookQueryParams } from '~/types'

const route = useRoute()
const { fetchBooks } = useBooks()

const searchTerm = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''))
const sortBy = ref<NonNullable<BookQueryParams['sort']>>('popular')
const currentPage = ref(1)

const { data: result, pending, error, refresh } = await useAsyncData(
  () => `search-${searchTerm.value}-${sortBy.value}-${currentPage.value}`,
  () =>
    fetchBooks({
      q: searchTerm.value || undefined,
      sort: sortBy.value,
      page: currentPage.value,
      limit: 12
    }),
  { watch: [searchTerm] }
)

useSeoMeta({
  title: () =>
    searchTerm.value ? `"${searchTerm.value}" Arama Sonuçları` : 'Kitap Arama — KitapYurdu Klon',
  description: 'Kitap adı, yazar, yayınevi veya ISBN ile arama yapın.',
  ogTitle: () =>
    searchTerm.value ? `"${searchTerm.value}" Arama Sonuçları` : 'Kitap Arama — KitapYurdu Klon',
  ogDescription: 'Kitap adı, yazar, yayınevi veya ISBN ile arama yapın.',
  ogType: 'website'
})

const handleSort = async (value: string) => {
  sortBy.value = value as NonNullable<BookQueryParams['sort']>
  currentPage.value = 1
  await refresh()
}

const handlePage = async (page: number) => {
  currentPage.value = page
  await refresh()
}
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Arama Sonuçları' }]" />

    <div class="search-header">
      <div>
        <h1 class="search-header__title">
          {{ searchTerm ? `"${searchTerm}" için arama sonuçları` : 'Tüm Kitaplar' }}
        </h1>
        <p class="search-header__meta">Toplam {{ result?.meta?.total || 0 }} sonuç bulundu</p>
      </div>
      <SortDropdown :model-value="sortBy" @update:model-value="handleSort" />
    </div>

    <ErrorState v-if="error" message="Arama yapılırken bir hata oluştu." @retry="refresh" />
    <template v-else>
      <BookGrid
        :books="result?.data || []"
        :loading="pending"
        empty-title="Aramanıza uygun kitap bulunamadı"
        empty-description="Farklı bir anahtar kelime deneyebilirsiniz."
      />
      <PaginationBar
        :page="result?.meta?.page || 1"
        :total-pages="result?.meta?.totalPages || 1"
        @change="handlePage"
      />
    </template>
  </div>
</template>

<style scoped>
.search-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
  margin-bottom: var(--space-5);
}

.search-header__title {
  margin: 0;
  font-size: var(--text-xl);
}

.search-header__meta {
  margin: var(--space-1) 0 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}
</style>
