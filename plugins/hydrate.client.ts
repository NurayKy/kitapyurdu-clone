export default defineNuxtPlugin(() => {
  // İstemci tarafında localStorage verilerini güvenli şekilde yükler (hidrasyon uyuşmazlığını önler)
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const auth = useAuthStore()

  cart.hydrate()
  favorites.hydrate()
  auth.hydrate()
})
