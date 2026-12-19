<script setup lang="ts">
const catalog = useCatalogStore()
const { fetchBestsellers, fetchNewReleases } = useBooks()

useSeoMeta({
  title: 'KitapYurdu Klon — Online Kitap Alışverişi',
  description: 'Çok satanlar, yeni çıkan kitaplar, yayınevleri ve kampanyalar tek adreste.',
  ogTitle: 'KitapYurdu Klon — Online Kitap Alışverişi',
  ogDescription: 'Eğitim amaçlı geliştirilmiş Nuxt 3 kitap e-ticaret ön yüz klonu.'
})

const { data: homeData, pending, error, refresh } = await useAsyncData('home-page-data', async () => {
  await catalog.fetchReferenceData()
  const [bestsellersRes, newReleasesRes] = await Promise.all([
    fetchBestsellers(8),
    fetchNewReleases(8)
  ])
  return {
    bestsellers: bestsellersRes.data,
    newReleases: newReleasesRes.data
  }
})
</script>

<template>
  <div class="container home-page">
    <ErrorState
      v-if="error"
      title="Ana sayfa verileri yüklenemedi"
      message="Express katalog API'sine (localhost:3001) ulaşılamıyor. Lütfen API sunucusunun çalıştığından emin olun."
      @retry="refresh"
    />

    <template v-else>
      <HeroCarousel v-if="catalog.banners.length" :banners="catalog.banners" />

      <!-- Kategori kısayolları -->
      <section class="home-section">
        <div class="home-section__header">
          <h2 class="home-section__title">Kategoriler</h2>
        </div>
        <div class="category-pills">
          <NuxtLink
            v-for="cat in catalog.categories"
            :key="cat.id"
            :to="`/kategori/${cat.slug}`"
            class="category-pill"
          >
            {{ cat.name }}
            <span class="category-pill__count">{{ cat.bookCount }}</span>
          </NuxtLink>
        </div>
      </section>

      <!-- Çok Satanlar -->
      <section class="home-section">
        <div class="home-section__header">
          <h2 class="home-section__title">Çok Satan Kitaplar</h2>
          <NuxtLink to="/kampanya/ayin-cok-satanlari" class="home-section__more">
            Tümünü Gör →
          </NuxtLink>
        </div>
        <BookGrid :books="homeData?.bestsellers || []" :loading="pending" :skeleton-count="8" />
      </section>

      <!-- Kampanya kartları -->
      <section v-if="catalog.campaigns.length" class="home-section">
        <div class="home-section__header">
          <h2 class="home-section__title">Öne Çıkan Kampanyalar</h2>
        </div>
        <div class="campaign-grid">
          <NuxtLink
            v-for="cmp in catalog.campaigns"
            :key="cmp.id"
            :to="`/kampanya/${cmp.slug}`"
            class="campaign-card"
          >
            <BaseBadge variant="primary" size="md">{{ cmp.discountBadge }}</BaseBadge>
            <h3 class="campaign-card__title">{{ cmp.title }}</h3>
            <p class="campaign-card__subtitle">{{ cmp.subtitle }}</p>
            <span class="campaign-card__cta">Kampanyaya Git →</span>
          </NuxtLink>
        </div>
      </section>

      <!-- Yeni Çıkanlar -->
      <section class="home-section">
        <div class="home-section__header">
          <h2 class="home-section__title">Yeni Çıkan Kitaplar</h2>
          <NuxtLink to="/kampanya/yeni-cikan-kitaplar" class="home-section__more">
            Tümünü Gör →
          </NuxtLink>
        </div>
        <BookGrid :books="homeData?.newReleases || []" :loading="pending" :skeleton-count="8" />
      </section>

      <!-- Öne Çıkan Yayınevleri -->
      <section v-if="catalog.publishers.length" class="home-section">
        <div class="home-section__header">
          <h2 class="home-section__title">Öne Çıkan Yayınevleri</h2>
        </div>
        <div class="publisher-grid">
          <NuxtLink
            v-for="pub in catalog.publishers"
            :key="pub.id"
            :to="`/yayinevi/${pub.slug}`"
            class="publisher-card"
          >
            <span class="publisher-card__logo">{{ pub.logoText }}</span>
            <span class="publisher-card__name">{{ pub.name }}</span>
          </NuxtLink>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.home-section__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}

.home-section__title {
  margin: 0;
  font-size: var(--text-xl);
  border-left: 4px solid var(--color-primary);
  padding-left: var(--space-3);
}

.home-section__more {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-primary-dark);
}

.category-pills {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.category-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.9rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  font-size: var(--text-sm);
  font-weight: 600;
  transition: all 0.15s ease;
}

.category-pill:hover {
  border-color: var(--color-primary);
  color: var(--color-primary-dark);
  background-color: var(--color-primary-light);
}

.category-pill__count {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.campaign-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-4);
}

.campaign-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  padding: var(--space-5);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: box-shadow 0.2s ease;
}

.campaign-card:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--color-primary);
}

.campaign-card__title {
  margin: 0;
  font-size: var(--text-base);
}

.campaign-card__subtitle {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.campaign-card__cta {
  margin-top: auto;
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--color-primary-dark);
}

.publisher-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--space-3);
}

.publisher-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-4);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  text-align: center;
  transition: border-color 0.15s ease;
}

.publisher-card:hover {
  border-color: var(--color-primary);
}

.publisher-card__logo {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background-color: var(--color-primary-light);
  color: var(--color-primary-dark);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
}

.publisher-card__name {
  font-size: var(--text-sm);
  font-weight: 600;
}

@media (max-width: 1024px) {
  .campaign-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .publisher-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .campaign-grid {
    grid-template-columns: 1fr;
  }

  .publisher-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
