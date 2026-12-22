<script setup lang="ts">
import type { BookVariant } from '~/types'

const route = useRoute()
const { fetchBookBySlug, fetchRelatedBooks } = useBooks()
const { addToCart } = useCart()
const favorites = useFavoritesStore()
const auth = useAuthStore()
const toast = useToast()

const slug = computed(() => String(route.params.slug))

const { data: detailData, pending, error, refresh } = await useAsyncData(
  () => `book-detail-${slug.value}`,
  async () => {
    const bookRes = await fetchBookBySlug(slug.value)
    const relatedRes = await fetchRelatedBooks(slug.value, 4)
    return {
      book: bookRes.data,
      related: relatedRes.data
    }
  },
  { watch: [slug] }
)

const book = computed(() => detailData.value?.book || null)
const relatedBooks = computed(() => detailData.value?.related || [])

const selectedVariant = ref<BookVariant | undefined>(undefined)
const quantity = ref(1)
const activeImage = ref('')

const galleryImages = computed<string[]>(() => {
  if (!book.value) return []
  if (book.value.gallery && book.value.gallery.length > 0) {
    return book.value.gallery
  }
  return [book.value.coverImage]
})

const getGalleryLabel = (index: number): string => {
  const labels = ['Ön Kapak', 'Arka Kapak', 'İç Sayfa Örneği', 'Baskı & Cilt Detayı']
  return labels[index] || `Görsel ${index + 1}`
}

watch(book, (val) => {
  selectedVariant.value = val?.variants?.[0]
  quantity.value = 1
  activeImage.value = val?.gallery?.[0] || val?.coverImage || ''
}, { immediate: true })

const activePrice = computed(() => selectedVariant.value?.price ?? book.value?.price ?? 0)
const activeListPrice = computed(() => selectedVariant.value?.listPrice ?? book.value?.listPrice ?? 0)
const activeStock = computed(() => selectedVariant.value?.stock ?? book.value?.stock ?? 0)

const isFav = computed(() => (book.value ? favorites.isFavorite(book.value.id) : false))

const bookReviews = computed(() =>
  book.value ? auth.reviews.filter((r) => r.bookId === book.value!.id) : []
)

const reviewTitle = ref('')
const reviewComment = ref('')
const reviewRating = ref('5')

const submitReview = () => {
  if (!book.value) return
  if (!reviewTitle.value.trim() || !reviewComment.value.trim()) {
    toast.warning('Lütfen yorum başlığı ve metnini doldurun.')
    return
  }
  auth.addReview({
    bookId: book.value.id,
    rating: Number(reviewRating.value),
    title: reviewTitle.value.trim(),
    comment: reviewComment.value.trim()
  })
  reviewTitle.value = ''
  reviewComment.value = ''
  reviewRating.value = '5'
  toast.success('Yorumunuz eklendi.')
}

useSeoMeta({
  title: () => (book.value ? `${book.value.title} — ${book.value.authorName}` : 'Kitap Detayı'),
  description: () => book.value?.description || 'Kitap detay sayfası.',
  ogTitle: () => book.value?.title || 'Kitap Detayı',
  ogDescription: () => book.value?.description || 'Kitap detay sayfası.',
  ogType: 'book'
})
</script>

<template>
  <div class="container">
    <ErrorState
      v-if="error"
      title="Kitap bulunamadı"
      message="Aradığınız kitap kaldırılmış olabilir veya API sunucusu kapalı olabilir."
      @retry="refresh"
    />

    <div v-else-if="pending" class="detail-skeleton">
      <BaseSkeleton height="360px" />
      <BaseSkeleton height="360px" />
    </div>

    <template v-else-if="book">
      <Breadcrumb
        :items="[
          { label: 'Ana Sayfa', to: '/' },
          { label: book.primaryCategorySlug, to: `/kategori/${book.primaryCategorySlug}` },
          { label: book.title }
        ]"
      />

      <section class="detail-card">
        <div class="detail-card__media">
          <img
            :src="activeImage || book.coverImage"
            :alt="book.title"
            class="detail-card__cover"
          >
          <div v-if="galleryImages.length > 1" class="detail-gallery" role="group" aria-label="Ürün görsel galerisi">
            <button
              v-for="(imgUrl, index) in galleryImages"
              :key="imgUrl"
              type="button"
              :class="['detail-gallery__thumb', { 'detail-gallery__thumb--active': (activeImage || book.coverImage) === imgUrl }]"
              :aria-label="`${book.title} — ${getGalleryLabel(index)}`"
              :aria-pressed="(activeImage || book.coverImage) === imgUrl"
              :title="getGalleryLabel(index)"
              @click="activeImage = imgUrl"
            >
              <img :src="imgUrl" :alt="getGalleryLabel(index)">
            </button>
          </div>
        </div>

        <div class="detail-card__info">
          <div class="detail-card__badges">
            <BaseBadge v-for="badge in book.badges" :key="badge" variant="primary" size="md">
              {{ badge }}
            </BaseBadge>
            <BaseBadge v-if="activeStock > 0" variant="success" size="md">Stokta ({{ activeStock }})</BaseBadge>
            <BaseBadge v-else variant="danger" size="md">Tükendi</BaseBadge>
          </div>

          <h1 class="detail-card__title">{{ book.title }}</h1>
          <p v-if="book.subtitle" class="detail-card__subtitle">{{ book.subtitle }}</p>

          <div class="detail-card__meta">
            <span>Yazar: <NuxtLink :to="`/yazar/${book.authorSlug}`"><strong>{{ book.authorName }}</strong></NuxtLink></span>
            <span>Yayınevi: <NuxtLink :to="`/yayinevi/${book.publisherSlug}`"><strong>{{ book.publisherName }}</strong></NuxtLink></span>
          </div>

          <BaseRating :value="book.rating" :count="book.reviewCount + bookReviews.length" show-value />

          <!-- Baskı / Format varyantları -->
          <div v-if="book.variants.length" class="variant-section">
            <p class="variant-section__label">Baskı Seçeneği:</p>
            <div class="variant-section__list">
              <BaseTag
                v-for="variant in book.variants"
                :key="variant.id"
                :active="selectedVariant?.id === variant.id"
                @click="selectedVariant = variant"
              >
                {{ variant.label }} — {{ variant.price.toFixed(2) }} TL
              </BaseTag>
            </div>
          </div>

          <BookPrice
            :price="activePrice"
            :list-price="activeListPrice"
            :discount-rate="book.discountRate"
            size="lg"
          />

          <div class="detail-actions">
            <QuantitySelector v-model="quantity" :max="activeStock || 1" :disabled="activeStock <= 0" />
            <BaseButton
              variant="primary"
              size="lg"
              :disabled="activeStock <= 0"
              @click="addToCart(book, quantity, selectedVariant)"
            >
              <BaseIcon name="cart" :size="18" />
              {{ activeStock > 0 ? 'Sepete Ekle' : 'Tükendi' }}
            </BaseButton>
            <BaseButton
              variant="outline"
              size="lg"
              @click="favorites.toggle(book.id)"
            >
              <BaseIcon name="heart" :size="18" />
              {{ isFav ? 'Favorilerde' : 'Favoriye Ekle' }}
            </BaseButton>
          </div>

          <BaseDivider />

          <p class="detail-card__desc">{{ book.description }}</p>

          <!-- Kitap Künyesi -->
          <dl class="specs-grid">
            <div><dt>ISBN</dt><dd>{{ selectedVariant?.isbn || book.isbn }}</dd></div>
            <div><dt>Sayfa Sayısı</dt><dd>{{ book.pageCount }}</dd></div>
            <div><dt>Yayın Yılı</dt><dd>{{ book.publishYear }}</dd></div>
            <div><dt>Dil</dt><dd>{{ book.language }}</dd></div>
            <div><dt>Kağıt Cinsi</dt><dd>{{ book.paperType }}</dd></div>
            <div><dt>Boyut</dt><dd>{{ book.dimensions }}</dd></div>
          </dl>
        </div>
      </section>

      <!-- Yorumlar -->
      <section class="reviews-section">
        <h2 class="section-heading">Okur Yorumları ({{ bookReviews.length }})</h2>

        <form class="review-form" @submit.prevent="submitReview">
          <div class="review-form__row">
            <FormField label="Başlık" for-id="rev-title" required>
              <BaseInput id="rev-title" v-model="reviewTitle" placeholder="Kısa bir başlık" />
            </FormField>
            <FormField label="Puan" for-id="rev-rating">
              <BaseSelect
                id="rev-rating"
                v-model="reviewRating"
                :options="[
                  { label: '5 Yıldız', value: '5' },
                  { label: '4 Yıldız', value: '4' },
                  { label: '3 Yıldız', value: '3' },
                  { label: '2 Yıldız', value: '2' },
                  { label: '1 Yıldız', value: '1' }
                ]"
              />
            </FormField>
          </div>
          <FormField label="Yorumunuz" for-id="rev-comment" required>
            <BaseTextarea id="rev-comment" v-model="reviewComment" :rows="3" placeholder="Kitap hakkındaki düşünceleriniz..." />
          </FormField>
          <BaseButton type="submit" variant="secondary">Yorum Gönder</BaseButton>
        </form>

        <div v-if="bookReviews.length" class="review-list">
          <article v-for="rev in bookReviews" :key="rev.id" class="review-item">
            <div class="review-item__top">
              <strong>{{ rev.title }}</strong>
              <BaseRating :value="rev.rating" />
            </div>
            <p class="review-item__meta">{{ rev.userName }} · {{ rev.createdAt.slice(0, 10) }}</p>
            <p class="review-item__text">{{ rev.comment }}</p>
          </article>
        </div>
        <p v-else class="reviews-empty">Bu kitap için henüz yorum eklenmemiş. İlk yorumu siz yazın!</p>
      </section>

      <!-- Benzer kitaplar -->
      <section v-if="relatedBooks.length" class="related-section">
        <h2 class="section-heading">Benzer Kitaplar</h2>
        <BookGrid :books="relatedBooks" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.detail-skeleton {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: var(--space-6);
}

.detail-card {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: var(--space-6);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  margin-bottom: var(--space-6);
}

.detail-card__cover {
  width: 100%;
  aspect-ratio: 3 / 4.4;
  object-fit: cover;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}

.detail-gallery {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-2);
  margin-top: var(--space-3);
}

.detail-gallery__thumb {
  padding: 0;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  background-color: var(--color-surface);
  cursor: pointer;
  aspect-ratio: 3 / 4.4;
  transition: border-color 0.15s ease, transform 0.15s ease;
}

.detail-gallery__thumb:hover {
  border-color: var(--color-primary);
  transform: translateY(-1px);
}

.detail-gallery__thumb--active {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px rgba(232, 106, 36, 0.2);
}

.detail-gallery__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.detail-card__info {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  align-items: flex-start;
}

.detail-card__badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.detail-card__title {
  margin: 0;
  font-size: 1.75rem;
}

.detail-card__subtitle {
  margin: 0;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.detail-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  font-size: var(--text-sm);
}

.detail-card__meta a {
  color: var(--color-primary-dark);
}

.variant-section__label {
  margin: 0 0 var(--space-2);
  font-size: var(--text-sm);
  font-weight: 600;
}

.variant-section__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.detail-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.detail-card__desc {
  margin: 0;
  color: var(--color-text);
  font-size: var(--text-sm);
}

.specs-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-3);
  margin: var(--space-2) 0 0;
  padding: var(--space-4);
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: var(--text-xs);
}

.specs-grid dt {
  color: var(--color-text-muted);
  font-weight: 600;
}

.specs-grid dd {
  margin: 0.15rem 0 0;
  font-weight: 700;
}

.reviews-section,
.related-section {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  margin-bottom: var(--space-6);
}

.section-heading {
  margin: 0 0 var(--space-4);
  font-size: var(--text-xl);
}

.review-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
  padding-bottom: var(--space-5);
  border-bottom: 1px solid var(--color-border);
}

.review-form__row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--space-3);
}

.review-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.review-item {
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

.review-item__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.review-item__meta {
  margin: 0.25rem 0;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.review-item__text {
  margin: 0;
  font-size: var(--text-sm);
}

.reviews-empty {
  margin: 0;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

@media (max-width: 820px) {
  .detail-card,
  .detail-skeleton {
    grid-template-columns: 1fr;
  }

  .detail-card__media {
    max-width: 240px;
    margin: 0 auto;
  }

  .specs-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .review-form__row {
    grid-template-columns: 1fr;
  }
}
</style>
