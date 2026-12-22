export default defineNuxtPlugin(() => {
  // İstemci tarafında localStorage verilerini güvenli şekilde yükler (hidrasyon uyuşmazlığını önler)
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const auth = useAuthStore()
  const ui = useUiStore()

  cart.hydrate()
  favorites.hydrate()
  auth.hydrate()
  ui.hydrateTheme()
})
