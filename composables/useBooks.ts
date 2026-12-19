import type { ApiResponse, Book, BookQueryParams } from '~/types'

export interface SearchSuggestionsResponse {
  books: Array<{
    id: string
    slug: string
    title: string
    authorName: string
    price: number
    coverImage: string
  }>
  authors: Array<{ id: string; slug: string; name: string }>
  publishers: Array<{ id: string; slug: string; name: string }>
}

export function useBooks() {
  const config = useRuntimeConfig()
  const baseUrl = config.public.apiBaseUrl

  const buildQuery = (params: BookQueryParams): Record<string, string | number | boolean> => {
    const query: Record<string, string | number | boolean> = {}
    if (params.page) query.page = params.page
    if (params.limit) query.limit = params.limit
    if (params.category) query.category = params.category
    if (params.publisher) query.publisher = params.publisher
    if (params.author) query.author = params.author
    if (params.minPrice !== undefined) query.minPrice = params.minPrice
    if (params.maxPrice !== undefined) query.maxPrice = params.maxPrice
    if (params.sort) query.sort = params.sort
    if (params.q) query.q = params.q
    if (params.inStock) query.inStock = true
    return query
  }

  const fetchBooks = (params: BookQueryParams = {}) => {
    return $fetch<ApiResponse<Book[]>>(`${baseUrl}/books`, {
      query: buildQuery(params)
    })
  }

  const fetchBookBySlug = (slug: string) => {
    return $fetch<ApiResponse<Book>>(`${baseUrl}/books/${encodeURIComponent(slug)}`)
  }

  const fetchRelatedBooks = (slug: string, limit = 6) => {
    return $fetch<ApiResponse<Book[]>>(`${baseUrl}/books/${encodeURIComponent(slug)}/related`, {
      query: { limit }
    })
  }

  const fetchBestsellers = (limit = 10) => {
    return $fetch<ApiResponse<Book[]>>(`${baseUrl}/books/bestsellers`, {
      query: { limit }
    })
  }

  const fetchNewReleases = (limit = 10) => {
    return $fetch<ApiResponse<Book[]>>(`${baseUrl}/books/new-releases`, {
      query: { limit }
    })
  }

  const fetchSuggestions = (q: string) => {
    return $fetch<ApiResponse<SearchSuggestionsResponse>>(`${baseUrl}/search/suggestions`, {
      query: { q }
    })
  }

  return {
    fetchBooks,
    fetchBookBySlug,
    fetchRelatedBooks,
    fetchBestsellers,
    fetchNewReleases,
    fetchSuggestions
  }
}
