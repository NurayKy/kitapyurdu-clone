export interface UserProfile {
  uid: string
  email: string
  displayName: string
  phone?: string
  avatarUrl?: string
  createdAt: string
}

export interface CartItem {
  bookId: string
  slug: string
  title: string
  authorName: string
  publisherName: string
  coverImage: string
  variantId?: string
  variantLabel?: string
  unitPrice: number
  listPrice: number
  quantity: number
  maxStock: number
}

export interface Address {
  id: string
  userId: string
  title: string
  recipientName: string
  phone: string
  city: string
  district: string
  neighborhood: string
  fullAddress: string
  postalCode?: string
  isDefault: boolean
}

export type OrderStatus = 'hazirlaniyor' | 'kargoda' | 'teslim-edildi' | 'iptal-edildi'

export interface OrderItem {
  bookId: string
  slug: string
  title: string
  authorName: string
  coverImage: string
  unitPrice: number
  quantity: number
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  items: OrderItem[]
  subtotal: number
  shippingFee: number
  discountTotal: number
  total: number
  shippingAddress: Address
  shippingMethod: string
  paymentMethod: 'kredi-karti' | 'havale' | 'kapida-odeme'
  status: OrderStatus
  createdAt: string
}

export interface Review {
  id: string
  bookId: string
  userId: string
  userName: string
  rating: number
  title: string
  comment: string
  createdAt: string
}

export interface ToastNotification {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  message: string
  durationMs?: number
}
