import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '~/stores/cart'
import type { Book, BookVariant } from '~/types'

const sampleBook: Book = {
  id: 'book-test-1',
  slug: 'ornek-kitap',
  title: 'Örnek Roman',
  subtitle: '',
  authorId: 'author-1',
  authorSlug: 'ornek-yazar',
  authorName: 'Örnek Yazar',
  publisherId: 'pub-1',
  publisherSlug: 'ornek-yayinevi',
  publisherName: 'Örnek Yayınevi',
  categoryIds: ['cat-1'],
  primaryCategorySlug: 'roman',
  isbn: '9780000000001',
  pageCount: 250,
  publishYear: 2024,
  language: 'Türkçe',
  paperType: '2. Hamur',
  dimensions: '13.5 x 21 cm',
  listPrice: 300,
  price: 200,
  discountRate: 33,
  rating: 4.5,
  reviewCount: 42,
  stock: 5,
  coverImage: '/covers/book-001.svg',
  gallery: ['/covers/book-001.svg'],
  description: 'Test açıklaması',
  isBestseller: true,
  isNewRelease: false,
  isFeatured: true,
  badges: ['Çok Satan'],
  variants: []
}

const hardcoverVariant: BookVariant = {
  id: 'var-hardcover',
  format: 'ciltli',
  label: 'Ciltli Özel Baskı',
  price: 350,
  listPrice: 450,
  stock: 3,
  isbn: '9780000000002'
}

describe('useCartStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('kitap ekler, ara toplam ve indirimi doğru hesaplar', () => {
    const cart = useCartStore()
    cart.addItem(sampleBook, 2)

    expect(cart.itemCount).toBe(2)
    expect(cart.listSubtotal).toBe(600)
    expect(cart.subtotal).toBe(400)
    expect(cart.discountTotal).toBe(200)
    expect(cart.shippingFee).toBe(49.9)
    expect(cart.remainingForFreeShipping).toBe(100)
    expect(cart.total).toBe(449.9)
  })

  it('500 TL ve üzeri sepette kargo ücretsiz olur', () => {
    const cart = useCartStore()
    cart.addItem(sampleBook, 3)

    expect(cart.subtotal).toBe(600)
    expect(cart.shippingFee).toBe(0)
    expect(cart.remainingForFreeShipping).toBe(0)
    expect(cart.total).toBe(600)
  })

  it('stok sınırını aşmaya izin vermez', () => {
    const cart = useCartStore()
    cart.addItem(sampleBook, 20)
    expect(cart.itemCount).toBe(5)
  })

  it('aynı kitabın farklı baskı varyantlarını ayrı satır olarak tutar', () => {
    const cart = useCartStore()
    cart.addItem(sampleBook, 1)
    cart.addItem(sampleBook, 1, hardcoverVariant)

    expect(cart.items).toHaveLength(2)
    expect(cart.subtotal).toBe(550)
    expect(cart.shippingFee).toBe(0)
  })

  it('adet 0 veya altına düştüğünde ürünü sepetten siler ve clear sepeti boşaltır', () => {
    const cart = useCartStore()
    cart.addItem(sampleBook, 2)
    cart.updateQuantity(sampleBook.id, 0)
    expect(cart.itemCount).toBe(0)
    expect(cart.shippingFee).toBe(0)

    cart.addItem(sampleBook, 1)
    cart.clear()
    expect(cart.items).toHaveLength(0)
  })
})
