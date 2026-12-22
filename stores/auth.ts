import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth'
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where
} from 'firebase/firestore'
import type { Address, Order, Review, UserProfile } from '~/types'
import { getAuthenticatedFirebaseUid, getFirebaseClient, logFirestoreError } from '~/utils/firebase'

const USER_KEY = 'ky_user_profile'
const ADDRESSES_KEY = 'ky_user_addresses'
const ORDERS_KEY = 'ky_user_orders'
const REVIEWS_KEY = 'ky_user_reviews'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserProfile | null>(null)
  const addresses = ref<Address[]>([])
  const orders = ref<Order[]>([])
  const reviews = ref<Review[]>([])
  const isLoading = ref(false)
  const hydrated = ref(false)

  const isAuthenticated = computed(() => user.value !== null)

  const saveLocal = <T>(key: string, data: T) => {
    if (!import.meta.client) return
    try {
      window.localStorage.setItem(key, JSON.stringify(data))
    } catch {
      // Yok say
    }
  }

  const loadLocal = <T>(key: string, fallback: T): T => {
    if (!import.meta.client) return fallback
    try {
      const raw = window.localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : fallback
    } catch {
      return fallback
    }
  }

  const hydrate = () => {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true
    user.value = loadLocal<UserProfile | null>(USER_KEY, null)
    addresses.value = loadLocal<Address[]>(ADDRESSES_KEY, [])
    orders.value = loadLocal<Order[]>(ORDERS_KEY, [])
    reviews.value = loadLocal<Review[]>(REVIEWS_KEY, [])
  }

  const getFirebase = () => getFirebaseClient()

  const loadUserDataFromFirestore = async (uid: string): Promise<void> => {
    const fb = getFirebaseClient()
    if (!fb?.db) return
    try {
      const [profileSnap, addrSnap, ordSnap, revSnap] = await Promise.all([
        getDoc(doc(fb.db, 'users', uid)),
        getDocs(query(collection(fb.db, 'addresses'), where('userId', '==', uid))),
        getDocs(query(collection(fb.db, 'orders'), where('userId', '==', uid))),
        getDocs(query(collection(fb.db, 'reviews'), where('userId', '==', uid)))
      ])

      if (profileSnap.exists()) {
        user.value = profileSnap.data() as UserProfile
        saveLocal(USER_KEY, user.value)
      }

      if (!addrSnap.empty) {
        addresses.value = addrSnap.docs.map((d) => d.data() as Address)
        saveLocal(ADDRESSES_KEY, addresses.value)
      }

      if (!ordSnap.empty) {
        orders.value = ordSnap.docs
          .map((d) => d.data() as Order)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        saveLocal(ORDERS_KEY, orders.value)
      }

      if (!revSnap.empty) {
        reviews.value = revSnap.docs
          .map((d) => d.data() as Review)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        saveLocal(REVIEWS_KEY, reviews.value)
      }

      const cartStore = useCartStore()
      const favoritesStore = useFavoritesStore()
      await Promise.all([
        cartStore.loadFromFirestore(uid),
        favoritesStore.loadFromFirestore(uid)
      ])
    } catch (err: unknown) {
      logFirestoreError('userData:read', err)
    }
  }

  const login = async (email: string, password: string): Promise<void> => {
    isLoading.value = true
    try {
      const fb = getFirebase()
      if (fb?.isConfigured && fb.auth) {
        const cred = await signInWithEmailAndPassword(fb.auth, email, password)
        user.value = {
          uid: cred.user.uid,
          email: cred.user.email || email,
          displayName: cred.user.displayName || email.split('@')[0] || 'Okur',
          createdAt: new Date().toISOString()
        }
        await loadUserDataFromFirestore(cred.user.uid)
      } else {
        // Firebase anahtarları henüz girilmediyse yerel demo oturumu aç
        user.value = {
          uid: `demo-${Date.now()}`,
          email,
          displayName: email.split('@')[0] || 'Demo Okur',
          createdAt: new Date().toISOString()
        }
      }
      saveLocal(USER_KEY, user.value)
    } finally {
      isLoading.value = false
    }
  }

  const register = async (displayName: string, email: string, password: string): Promise<void> => {
    isLoading.value = true
    try {
      const fb = getFirebase()
      if (fb?.isConfigured && fb.auth) {
        const cred = await createUserWithEmailAndPassword(fb.auth, email, password)
        await updateProfile(cred.user, { displayName })
        const profile: UserProfile = {
          uid: cred.user.uid,
          email,
          displayName,
          createdAt: new Date().toISOString()
        }
        if (fb.db) {
          await setDoc(doc(fb.db, 'users', cred.user.uid), profile)
        }
        user.value = profile
      } else {
        user.value = {
          uid: `demo-${Date.now()}`,
          email,
          displayName,
          createdAt: new Date().toISOString()
        }
      }
      saveLocal(USER_KEY, user.value)
    } finally {
      isLoading.value = false
    }
  }

  const resetPassword = async (email: string): Promise<void> => {
    const fb = getFirebase()
    if (fb?.isConfigured && fb.auth) {
      await sendPasswordResetEmail(fb.auth, email)
    }
  }

  const logout = async (): Promise<void> => {
    const fb = getFirebase()
    if (fb?.isConfigured && fb.auth) {
      await signOut(fb.auth)
    }
    user.value = null
    addresses.value = []
    orders.value = []
    reviews.value = []
    saveLocal(USER_KEY, null)
    saveLocal(ADDRESSES_KEY, [])
    saveLocal(ORDERS_KEY, [])
    saveLocal(REVIEWS_KEY, [])
    useCartStore().resetLocal()
    useFavoritesStore().resetLocal()
  }

  const updateUserProfile = (patch: Partial<Pick<UserProfile, 'displayName' | 'phone'>>) => {
    if (!user.value) return
    user.value = { ...user.value, ...patch }
    saveLocal(USER_KEY, user.value)
    const uid = getAuthenticatedFirebaseUid()
    const fb = getFirebaseClient()
    if (uid && fb?.db) {
      setDoc(doc(fb.db, 'users', uid), user.value, { merge: true }).catch((err: unknown) =>
        logFirestoreError('users:update', err)
      )
    }
  }

  const addAddress = (address: Omit<Address, 'id' | 'userId'>) => {
    const uid = getAuthenticatedFirebaseUid()
    const newAddress: Address = {
      ...address,
      id: `addr-${Date.now()}`,
      userId: uid || user.value?.uid || 'guest'
    }
    if (newAddress.isDefault) {
      addresses.value = addresses.value.map((a) => ({ ...a, isDefault: false }))
    }
    addresses.value.push(newAddress)
    saveLocal(ADDRESSES_KEY, addresses.value)
    const fb = getFirebaseClient()
    if (uid && fb?.db) {
      setDoc(doc(fb.db, 'addresses', newAddress.id), newAddress).catch((err: unknown) =>
        logFirestoreError('addresses:create', err)
      )
    }
    return newAddress
  }

  const updateAddress = (id: string, patch: Omit<Address, 'id' | 'userId'>) => {
    if (patch.isDefault) {
      addresses.value = addresses.value.map((a) => ({ ...a, isDefault: false }))
    }
    let updatedAddress: Address | undefined
    addresses.value = addresses.value.map((a) => {
      if (a.id === id) {
        updatedAddress = { ...a, ...patch }
        return updatedAddress
      }
      return a
    })
    saveLocal(ADDRESSES_KEY, addresses.value)
    const uid = getAuthenticatedFirebaseUid()
    const fb = getFirebaseClient()
    if (uid && fb?.db && updatedAddress) {
      setDoc(doc(fb.db, 'addresses', id), updatedAddress, { merge: true }).catch((err: unknown) =>
        logFirestoreError('addresses:update', err)
      )
    }
  }

  const removeAddress = (id: string) => {
    addresses.value = addresses.value.filter((a) => a.id !== id)
    saveLocal(ADDRESSES_KEY, addresses.value)
    const uid = getAuthenticatedFirebaseUid()
    const fb = getFirebaseClient()
    if (uid && fb?.db) {
      deleteDoc(doc(fb.db, 'addresses', id)).catch((err: unknown) =>
        logFirestoreError('addresses:delete', err)
      )
    }
  }

  const addOrder = (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'userId'>): Order => {
    const uid = getAuthenticatedFirebaseUid()
    const created: Order = {
      ...order,
      id: `ord-${Date.now()}`,
      orderNumber: `KY-${String(Math.floor(100000 + Math.random() * 900000))}`,
      userId: uid || user.value?.uid || 'guest',
      createdAt: new Date().toISOString()
    }
    orders.value.unshift(created)
    saveLocal(ORDERS_KEY, orders.value)
    const fb = getFirebaseClient()
    if (uid && fb?.db) {
      setDoc(doc(fb.db, 'orders', created.id), created).catch((err: unknown) =>
        logFirestoreError('orders:create', err)
      )
    }
    return created
  }

  const addReview = (review: Omit<Review, 'id' | 'userId' | 'userName' | 'createdAt'>): Review => {
    const uid = getAuthenticatedFirebaseUid()
    const created: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      userId: uid || user.value?.uid || 'guest',
      userName: user.value?.displayName || 'Okur',
      createdAt: new Date().toISOString()
    }
    reviews.value.unshift(created)
    saveLocal(REVIEWS_KEY, reviews.value)
    const fb = getFirebaseClient()
    if (uid && fb?.db) {
      setDoc(doc(fb.db, 'reviews', created.id), created).catch((err: unknown) =>
        logFirestoreError('reviews:create', err)
      )
    }
    return created
  }

  return {
    user,
    addresses,
    orders,
    reviews,
    isLoading,
    isAuthenticated,
    hydrate,
    login,
    register,
    resetPassword,
    logout,
    updateUserProfile,
    addAddress,
    updateAddress,
    removeAddress,
    addOrder,
    addReview
  }
})
