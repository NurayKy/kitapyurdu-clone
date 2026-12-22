import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { getAuthenticatedFirebaseUid, getFirebaseClient, logFirestoreError } from '~/utils/firebase'

const STORAGE_KEY = 'ky_favorite_ids'

export const useFavoritesStore = defineStore('favorites', () => {
  const bookIds = ref<string[]>([])
  const hydrated = ref(false)

  const count = computed(() => bookIds.value.length)

  const isFavorite = (bookId: string) => bookIds.value.includes(bookId)

  const syncFavoritesToFirestore = (uid: string) => {
    const fb = getFirebaseClient()
    if (!fb?.db) return
    setDoc(doc(fb.db, 'favorites', uid), {
      bookIds: bookIds.value,
      updatedAt: new Date().toISOString()
    }).catch((err: unknown) => logFirestoreError('favorites:write', err))
  }

  const persist = () => {
    if (!import.meta.client) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookIds.value))
    } catch {
      // Yok say
    }
    const uid = getAuthenticatedFirebaseUid()
    if (uid) syncFavoritesToFirestore(uid)
  }

  const loadFromFirestore = async (uid: string): Promise<void> => {
    const fb = getFirebaseClient()
    if (!fb?.db) return
    try {
      const snap = await getDoc(doc(fb.db, 'favorites', uid))
      if (snap.exists()) {
        const data = snap.data() as { bookIds?: string[] }
        if (Array.isArray(data.bookIds) && data.bookIds.length > 0) {
          bookIds.value = data.bookIds
          if (import.meta.client) {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookIds.value))
          }
          return
        }
      }
      // Firestore boşsa yereldeki favorileri buluta aktar
      if (bookIds.value.length > 0) {
        syncFavoritesToFirestore(uid)
      }
    } catch (err: unknown) {
      logFirestoreError('favorites:read', err)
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

  const resetLocal = () => {
    bookIds.value = []
    if (!import.meta.client) return
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Yok say
    }
  }

  return {
    bookIds,
    count,
    isFavorite,
    hydrate,
    loadFromFirestore,
    toggle,
    remove,
    resetLocal
  }
})
