import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import type { Address, Order, Review, UserProfile } from '~/types'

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

  const getFirebase = () => {
    const nuxtApp = useNuxtApp()
    return nuxtApp.$firebase as
      | {
          auth: ReturnType<typeof import('firebase/auth').getAuth> | null
          db: ReturnType<typeof import('firebase/firestore').getFirestore> | null
          isConfigured: boolean
        }
      | undefined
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
    saveLocal(USER_KEY, null)
  }

  const updateUserProfile = (patch: Partial<Pick<UserProfile, 'displayName' | 'phone'>>) => {
    if (!user.value) return
    user.value = { ...user.value, ...patch }
    saveLocal(USER_KEY, user.value)
  }

  const addAddress = (address: Omit<Address, 'id' | 'userId'>) => {
    const newAddress: Address = {
      ...address,
      id: `addr-${Date.now()}`,
      userId: user.value?.uid || 'guest'
    }
    if (newAddress.isDefault) {
      addresses.value = addresses.value.map((a) => ({ ...a, isDefault: false }))
    }
    addresses.value.push(newAddress)
    saveLocal(ADDRESSES_KEY, addresses.value)
    return newAddress
  }

  const updateAddress = (id: string, patch: Omit<Address, 'id' | 'userId'>) => {
    if (patch.isDefault) {
      addresses.value = addresses.value.map((a) => ({ ...a, isDefault: false }))
    }
    addresses.value = addresses.value.map((a) =>
      a.id === id ? { ...a, ...patch } : a
    )
    saveLocal(ADDRESSES_KEY, addresses.value)
  }

  const removeAddress = (id: string) => {
    addresses.value = addresses.value.filter((a) => a.id !== id)
    saveLocal(ADDRESSES_KEY, addresses.value)
  }

  const addOrder = (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'userId'>): Order => {
    const created: Order = {
      ...order,
      id: `ord-${Date.now()}`,
      orderNumber: `KY-${String(Math.floor(100000 + Math.random() * 900000))}`,
      userId: user.value?.uid || 'guest',
      createdAt: new Date().toISOString()
    }
    orders.value.unshift(created)
    saveLocal(ORDERS_KEY, orders.value)
    return created
  }

  const addReview = (review: Omit<Review, 'id' | 'userId' | 'userName' | 'createdAt'>): Review => {
    const created: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      userId: user.value?.uid || 'guest',
      userName: user.value?.displayName || 'Okur',
      createdAt: new Date().toISOString()
    }
    reviews.value.unshift(created)
    saveLocal(REVIEWS_KEY, reviews.value)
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
