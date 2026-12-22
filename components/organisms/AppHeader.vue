<script setup lang="ts">
import type { SearchSuggestionsResponse } from '~/composables/useBooks'

const catalog = useCatalogStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const auth = useAuthStore()
const ui = useUiStore()
const { fetchSuggestions } = useBooks()

// Navigasyon kategorileri SSR sırasında da gelsin (Atomic Design: veri çekimi organism katmanında)
await useAsyncData('header-catalog-ref', () => catalog.fetchReferenceData())

const searchQuery = ref('')
const debouncedQuery = useDebounce(searchQuery, 250)
const suggestions = ref<SearchSuggestionsResponse | null>(null)
const isSuggestionsOpen = ref(false)

watch(debouncedQuery, async (q) => {
  const trimmed = q.trim()
  if (trimmed.length < 2) {
    suggestions.value = null
    return
  }
  try {
    const res = await fetchSuggestions(trimmed)
    suggestions.value = res.data
  } catch {
    suggestions.value = null
  }
})

const handleSearchSubmit = async () => {
  const q = searchQuery.value.trim()
  isSuggestionsOpen.value = false
  if (!q) return
  await navigateTo({ path: '/arama', query: { q } })
}

const closeSuggestionsDelayed = () => {
  if (import.meta.client) {
    window.setTimeout(() => {
      isSuggestionsOpen.value = false
    }, 180)
  }
}

const hasSuggestions = computed(() => {
  if (!suggestions.value) return false
  return (
    suggestions.value.books.length > 0 ||
    suggestions.value.authors.length > 0 ||
    suggestions.value.publishers.length > 0
  )
})
</script>

<template>
  <header class="app-header">
    <!-- Üst bilgi şeridi -->
    <div class="app-header__topbar">
      <div class="container app-header__topbar-inner">
        <span>500 TL ve üzeri siparişlerde ücretsiz kargo!</span>
        <div class="app-header__topbar-links">
          <NuxtLink to="/kampanya/ayin-cok-satanlari">Çok Satanlar</NuxtLink>
          <NuxtLink to="/kampanya/yeni-cikan-kitaplar">Yeni Çıkanlar</NuxtLink>
          <NuxtLink to="/sss">Yardım</NuxtLink>
        </div>
      </div>
    </div>

    <!-- Ana üst bölüm -->
    <div class="app-header__main">
      <div class="container app-header__main-inner">
        <button
          type="button"
          class="app-header__menu-btn"
          aria-label="Menüyü aç"
          @click="ui.openMobileMenu()"
        >
          <BaseIcon name="menu" :size="22" />
        </button>

        <NuxtLink to="/" class="app-header__brand">
          <span class="app-header__dot" aria-hidden="true" />
          <span class="app-header__brand-text">Kitap<strong>Yurdu</strong></span>
        </NuxtLink>

        <div class="app-header__search">
          <SearchBar
            v-model="searchQuery"
            @submit="handleSearchSubmit"
            @focus="isSuggestionsOpen = true"
            @blur="closeSuggestionsDelayed"
          />
          <div
            v-if="isSuggestionsOpen && hasSuggestions && suggestions"
            class="search-dropdown"
          >
            <div v-if="suggestions.books.length" class="search-dropdown__group">
              <p class="search-dropdown__title">Kitaplar</p>
              <NuxtLink
                v-for="book in suggestions.books"
                :key="book.id"
                :to="`/kitap/${book.slug}`"
                class="search-dropdown__item"
              >
                <img :src="book.coverImage" :alt="book.title" class="search-dropdown__thumb">
                <span class="search-dropdown__meta">
                  <strong>{{ book.title }}</strong>
                  <small>{{ book.authorName }}</small>
                </span>
                <BasePrice :amount="book.price" accent size="sm" />
              </NuxtLink>
            </div>
            <div v-if="suggestions.authors.length" class="search-dropdown__group">
              <p class="search-dropdown__title">Yazarlar</p>
              <NuxtLink
                v-for="author in suggestions.authors"
                :key="author.id"
                :to="`/yazar/${author.slug}`"
                class="search-dropdown__link"
              >
                {{ author.name }}
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="app-header__actions">
          <button
            type="button"
            class="header-action header-action--theme"
            :aria-label="ui.isDark ? 'Açık temaya geç' : 'Karanlık temaya geç'"
            :title="ui.isDark ? 'Açık tema' : 'Karanlık tema'"
            @click="ui.toggleTheme()"
          >
            <BaseIcon :name="ui.isDark ? 'sun' : 'moon'" :size="19" />
          </button>

          <NuxtLink to="/hesabim/favorilerim" class="header-action">
            <BaseIcon name="heart" :size="20" />
            <span class="header-action__label">Favoriler</span>
            <BaseBadge v-if="favorites.count > 0" variant="primary" size="sm">
              {{ favorites.count }}
            </BaseBadge>
          </NuxtLink>

          <NuxtLink v-if="auth.isAuthenticated" to="/hesabim" class="header-action">
            <BaseIcon name="user" :size="20" />
            <span class="header-action__label">{{ auth.user?.displayName || 'Hesabım' }}</span>
          </NuxtLink>
          <button v-else type="button" class="header-action" @click="ui.openAuthModal('login')">
            <BaseIcon name="user" :size="20" />
            <span class="header-action__label">Giriş Yap</span>
          </button>

          <button type="button" class="header-action header-action--cart" @click="ui.openMiniCart()">
            <BaseIcon name="cart" :size="20" />
            <span class="header-action__label">Sepetim</span>
            <BaseBadge variant="success" size="sm">{{ cart.itemCount }}</BaseBadge>
          </button>
        </div>
      </div>
    </div>

    <!-- Kategori navigasyon şeridi -->
    <nav class="app-header__nav" aria-label="Kategoriler">
      <div class="container app-header__nav-inner">
        <NuxtLink
          v-for="cat in catalog.categories.slice(0, 9)"
          :key="cat.id"
          :to="`/kategori/${cat.slug}`"
          class="app-header__nav-link"
        >
          {{ cat.name }}
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 40;
}

.app-header__topbar {
  background-color: var(--color-header-dark);
  color: #f0f0f0;
  font-size: var(--text-xs);
  padding: 0.35rem 0;
}

.app-header__topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.app-header__topbar-links {
  display: flex;
  gap: var(--space-4);
}

.app-header__topbar-links a:hover {
  color: var(--color-primary);
}

.app-header__main {
  padding: var(--space-3) 0;
}

.app-header__main-inner {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.app-header__menu-btn {
  display: none;
  border: 1px solid var(--color-border);
  background: transparent;
  padding: 0.45rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.app-header__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1.4rem;
  white-space: nowrap;
  color: var(--color-text);
}

.app-header__brand strong {
  color: var(--color-primary);
}

.app-header__dot {
  width: 0.85rem;
  height: 0.85rem;
  border-radius: 50%;
  background-color: var(--color-primary);
}

.app-header__search {
  flex: 1;
  max-width: 560px;
  position: relative;
}

.search-dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  z-index: 60;
  padding: var(--space-2);
}

.search-dropdown__group + .search-dropdown__group {
  margin-top: var(--space-2);
  border-top: 1px solid var(--color-border);
  padding-top: var(--space-2);
}

.search-dropdown__title {
  margin: 0 0 var(--space-1);
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--color-text-muted);
  padding: 0 var(--space-2);
}

.search-dropdown__item {
  display: grid;
  grid-template-columns: 32px 1fr auto;
  align-items: center;
  gap: var(--space-2);
  padding: 0.35rem var(--space-2);
  border-radius: var(--radius-sm);
}

.search-dropdown__item:hover {
  background-color: var(--color-primary-light);
}

.search-dropdown__thumb {
  width: 32px;
  height: 44px;
  object-fit: cover;
  border-radius: 2px;
}

.search-dropdown__meta {
  display: flex;
  flex-direction: column;
  font-size: var(--text-xs);
}

.search-dropdown__meta small {
  color: var(--color-text-muted);
}

.search-dropdown__link {
  display: block;
  padding: 0.35rem var(--space-2);
  font-size: var(--text-sm);
  border-radius: var(--radius-sm);
}

.search-dropdown__link:hover {
  background-color: var(--color-primary-light);
  color: var(--color-primary-dark);
}

.app-header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-left: auto;
}

.header-action {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  border: none;
  background: transparent;
  padding: 0.45rem 0.65rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
  color: var(--color-text);
  font-size: var(--text-sm);
  font-weight: 600;
  white-space: nowrap;
}

.header-action:hover {
  background-color: var(--color-primary-light);
  color: var(--color-primary-dark);
}

.header-action--cart {
  border: 1px solid var(--color-border-strong);
}

.app-header__nav {
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
}

.app-header__nav-inner {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  overflow-x: auto;
  padding-top: 0.65rem;
  padding-bottom: 0.65rem;
}

.app-header__nav-link {
  position: relative;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text);
  white-space: nowrap;
  padding-bottom: 0.15rem;
  border-bottom: 2px solid transparent;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.app-header__nav-link:hover,
.app-header__nav-link.router-link-active {
  color: var(--color-primary-dark);
  border-bottom-color: var(--color-primary);
}

@media (max-width: 900px) {
  .app-header__topbar-links,
  .header-action__label {
    display: none;
  }

  .app-header__menu-btn {
    display: inline-flex;
  }
}

@media (max-width: 640px) {
  .app-header__main-inner {
    flex-wrap: wrap;
  }

  .app-header__search {
    order: 3;
    max-width: none;
    width: 100%;
    flex-basis: 100%;
  }

  .app-header__nav {
    display: none;
  }
}
</style>
