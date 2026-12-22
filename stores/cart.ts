import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { Book, BookVariant, CartItem } from '~/types'
import { getAuthenticatedFirebaseUid, getFirebaseClient, logFirestoreError } from '~/utils/firebase'

const STORAGE_KEY = 'ky_cart_items'
const FREE_SHIPPING_THRESHOLD = 500
const STANDARD_SHIPPING_FEE = 49.9

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const hydrated = ref(false)

  const itemCount = computed(() =>
    items.value.reduce((total, item) => total + item.quantity, 0)
  )

  const listSubtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.listPrice * item.quantity, 0)
  )

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  )

  const discountTotal = computed(() =>
    Math.max(0, Number((listSubtotal.value - subtotal.value).toFixed(2)))
  )

  const shippingFee = computed(() => {
    if (items.value.length === 0) return 0
    return subtotal.value >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE
  })

  const remainingForFreeShipping = computed(() =>
    Math.max(0, Number((FREE_SHIPPING_THRESHOLD - subtotal.value).toFixed(2)))
  )

  const total = computed(() =>
    Number((subtotal.value + shippingFee.value).toFixed(2))
  )

  const syncCartToFirestore = (uid: string) => {
    const fb = getFirebaseClient()
    if (!fb?.db) return
    setDoc(doc(fb.db, 'carts', uid), {
      items: items.value,
      updatedAt: new Date().toISOString()
    }).catch((err: unknown) => logFirestoreError('carts:write', err))
  }

  const persist = () => {
    if (!import.meta.client) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
    } catch {
      // Depolama hatası sessizce yok sayılır
    }
    const uid = getAuthenticatedFirebaseUid()
    if (uid) syncCartToFirestore(uid)
  }

  const loadFromFirestore = async (uid: string): Promise<void> => {
    const fb = getFirebaseClient()
    if (!fb?.db) return
    try {
      const snap = await getDoc(doc(fb.db, 'carts', uid))
      if (snap.exists()) {
        const data = snap.data() as { items?: CartItem[] }
        if (Array.isArray(data.items) && data.items.length > 0) {
          items.value = data.items
          if (import.meta.client) {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
          }
          return
        }
      }
      // Firestore boşsa yereldeki sepeti buluta aktar
      if (items.value.length > 0) {
        syncCartToFirestore(uid)
      }
    } catch (err: unknown) {
      logFirestoreError('carts:read', err)
    }
  }

  const hydrate = () => {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        items.value = JSON.parse(raw) as CartItem[]
      }
    } catch {
      items.value = []
    }
  }

  const addItem = (book: Book, quantity = 1, variant?: BookVariant) => {
    const variantId = variant?.id
    const existing = items.value.find(
      (i) => i.bookId === book.id && i.variantId === variantId
    )
    const maxStock = variant ? variant.stock : book.stock

    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, maxStock || 99)
    } else {
      items.value.push({
        bookId: book.id,
        slug: book.slug,
        title: book.title,
        authorName: book.authorName,
        publisherName: book.publisherName,
        coverImage: book.coverImage,
        variantId,
        variantLabel: variant?.label,
        unitPrice: variant ? variant.price : book.price,
        listPrice: variant ? variant.listPrice : book.listPrice,
        quantity: Math.min(quantity, maxStock || 99),
        maxStock: maxStock || 99
      })
    }
    persist()
  }

  const updateQuantity = (bookId: string, quantity: number, variantId?: string) => {
    const target = items.value.find(
      (i) => i.bookId === bookId && i.variantId === variantId
    )
    if (!target) return
    if (quantity <= 0) {
      removeItem(bookId, variantId)
      return
    }
    target.quantity = Math.min(quantity, target.maxStock || 99)
    persist()
  }

  const removeItem = (bookId: string, variantId?: string) => {
    items.value = items.value.filter(
      (i) => !(i.bookId === bookId && i.variantId === variantId)
    )
    persist()
  }

  const clear = () => {
    items.value = []
    persist()
  }

  const resetLocal = () => {
    items.value = []
    if (!import.meta.client) return
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Yok say
    }
  }

  return {
    items,
    itemCount,
    listSubtotal,
    subtotal,
    discountTotal,
    shippingFee,
    remainingForFreeShipping,
    total,
    hydrate,
    loadFromFirestore,
    addItem,
    updateQuantity,
    removeItem,
    clear,
    resetLocal
  }
})
