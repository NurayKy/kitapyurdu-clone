<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const auth = useAuthStore()
</script>

<template>
  <div>
    <h2 class="section-title">Yorumlarım ve Değerlendirmelerim</h2>

    <div v-if="auth.reviews.length" class="review-list">
      <article v-for="rev in auth.reviews" :key="rev.id" class="review-card">
        <div class="review-card__top">
          <strong>{{ rev.title }}</strong>
          <BaseRating :value="rev.rating" />
        </div>
        <p class="review-card__date">{{ rev.createdAt.slice(0, 10) }}</p>
        <p class="review-card__text">{{ rev.comment }}</p>
      </article>
    </div>

    <EmptyState
      v-else
      title="Henüz yorumunuz yok"
      description="Kitap detay sayfalarından okuduğunuz kitaplar hakkında değerlendirme yazabilirsiniz."
      action-label="Kitaplara Göz At"
      @action="navigateTo('/')"
    />
  </div>
</template>

<style scoped>
.section-title {
  margin: 0 0 var(--space-5);
  font-size: var(--text-xl);
}

.review-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.review-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
}

.review-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.review-card__date {
  margin: 0.2rem 0;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.review-card__text {
  margin: 0;
  font-size: var(--text-sm);
}
</style>
