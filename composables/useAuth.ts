export function useAuth() {
  const auth = useAuthStore()
  const toast = useToast()

  const signIn = async (email: string, password: string) => {
    await auth.login(email, password)
    toast.success(`Hoş geldiniz, ${auth.user?.displayName || 'okur'}!`)
  }

  const signUp = async (displayName: string, email: string, password: string) => {
    await auth.register(displayName, email, password)
    toast.success('Hesabınız başarıyla oluşturuldu.')
  }

  const signOutUser = async () => {
    await auth.logout()
    toast.info('Oturumunuz kapatıldı.')
    await navigateTo('/')
  }

  return {
    user: computed(() => auth.user),
    isAuthenticated: computed(() => auth.isAuthenticated),
    isLoading: computed(() => auth.isLoading),
    addresses: computed(() => auth.addresses),
    orders: computed(() => auth.orders),
    reviews: computed(() => auth.reviews),
    signIn,
    signUp,
    signOutUser,
    resetPassword: auth.resetPassword,
    updateUserProfile: auth.updateUserProfile,
    addAddress: auth.addAddress,
    updateAddress: auth.updateAddress,
    removeAddress: auth.removeAddress,
    addOrder: auth.addOrder,
    addReview: auth.addReview
  }
}
