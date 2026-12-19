import { defineStore } from 'pinia'

const STORAGE_KEY = 'ky_favorite_ids'

export const useFavoritesStore = defineStore('favorites', () => {
  const bookIds = ref<string[]>([])
  const hydrated = ref(false)

  const count = computed(() => bookIds.value.length)

  const isFavorite = (bookId: string) => bookIds.value.includes(bookId)

  const persist = () => {
    if (!import.meta.client) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookIds.value))
    } catch {
      // Yok say
    }
  }

  const hydrate = () => {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        bookIds.value = JSON.parse(raw) as string[]
      }
    } catch {
      bookIds.value = []
    }
  }

  const toggle = (bookId: string): boolean => {
    if (bookIds.value.includes(bookId)) {
      bookIds.value = bookIds.value.filter((id) => id !== bookId)
      persist()
      return false
    }
    bookIds.value.push(bookId)
    persist()
    return true
  }

  const remove = (bookId: string) => {
    bookIds.value = bookIds.value.filter((id) => id !== bookId)
    persist()
  }

  return {
    bookIds,
    count,
    isFavorite,
    hydrate,
    toggle,
    remove
  }
})
