<script setup lang="ts">
import type { Book } from '~/types'

const props = defineProps<{
  book: Book
}>()

const { addToCart } = useCart()
const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()

const isFav = computed(() => favorites.isFavorite(props.book.id))

const handleToggleFavorite = () => {
  const added = favorites.toggle(props.book.id)
  toast.info(added ? 'Favorilerinize eklendi.' : 'Favorilerden çıkarıldı.')
}
</script>

<template>
  <article class="book-card">
    <div class="book-card__media">
      <NuxtLink :to="`/kitap/${book.slug}`" class="book-card__cover-link">
        <img :src="book.coverImage" :alt="book.title" class="book-card__cover" loading="lazy">
      </NuxtLink>

      <div v-if="book.badges.length" class="book-card__badges">
        <BaseBadge v-for="badge in book.badges.slice(0, 1)" :key="badge" variant="primary" size="sm">
          {{ badge }}
        </BaseBadge>
      </div>

      <button
        type="button"
        :class="['book-card__fav', { 'book-card__fav--active': isFav }]"
        :aria-label="isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        @click="handleToggleFavorite"
      >
        <BaseIcon name="heart" :size="16" />
      </button>
    </div>

    <div class="book-card__body">
      <NuxtLink :to="`/kitap/${book.slug}`" class="book-card__title">
        {{ book.title }}
      </NuxtLink>
      <NuxtLink :to="`/yazar/${book.authorSlug}`" class="book-card__author">
        {{ book.authorName }}
      </NuxtLink>
      <NuxtLink :to="`/yayinevi/${book.publisherSlug}`" class="book-card__publisher">
        {{ book.publisherName }}
      </NuxtLink>

      <BaseRating :value="book.rating" :count="book.reviewCount" />

      <div class="book-card__footer">
        <BookPrice
          :price="book.price"
          :list-price="book.listPrice"
          :discount-rate="book.discountRate"
          size="md"
        />
        <div class="book-card__actions">
          <BaseButton
            variant="primary"
            size="sm"
            block
            :disabled="book.stock <= 0"
            @click="addToCart(book, 1)"
          >
            {{ book.stock > 0 ? 'Sepete Ekle' : 'Tükendi' }}
          </BaseButton>
          <BaseButton
            variant="ghost"
            size="sm"
            aria-label="Hızlı önizleme"
            @click="ui.openQuickView(book)"
          >
            İncele
          </BaseButton>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.book-card {
  display: flex;
  flex-direction: column;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
}

.book-card:hover {
  box-shadow: var(--shadow-md);
  border-color: #f6b385;
  transform: translateY(-2px);
}

.book-card__media {
  position: relative;
  padding: var(--space-4) var(--space-3) var(--space-3);
  background: linear-gradient(180deg, #fafafa 0%, #ffffff 100%);
  display: flex;
  justify-content: center;
  border-bottom: 1px solid #f2f2f2;
}

.book-card__cover-link {
  display: block;
  width: 100%;
  max-width: 150px;
}

.book-card__cover {
  width: 100%;
  aspect-ratio: 3 / 4.4;
  object-fit: cover;
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-sm);
}

.book-card__badges {
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  display: flex;
  gap: 0.25rem;
}

.book-card__fav {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: 1.9rem;
  height: 1.9rem;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background-color: rgba(255, 255, 255, 0.92);
  color: var(--color-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.book-card__fav--active {
  color: var(--color-danger);
  border-color: var(--color-danger);
}

.book-card__body {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: var(--space-3);
  flex: 1;
}

.book-card__title {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-text);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.4em;
}

.book-card__title:hover {
  color: var(--color-primary);
}

.book-card__author {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.book-card__publisher {
  font-size: var(--text-xs);
  color: var(--color-text-light);
}

.book-card__footer {
  margin-top: auto;
  padding-top: var(--space-3);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.book-card__actions {
  display: flex;
  gap: var(--space-1);
}
</style>
