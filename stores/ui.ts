import { defineStore } from 'pinia'
import type { Book, ToastNotification } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const isMiniCartOpen = ref(false)
  const isMobileMenuOpen = ref(false)
  const isFilterDrawerOpen = ref(false)
  const isAuthModalOpen = ref(false)
  const authModalTab = ref<'login' | 'register'>('login')
  const quickViewBook = ref<Book | null>(null)
  const toasts = ref<ToastNotification[]>([])

  const openMiniCart = () => {
    isMiniCartOpen.value = true
  }

  const closeMiniCart = () => {
    isMiniCartOpen.value = false
  }

  const openMobileMenu = () => {
    isMobileMenuOpen.value = true
  }

  const closeMobileMenu = () => {
    isMobileMenuOpen.value = false
  }

  const openFilterDrawer = () => {
    isFilterDrawerOpen.value = true
  }

  const closeFilterDrawer = () => {
    isFilterDrawerOpen.value = false
  }

  const openAuthModal = (tab: 'login' | 'register' = 'login') => {
    authModalTab.value = tab
    isAuthModalOpen.value = true
  }

  const closeAuthModal = () => {
    isAuthModalOpen.value = false
  }

  const openQuickView = (book: Book) => {
    quickViewBook.value = book
  }

  const closeQuickView = () => {
    quickViewBook.value = null
  }

  const addToast = (
    message: string,
    type: ToastNotification['type'] = 'info',
    durationMs = 3500
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    toasts.value.push({ id, message, type, durationMs })
    if (import.meta.client && durationMs > 0) {
      window.setTimeout(() => {
        removeToast(id)
      }, durationMs)
    }
  }

  const removeToast = (id: string) => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return {
    isMiniCartOpen,
    isMobileMenuOpen,
    isFilterDrawerOpen,
    isAuthModalOpen,
    authModalTab,
    quickViewBook,
    toasts,
    openMiniCart,
    closeMiniCart,
    openMobileMenu,
    closeMobileMenu,
    openFilterDrawer,
    closeFilterDrawer,
    openAuthModal,
    closeAuthModal,
    openQuickView,
    closeQuickView,
    addToast,
    removeToast
  }
})
