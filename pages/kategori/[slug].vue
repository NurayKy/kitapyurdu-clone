<script setup lang="ts">
import type { FilterValues } from '~/components/organisms/FilterSidebar.vue'
import type { BookQueryParams } from '~/types'

const route = useRoute()
const catalog = useCatalogStore()
const ui = useUiStore()
const { fetchBooks } = useBooks()

const slug = computed(() => String(route.params.slug))
const currentPage = ref(Number(route.query.page) || 1)
const sortBy = ref<NonNullable<BookQueryParams['sort']>>(
  (route.query.sort as BookQueryParams['sort']) || 'popular'
)

const filters = ref<FilterValues>({
  publisher: typeof route.query.publisher === 'string' ? route.query.publisher : '',
  minPrice: typeof route.query.minPrice === 'string' ? route.query.minPrice : '',
  maxPrice: typeof route.query.maxPrice === 'string' ? route.query.maxPrice : '',
  inStock: route.query.inStock === 'true'
})

const category = computed(() => catalog.getCategoryBySlug(slug.value))

const { data: result, pending, error, refresh } = await useAsyncData(
  () => `category-${slug.value}`,
  async () => {
    await catalog.fetchReferenceData()
    return fetchBooks({
      category: slug.value,
      publisher: filters.value.publisher || undefined,
      minPrice: filters.value.minPrice ? Number(filters.value.minPrice) : undefined,
      maxPrice: filters.value.maxPrice ? Number(filters.value.maxPrice) : undefined,
      inStock: filters.value.inStock || undefined,
      sort: sortBy.value,
      page: currentPage.value,
      limit: 12
    })
  },
  { watch: [slug] }
)

useSeoMeta({
  title: () => `${category.value?.name || 'Kategori'} Kitapları — KitapYurdu Klon`,
  description: () => category.value?.description || 'Seçkin kitap kategorisini inceleyin.',
  ogTitle: () => `${category.value?.name || 'Kategori'} Kitapları — KitapYurdu Klon`,
  ogDescription: () => category.value?.description || 'Seçkin kitap kategorisini inceleyin.',
  ogType: 'website'
})

const applyFilters = async () => {
  currentPage.value = 1
  await refresh()
}

const resetFilters = async () => {
  filters.value = { publisher: '', minPrice: '', maxPrice: '', inStock: false }
  currentPage.value = 1
  await refresh()
}

const handleSortChange = async (value: string) => {
  sortBy.value = value as NonNullable<BookQueryParams['sort']>
  currentPage.value = 1
  await refresh()
}

const handlePageChange = async (page: number) => {
  currentPage.value = page
  await refresh()
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="container">
    <Breadcrumb
      :items="[
        { label: 'Ana Sayfa', to: '/' },
        { label: category?.name || slug }
      ]"
    />

    <header class="listing-header">
      <div>
        <h1 class="listing-header__title">{{ category?.name || 'Kategori' }}</h1>
        <p class="listing-header__desc">{{ category?.description }}</p>
      </div>
      <span class="listing-header__count">
        Toplam <strong>{{ result?.meta?.total || 0 }}</strong> kitap
      </span>
    </header>

    <div class="listing-layout">
      <FilterSidebar
        v-model="filters"
        @apply="applyFilters"
        @reset="resetFilters"
      />

      <div class="listing-content">
        <div class="listing-toolbar">
          <BaseButton variant="outline" size="sm" class="mobile-filter-btn" @click="ui.openFilterDrawer()">
            <BaseIcon name="filter" :size="15" /> Filtrele
          </BaseButton>
          <SortDropdown :model-value="sortBy" @update:model-value="handleSortChange" />
        </div>

        <ErrorState
          v-if="error"
          message="Kategori kitapları yüklenirken bir hata oluştu."
          @retry="refresh"
        />
        <template v-else>
          <BookGrid :books="result?.data || []" :loading="pending" :skeleton-count="8" />
          <PaginationBar
            :page="result?.meta?.page || 1"
            :total-pages="result?.meta?.totalPages || 1"
            @change="handlePageChange"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.listing-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
}

.listing-header__title {
  margin: 0;
  font-size: var(--text-2xl);
}

.listing-header__desc {
  margin: var(--space-1) 0 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.listing-header__count {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.listing-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: var(--space-5);
  align-items: start;
}

.listing-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
}

.mobile-filter-btn {
  display: none;
}

@media (max-width: 900px) {
  .listing-layout {
    grid-template-columns: 1fr;
  }

  .mobile-filter-btn {
    display: inline-flex;
  }
}
</style>
