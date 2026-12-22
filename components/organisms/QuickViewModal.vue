<script setup lang="ts">
const ui = useUiStore()
const { addToCart } = useCart()

const book = computed(() => ui.quickViewBook)

const handleAdd = () => {
  if (!book.value) return
  addToCart(book.value, 1, undefined, true)
  ui.closeQuickView()
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && ui.quickViewBook) {
    ui.closeQuickView()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div v-if="book" class="qv-backdrop" @click.self="ui.closeQuickView()">
    <div class="qv-modal" role="dialog" aria-modal="true" aria-label="Hızlı ürün önizleme">
      <button type="button" class="qv-modal__close" aria-label="Kapat" @click="ui.closeQuickView()">
        <BaseIcon name="close" :size="20" />
      </button>

      <div class="qv-modal__grid">
        <div class="qv-modal__media">
          <img :src="book.coverImage" :alt="book.title" class="qv-modal__cover">
        </div>
        <div class="qv-modal__info">
          <h2 class="qv-modal__title">{{ book.title }}</h2>
          <p class="qv-modal__author">{{ book.authorName }} · {{ book.publisherName }}</p>
          <BaseRating :value="book.rating" :count="book.reviewCount" show-value />
          <p class="qv-modal__desc">{{ book.description }}</p>
          <BookPrice
            :price="book.price"
            :list-price="book.listPrice"
            :discount-rate="book.discountRate"
            size="lg"
          />
          <div class="qv-modal__actions">
            <BaseButton variant="primary" :disabled="book.stock <= 0" @click="handleAdd">
              {{ book.stock > 0 ? 'Sepete Ekle' : 'Tükendi' }}
            </BaseButton>
            <NuxtLink :to="`/kitap/${book.slug}`" @click="ui.closeQuickView()">
              <BaseButton variant="outline">Ürün Detayına Git</BaseButton>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.qv-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.qv-modal {
  position: relative;
  width: 100%;
  max-width: 680px;
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
}

.qv-modal__close {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  border: none;
  background: transparent;
  cursor: pointer;
}

.qv-modal__grid {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: var(--space-5);
}

.qv-modal__cover {
  width: 100%;
  aspect-ratio: 3 / 4.4;
  object-fit: cover;
  border-radius: var(--radius-sm);
}

.qv-modal__info {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  align-items: flex-start;
}

.qv-modal__title {
  margin: 0;
  font-size: var(--text-xl);
}

.qv-modal__author {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.qv-modal__desc {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text);
}

.qv-modal__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

@media (max-width: 600px) {
  .qv-modal__grid {
    grid-template-columns: 1fr;
  }

  .qv-modal__media {
    max-width: 150px;
    margin: 0 auto;
  }
}
</style>
