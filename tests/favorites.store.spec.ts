import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useFavoritesStore } from '~/stores/favorites'

describe('useFavoritesStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('toggle ile kitap ekler ve tekrar çağrıldığında çıkarır', () => {
    const favorites = useFavoritesStore()

    expect(favorites.toggle('book-001')).toBe(true)
    expect(favorites.count).toBe(1)
    expect(favorites.isFavorite('book-001')).toBe(true)

    expect(favorites.toggle('book-001')).toBe(false)
    expect(favorites.count).toBe(0)
    expect(favorites.isFavorite('book-001')).toBe(false)
  })

  it('remove belirtilen kitabı listeden siler', () => {
    const favorites = useFavoritesStore()
    favorites.toggle('book-001')
    favorites.toggle('book-002')
    favorites.remove('book-001')

    expect(favorites.bookIds).toEqual(['book-002'])
    expect(favorites.count).toBe(1)
  })
})
