export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return

  const cart = useCartStore()
  const ui = useUiStore()
  cart.hydrate()

  if (cart.items.length === 0) {
    ui.addToast('Ödeme adımına geçmek için sepetinizde en az 1 ürün olmalıdır.', 'warning')
    return navigateTo('/sepet')
  }
})
