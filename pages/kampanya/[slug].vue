<script setup lang="ts">
import type { ApiResponse, Book, Campaign } from '~/types'

interface CampaignDetail extends Campaign {
  books: Book[]
}

const route = useRoute()
const config = useRuntimeConfig()

const slug = computed(() => String(route.params.slug))

const { data, pending, error, refresh } = await useAsyncData(
  () => `campaign-${slug.value}`,
  () =>
    $fetch<ApiResponse<CampaignDetail>>(
      `${config.public.apiBaseUrl}/campaigns/${encodeURIComponent(slug.value)}`
    ),
  { watch: [slug] }
)

const campaign = computed(() => data.value?.data || null)

useSeoMeta({
  title: () => `${campaign.value?.title || 'Kampanya'} — KitapYurdu Klon`,
  description: () => campaign.value?.description || 'Özel kitap kampanyası.',
  ogTitle: () => `${campaign.value?.title || 'Kampanya'} — KitapYurdu Klon`,
  ogDescription: () => campaign.value?.description || 'Özel kitap kampanyası.',
  ogType: 'website'
})
</script>

<template>
  <div class="container">
    <ErrorState v-if="error" message="Kampanya bilgileri yüklenemedi." @retry="refresh" />
    <template v-else-if="campaign">
      <Breadcrumb
        :items="[
          { label: 'Ana Sayfa', to: '/' },
          { label: campaign.title }
        ]"
      />

      <header class="campaign-banner">
        <BaseBadge variant="primary" size="md">{{ campaign.discountBadge }}</BaseBadge>
        <h1 class="campaign-banner__title">{{ campaign.title }}</h1>
        <p class="campaign-banner__desc">{{ campaign.description }}</p>
        <p class="campaign-banner__dates">
          Geçerlilik: {{ campaign.startDate }} — {{ campaign.endDate }}
        </p>
      </header>

      <BookGrid :books="campaign.books" :loading="pending" />
    </template>
  </div>
</template>

<style scoped>
.campaign-banner {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 5px solid var(--color-primary);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  margin-bottom: var(--space-5);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
}

.campaign-banner__title {
  margin: 0;
  font-size: var(--text-2xl);
}

.campaign-banner__desc {
  margin: 0;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.campaign-banner__dates {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-text-light);
}
</style>
