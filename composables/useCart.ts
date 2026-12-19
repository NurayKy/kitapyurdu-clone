import type { Book, BookVariant } from '~/types'

export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  const addToCart = (book: Book, quantity = 1, variant?: BookVariant, openDrawer = true) => {
    if ((variant ? variant.stock : book.stock) <= 0) {
      toast.warning('Bu ürün şu anda stokta bulunmuyor.')
      return
    }
    cart.addItem(book, quantity, variant)
    toast.success(`"${book.title}" sepetinize eklendi.`)
    if (openDrawer) {
      ui.openMiniCart()
    }
  }

  return {
    items: computed(() => cart.items),
    itemCount: computed(() => cart.itemCount),
    listSubtotal: computed(() => cart.listSubtotal),
    subtotal: computed(() => cart.subtotal),
    discountTotal: computed(() => cart.discountTotal),
    shippingFee: computed(() => cart.shippingFee),
    remainingForFreeShipping: computed(() => cart.remainingForFreeShipping),
    total: computed(() => cart.total),
    addToCart,
    updateQuantity: cart.updateQuantity,
    removeItem: cart.removeItem,
    clear: cart.clear
  }
}
