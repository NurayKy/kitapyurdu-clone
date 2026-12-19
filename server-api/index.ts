import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express, { type Request, type Response, type NextFunction } from 'express'
import cors from 'cors'
import type {
  ApiMeta,
  ApiResponse,
  Author,
  Banner,
  Book,
  Campaign,
  Category,
  Publisher
} from '../types'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, 'data')

function readJson<T>(fileName: string): T {
  const filePath = path.join(dataDir, fileName)
  const raw = fs.readFileSync(filePath, 'utf8')
  return JSON.parse(raw) as T
}

const books = readJson<Book[]>('books.json')
const categories = readJson<Category[]>('categories.json')
const publishers = readJson<Publisher[]>('publishers.json')
const authors = readJson<Author[]>('authors.json')
const campaigns = readJson<Campaign[]>('campaigns.json')
const banners = readJson<Banner[]>('banners.json')

const app = express()
const port = Number(process.env.API_PORT || 3001)

app.use(cors())
app.use(express.json())

function sendSuccess<T>(res: Response, data: T, meta?: ApiMeta, status = 200): void {
  const payload: ApiResponse<T> = { success: true, data }
  if (meta) payload.meta = meta
  res.status(status).json(payload)
}

function sendError(res: Response, status: number, code: string, message: string): void {
  res.status(status).json({
    success: false,
    error: { code, message }
  })
}

function parseQueryString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function parseNumber(value: unknown, fallback: number): number {
  const num = Number(value)
  return Number.isFinite(num) && num >= 0 ? num : fallback
}

function filterSortPaginateBooks(query: Request['query']): { items: Book[]; meta: ApiMeta } {
  const categorySlug = parseQueryString(query.category)
  const publisherSlug = parseQueryString(query.publisher)
  const authorSlug = parseQueryString(query.author)
  const searchTerm = parseQueryString(query.q).toLocaleLowerCase('tr-TR')
  const sort = parseQueryString(query.sort) || 'popular'
  const minPrice = parseQueryString(query.minPrice) ? Number(query.minPrice) : null
  const maxPrice = parseQueryString(query.maxPrice) ? Number(query.maxPrice) : null
  const inStockOnly = parseQueryString(query.inStock) === 'true'

  const page = Math.max(1, parseNumber(query.page, 1))
  const limit = Math.min(48, Math.max(1, parseNumber(query.limit, 12)))

  let filtered = [...books]

  if (categorySlug) {
    const matchedCat = categories.find((c) => c.slug === categorySlug || c.id === categorySlug)
    if (matchedCat) {
      filtered = filtered.filter((b) => b.categoryIds.includes(matchedCat.id))
    } else {
      filtered = []
    }
  }

  if (publisherSlug) {
    filtered = filtered.filter(
      (b) => b.publisherSlug === publisherSlug || b.publisherId === publisherSlug
    )
  }

  if (authorSlug) {
    filtered = filtered.filter((b) => b.authorSlug === authorSlug || b.authorId === authorSlug)
  }

  if (searchTerm) {
    filtered = filtered.filter(
      (b) =>
        b.title.toLocaleLowerCase('tr-TR').includes(searchTerm) ||
        b.authorName.toLocaleLowerCase('tr-TR').includes(searchTerm) ||
        b.publisherName.toLocaleLowerCase('tr-TR').includes(searchTerm) ||
        b.isbn.includes(searchTerm)
    )
  }

  if (minPrice !== null && Number.isFinite(minPrice)) {
    filtered = filtered.filter((b) => b.price >= minPrice)
  }

  if (maxPrice !== null && Number.isFinite(maxPrice)) {
    filtered = filtered.filter((b) => b.price <= maxPrice)
  }

  if (inStockOnly) {
    filtered = filtered.filter((b) => b.stock > 0)
  }

  switch (sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
      break
    case 'newest':
      filtered.sort((a, b) => b.publishYear - a.publishYear || b.reviewCount - a.reviewCount)
      break
    case 'popular':
    default:
      filtered.sort((a, b) => b.reviewCount - a.reviewCount || b.rating - a.rating)
      break
  }

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * limit
  const items = filtered.slice(start, start + limit)

  return {
    items,
    meta: { page: safePage, limit, total, totalPages }
  }
}

// 1. Sağlık kontrolü
app.get('/api/health', (_req: Request, res: Response) => {
  sendSuccess(res, {
    status: 'ok',
    service: 'kitapyurdu-clone-api',
    counts: {
      books: books.length,
      categories: categories.length,
      publishers: publishers.length,
      authors: authors.length,
      campaigns: campaigns.length,
      banners: banners.length
    },
    timestamp: new Date().toISOString()
  })
})

// 2. Kitap listesi (filtreleme, sıralama, sayfalama)
app.get('/api/books', (req: Request, res: Response) => {
  const { items, meta } = filterSortPaginateBooks(req.query)
  sendSuccess(res, items, meta)
})

// 3. Çok satanlar
app.get('/api/books/bestsellers', (req: Request, res: Response) => {
  const limit = Math.min(30, Math.max(1, parseNumber(req.query.limit, 10)))
  const list = books
    .filter((b) => b.isBestseller)
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit)
  sendSuccess(res, list)
})

// 4. Yeni çıkanlar
app.get('/api/books/new-releases', (req: Request, res: Response) => {
  const limit = Math.min(30, Math.max(1, parseNumber(req.query.limit, 10)))
  const list = books
    .filter((b) => b.isNewRelease)
    .sort((a, b) => b.publishYear - a.publishYear || b.reviewCount - a.reviewCount)
    .slice(0, limit)
  sendSuccess(res, list)
})

// 5. Öne çıkanlar
app.get('/api/books/featured', (req: Request, res: Response) => {
  const limit = Math.min(30, Math.max(1, parseNumber(req.query.limit, 10)))
  const list = books.filter((b) => b.isFeatured).slice(0, limit)
  sendSuccess(res, list)
})

// 6. Kitap detayı
app.get('/api/books/:slug', (req: Request, res: Response) => {
  const slug = String(req.params.slug)
  const book = books.find((b) => b.slug === slug || b.id === slug)
  if (!book) {
    sendError(res, 404, 'BOOK_NOT_FOUND', 'Aradığınız kitap bulunamadı.')
    return
  }
  sendSuccess(res, book)
})

// 7. Benzer kitaplar
app.get('/api/books/:slug/related', (req: Request, res: Response) => {
  const slug = String(req.params.slug)
  const current = books.find((b) => b.slug === slug || b.id === slug)
  if (!current) {
    sendError(res, 404, 'BOOK_NOT_FOUND', 'Aradığınız kitap bulunamadı.')
    return
  }
  const limit = Math.min(12, Math.max(1, parseNumber(req.query.limit, 6)))
  const related = books
    .filter(
      (b) =>
        b.id !== current.id &&
        b.categoryIds.some((catId) => current.categoryIds.includes(catId))
    )
    .slice(0, limit)
  sendSuccess(res, related)
})

// 8. Kategoriler
app.get('/api/categories', (_req: Request, res: Response) => {
  sendSuccess(res, categories)
})

// 9. Kategori detayı
app.get('/api/categories/:slug', (req: Request, res: Response) => {
  const slug = String(req.params.slug)
  const category = categories.find((c) => c.slug === slug || c.id === slug)
  if (!category) {
    sendError(res, 404, 'CATEGORY_NOT_FOUND', 'Aradığınız kategori bulunamadı.')
    return
  }
  sendSuccess(res, category)
})

// 10. Yayınevleri
app.get('/api/publishers', (_req: Request, res: Response) => {
  sendSuccess(res, publishers)
})

// 11. Yayınevi detayı
app.get('/api/publishers/:slug', (req: Request, res: Response) => {
  const slug = String(req.params.slug)
  const publisher = publishers.find((p) => p.slug === slug || p.id === slug)
  if (!publisher) {
    sendError(res, 404, 'PUBLISHER_NOT_FOUND', 'Aradığınız yayınevi bulunamadı.')
    return
  }
  sendSuccess(res, publisher)
})

// 12. Yazarlar
app.get('/api/authors', (_req: Request, res: Response) => {
  sendSuccess(res, authors)
})

// 13. Yazar detayı
app.get('/api/authors/:slug', (req: Request, res: Response) => {
  const slug = String(req.params.slug)
  const author = authors.find((a) => a.slug === slug || a.id === slug)
  if (!author) {
    sendError(res, 404, 'AUTHOR_NOT_FOUND', 'Aradığınız yazar bulunamadı.')
    return
  }
  sendSuccess(res, author)
})

// 14. Kampanyalar
app.get('/api/campaigns', (_req: Request, res: Response) => {
  sendSuccess(res, campaigns)
})

// 15. Kampanya detayı ve kampanyadaki kitaplar
app.get('/api/campaigns/:slug', (req: Request, res: Response) => {
  const slug = String(req.params.slug)
  const campaign = campaigns.find((c) => c.slug === slug || c.id === slug)
  if (!campaign) {
    sendError(res, 404, 'CAMPAIGN_NOT_FOUND', 'Aradığınız kampanya bulunamadı.')
    return
  }
  const campaignBooks = books.filter((b) => campaign.bookIds.includes(b.id))
  sendSuccess(res, { ...campaign, books: campaignBooks })
})

// 16. Bannerlar
app.get('/api/banners', (_req: Request, res: Response) => {
  const ordered = [...banners].sort((a, b) => a.order - b.order)
  sendSuccess(res, ordered)
})

// 17. Arama (filtre, sıralama, sayfalama destekli)
app.get('/api/search', (req: Request, res: Response) => {
  const { items, meta } = filterSortPaginateBooks(req.query)
  sendSuccess(res, items, meta)
})

// 18. Arama önerileri (autocomplete)
app.get('/api/search/suggestions', (req: Request, res: Response) => {
  const q = parseQueryString(req.query.q).toLocaleLowerCase('tr-TR')
  if (q.length < 2) {
    sendSuccess(res, { books: [], authors: [], publishers: [] })
    return
  }

  const matchedBooks = books
    .filter((b) => b.title.toLocaleLowerCase('tr-TR').includes(q))
    .slice(0, 5)
    .map((b) => ({ id: b.id, slug: b.slug, title: b.title, authorName: b.authorName, price: b.price, coverImage: b.coverImage }))

  const matchedAuthors = authors
    .filter((a) => a.name.toLocaleLowerCase('tr-TR').includes(q))
    .slice(0, 3)
    .map((a) => ({ id: a.id, slug: a.slug, name: a.name }))

  const matchedPublishers = publishers
    .filter((p) => p.name.toLocaleLowerCase('tr-TR').includes(q))
    .slice(0, 3)
    .map((p) => ({ id: p.id, slug: p.slug, name: p.name }))

  sendSuccess(res, {
    books: matchedBooks,
    authors: matchedAuthors,
    publishers: matchedPublishers
  })
})

// Bilinmeyen uçlar için tutarlı 404 yanıtı
app.use((req: Request, res: Response) => {
  sendError(res, 404, 'NOT_FOUND', `İstenen uç bulunamadı: ${req.method} ${req.originalUrl}`)
})

// Genel hata yakalayıcı
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[API Error]', err.message)
  sendError(res, 500, 'INTERNAL_SERVER_ERROR', 'Sunucu tarafında beklenmeyen bir hata oluştu.')
})

app.listen(port, () => {
  console.log(`Express katalog API çalışıyor: http://localhost:${port}/api`)
})
