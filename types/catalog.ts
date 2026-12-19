export type BookFormat = 'karton-kapak' | 'ciltli' | 'cep-boy'

export interface BookVariant {
  id: string
  format: BookFormat
  label: string
  price: number
  listPrice: number
  stock: number
  isbn: string
}

export interface Book {
  id: string
  slug: string
  title: string
  subtitle?: string
  authorId: string
  authorName: string
  authorSlug: string
  publisherId: string
  publisherName: string
  publisherSlug: string
  categoryIds: string[]
  primaryCategorySlug: string
  coverImage: string
  gallery: string[]
  listPrice: number
  price: number
  discountRate: number
  rating: number
  reviewCount: number
  pageCount: number
  publishYear: number
  language: string
  paperType: string
  dimensions: string
  isbn: string
  description: string
  stock: number
  isBestseller: boolean
  isNewRelease: boolean
  isFeatured: boolean
  badges: string[]
  variants: BookVariant[]
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  icon?: string
  parentId?: string | null
  bookCount: number
}

export interface Publisher {
  id: string
  slug: string
  name: string
  logoText: string
  description: string
  foundedYear?: number
  bookCount: number
}

export interface Author {
  id: string
  slug: string
  name: string
  bio: string
  avatar: string
  country: string
  bookCount: number
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  discountBadge: string
  bannerImage: string
  bookIds: string[]
  startDate: string
  endDate: string
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  ctaLabel: string
  targetUrl: string
  image: string
  backgroundColor: string
  order: number
}

export interface ApiMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  meta?: ApiMeta
  message?: string
}

export interface ApiErrorResponse {
  success: false
  error: {
    code: string
    message: string
  }
}

export interface BookQueryParams {
  page?: number
  limit?: number
  category?: string
  publisher?: string
  author?: string
  minPrice?: number
  maxPrice?: number
  sort?: 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest'
  q?: string
  inStock?: boolean
}
