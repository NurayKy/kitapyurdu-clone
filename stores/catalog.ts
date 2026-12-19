import { defineStore } from 'pinia'
import type { ApiResponse, Author, Banner, Campaign, Category, Publisher } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const publishers = ref<Publisher[]>([])
  const authors = ref<Author[]>([])
  const campaigns = ref<Campaign[]>([])
  const banners = ref<Banner[]>([])
  const isLoaded = ref(false)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetchReferenceData = async () => {
    if (isLoaded.value || isLoading.value) return
    const config = useRuntimeConfig()
    const baseUrl = config.public.apiBaseUrl
    isLoading.value = true
    error.value = null

    try {
      const [catRes, pubRes, autRes, cmpRes, bnrRes] = await Promise.all([
        $fetch<ApiResponse<Category[]>>(`${baseUrl}/categories`),
        $fetch<ApiResponse<Publisher[]>>(`${baseUrl}/publishers`),
        $fetch<ApiResponse<Author[]>>(`${baseUrl}/authors`),
        $fetch<ApiResponse<Campaign[]>>(`${baseUrl}/campaigns`),
        $fetch<ApiResponse<Banner[]>>(`${baseUrl}/banners`)
      ])
      categories.value = catRes.data
      publishers.value = pubRes.data
      authors.value = autRes.data
      campaigns.value = cmpRes.data
      banners.value = bnrRes.data
      isLoaded.value = true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Katalog verileri yüklenemedi.'
    } finally {
      isLoading.value = false
    }
  }

  const getCategoryBySlug = (slug: string) =>
    categories.value.find((c) => c.slug === slug)

  const getPublisherBySlug = (slug: string) =>
    publishers.value.find((p) => p.slug === slug)

  const getAuthorBySlug = (slug: string) =>
    authors.value.find((a) => a.slug === slug)

  return {
    categories,
    publishers,
    authors,
    campaigns,
    banners,
    isLoaded,
    isLoading,
    error,
    fetchReferenceData,
    getCategoryBySlug,
    getPublisherBySlug,
    getAuthorBySlug
  }
})
