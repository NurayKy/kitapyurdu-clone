import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, 'data')
const coversDir = path.join(__dirname, '..', 'public', 'covers')

fs.mkdirSync(dataDir, { recursive: true })
fs.mkdirSync(coversDir, { recursive: true })

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

const categoriesRaw = [
  { id: 'cat-1', name: 'Edebiyat', description: 'Türk ve dünya edebiyatından seçkin eserler.' },
  { id: 'cat-2', name: 'Roman', description: 'Klasik ve çağdaş roman koleksiyonları.' },
  { id: 'cat-3', name: 'Tarih', description: 'Osmanlı, Türkiye ve dünya tarihi incelemeleri.' },
  { id: 'cat-4', name: 'Felsefe', description: 'Düşünce tarihi, etik ve modern felsefe kitapları.' },
  { id: 'cat-5', name: 'Bilim', description: 'Popüler bilim, fizik, biyoloji ve teknoloji.' },
  { id: 'cat-6', name: 'Kişisel Gelişim', description: 'Alışkanlık, verimlilik ve iletişim rehberleri.' },
  { id: 'cat-7', name: 'Çocuk Kitapları', description: 'Okul öncesi ve ilkokul yaş gruplarına özel.' },
  { id: 'cat-8', name: 'Psikoloji', description: 'İnsan davranışı, gelişim ve bilişsel psikoloji.' },
  { id: 'cat-9', name: 'Ekonomi ve İş', description: 'Piyasalar, girişimcilik ve yönetim kitapları.' },
  { id: 'cat-10', name: 'Şiir', description: 'Modern ve klasik şiir antolojileri.' },
  { id: 'cat-11', name: 'Polisiye ve Gerilim', description: 'Gizem, dedektiflik ve sürükleyici kurgular.' },
  { id: 'cat-12', name: 'Çizgi Roman', description: 'Grafik romanlar ve illüstrasyonlu seriler.' }
]

const publishersRaw = [
  { id: 'pub-1', name: 'Anadolu Yayınları', logoText: 'AY', foundedYear: 1988, description: 'Edebiyat ve tarih alanında köklü yayıncılık.' },
  { id: 'pub-2', name: 'Boğaziçi Kitap', logoText: 'BK', foundedYear: 1995, description: 'Akademik, felsefe ve düşünce kitapları.' },
  { id: 'pub-3', name: 'Çınar Basım', logoText: 'ÇB', foundedYear: 2001, description: 'Çağdaş roman ve gençlik edebiyatı.' },
  { id: 'pub-4', name: 'Deniz Edebiyat', logoText: 'DE', foundedYear: 1992, description: 'Şiir, deneme ve seçkin çeviri eserler.' },
  { id: 'pub-5', name: 'Gölge Kitabevi', logoText: 'GK', foundedYear: 2007, description: 'Polisiye, gerilim ve çizgi roman uzmanı.' },
  { id: 'pub-6', name: 'Kale Yayınları', logoText: 'KY', foundedYear: 1984, description: 'Araştırma, tarih ve kültür dizileri.' },
  { id: 'pub-7', name: 'Mavi Kalem', logoText: 'MK', foundedYear: 2010, description: 'Çocuk kitapları ve eğitim serileri.' },
  { id: 'pub-8', name: 'Nar Kitap', logoText: 'NK', foundedYear: 2004, description: 'Psikoloji ve kişisel gelişim eserleri.' },
  { id: 'pub-9', name: 'Pusula Basım', logoText: 'PB', foundedYear: 1999, description: 'Bilim, teknoloji ve ekonomi yayınları.' },
  { id: 'pub-10', name: 'Zirve Yayınları', logoText: 'ZY', foundedYear: 2013, description: 'Çok satan güncel kurgu ve deneme kitapları.' }
]

const authorsRaw = [
  { id: 'aut-1', name: 'Selim Aras', country: 'Türkiye', bio: 'Ödüllü romancı ve edebiyat eleştirmeni.' },
  { id: 'aut-2', name: 'Defne Karahan', country: 'Türkiye', bio: 'Tarihsel kurgu ve şehir anlatıları yazarı.' },
  { id: 'aut-3', name: 'Kerem Yalçın', country: 'Türkiye', bio: 'Popüler bilim ve fizik araştırmacısı.' },
  { id: 'aut-4', name: 'Eylül Demirtaş', country: 'Türkiye', bio: 'Psikoloji ve insan ilişkileri üzerine yazılar kaleme alır.' },
  { id: 'aut-5', name: 'Mert Özdemir', country: 'Türkiye', bio: 'Polisiye ve gerilim türünde sürükleyici eserler üretir.' },
  { id: 'aut-6', name: 'Zeynep Aksoy', country: 'Türkiye', bio: 'Çocuk edebiyatı ve masal yazarı.' },
  { id: 'aut-7', name: 'Burak Şahin', country: 'Türkiye', bio: 'Ekonomi, girişimcilik ve iş stratejisi danışmanı.' },
  { id: 'aut-8', name: 'Aslı Aydın', country: 'Türkiye', bio: 'Modern şiir ve deneme kitaplarıyla tanınır.' },
  { id: 'aut-9', name: 'Emre Kılıç', country: 'Türkiye', bio: 'Osmanlı ve Cumhuriyet tarihi üzerine çalışan akademisyen.' },
  { id: 'aut-10', name: 'Ceren Yıldırım', country: 'Türkiye', bio: 'Felsefe ve etik üzerine çeviri ve inceleme yazarı.' },
  { id: 'aut-11', name: 'Kaan Çetin', country: 'Türkiye', bio: 'Kişisel gelişim ve alışkanlık yönetimi eğitmeni.' },
  { id: 'aut-12', name: 'İrem Koç', country: 'Türkiye', bio: 'Grafik roman çizeri ve hikaye anlatıcısı.' },
  { id: 'aut-13', name: 'Hakan Arslan', country: 'Türkiye', bio: 'Çağdaş Türk edebiyatında kısa öykü ve roman yazarı.' },
  { id: 'aut-14', name: 'Melis Öztürk', country: 'Türkiye', bio: 'Gelişim psikolojisi ve aile rehberliği uzmanı.' },
  { id: 'aut-15', name: 'Onur Güneş', country: 'Türkiye', bio: 'Evren, astronomi ve bilim tarihi yazarı.' },
  { id: 'aut-16', name: 'Derya Kaplan', country: 'Türkiye', bio: 'Dünya edebiyatı çevirmeni ve romancı.' }
]

const palette = [
  ['#2c3e50', '#4ca1af'],
  ['#8e44ad', '#c0392b'],
  ['#16a085', '#2c3e50'],
  ['#d35400', '#f39c12'],
  ['#1f4037', '#99f2c8'],
  ['#373b44', '#4286f4'],
  ['#5f2c82', '#49a09d'],
  ['#3a1c71', '#d76d77'],
  ['#0f2027', '#2c5364'],
  ['#4b6cb7', '#182848']
]

const titleAdjectives = [
  'Kayıp', 'Sessiz', 'Karanlık', 'Uzak', 'Altın', 'Gümüş', 'Mavi', 'Sonsuz', 'Büyük', 'Küçük',
  'Gizli', 'Eski', 'Yeni', 'Kırık', 'Derin', 'Yüksek', 'Soğuk', 'Sıcak'
]

const titleNounsByCat = {
  'cat-1': ['Mektuplar', 'Defterler', 'Anlatılar', 'Gölgeler', 'Kıyılar', 'İzler', 'Günlükler', 'Yollar', 'Pencereler'],
  'cat-2': ['Şehir', 'Ev', 'Köprü', 'Tren', 'Liman', 'Bahçe', 'Otel', 'Ada', 'Kule'],
  'cat-3': ['İmparatorluk', 'Savaşlar', 'Medeniyet', 'Anadolu', 'Devrim', 'Kayıtlar', 'Hanedan', 'Seferler', 'Chronik'],
  'cat-4': ['Akıl', 'Varlık', 'Özgürlük', 'Erdem', 'Zaman', 'Anlam', 'Düşünce', 'Bilgelik', 'Sorgu'],
  'cat-5': ['Kozmos', 'Atom', 'Zeka', 'Genom', 'Işık', 'Kuantum', 'Evrim', 'Enerji', 'Gezegen'],
  'cat-6': ['Odak', 'Disiplin', 'Alışkanlıklar', 'Denge', 'Adımlar', 'Cesaret', 'Ritim', 'Ustalık', 'Sabah'],
  'cat-7': ['Orman', 'Ejderha', 'Yıldız', 'Kedi', 'Bulut', 'Gemi', 'Masal', 'Harita', 'Saat'],
  'cat-8': ['Zihin', 'Hafıza', 'Duygular', 'Bilinç', 'Bağlanma', 'Rüya', 'Korku', 'Empati', 'Ayna'],
  'cat-9': ['Piyasa', 'Strateji', 'Girişim', 'Sermaye', 'Liderlik', 'Gelecek', 'Değer', 'Büyüme', 'Karar'],
  'cat-10': ['Dizeler', 'Rüzgar', 'Gece', 'Deniz', 'Aşk', 'Güz', 'Nehir', 'Şarkı', 'Sabır'],
  'cat-11': ['Soruşturma', 'Dosya', 'Cinayet', 'Tuzak', 'İpucu', 'Geceyarısı', 'Tanık', 'Kaçış', 'Şifre'],
  'cat-12': ['Macera', 'Efsane', 'Savaşçı', 'Sokak', 'Portal', 'Gölge', 'Kaptan', 'Kayıt', 'Döngü']
}

function createBookCoverSvg(title, author, publisher, colors, filename) {
  const [c1, c2] = colors
  const words = title.split(' ')
  const line1 = escapeXml(words.slice(0, 2).join(' '))
  const line2 = escapeXml(words.slice(2).join(' '))
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="440" viewBox="0 0 300 440">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}" />
      <stop offset="100%" stop-color="${c2}" />
    </linearGradient>
    <linearGradient id="spine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="rgba(0,0,0,0.38)" />
      <stop offset="50%" stop-color="rgba(255,255,255,0.12)" />
      <stop offset="100%" stop-color="rgba(0,0,0,0.08)" />
    </linearGradient>
  </defs>
  <rect width="300" height="440" rx="6" fill="url(#g)" />
  <rect x="0" y="0" width="18" height="440" rx="2" fill="url(#spine)" />
  <rect x="26" y="18" width="256" height="404" rx="3" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="1.2" />
  <rect x="26" y="18" width="256" height="62" fill="rgba(0,0,0,0.16)" />
  <text x="154" y="54" text-anchor="middle" fill="rgba(255,255,255,0.92)" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" letter-spacing="2.2">${escapeXml(publisher.toLocaleUpperCase('tr-TR'))}</text>
  <text x="154" y="168" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="25" font-weight="bold">${line1}</text>
  ${line2 ? `<text x="154" y="204" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="22" font-weight="bold">${line2}</text>` : ''}
  <line x1="104" y1="230" x2="204" y2="230" stroke="rgba(255,255,255,0.55)" stroke-width="1.2" />
  <polygon points="154,254 166,274 154,294 142,274" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.45)" stroke-width="1" />
  <rect x="26" y="346" width="256" height="76" fill="rgba(0,0,0,0.18)" />
  <text x="154" y="382" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="15.5" font-weight="700">${escapeXml(author)}</text>
  <text x="154" y="405" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" letter-spacing="1.8">ROMAN / ÖRNEK BASKI</text>
</svg>`
  fs.writeFileSync(path.join(coversDir, filename), svg, 'utf8')
}

const books = []
let bookCounter = 1

for (const cat of categoriesRaw) {
  const nouns = titleNounsByCat[cat.id]
  // 12 categories * 9 books = 108 books (>= 100 requirement)
  for (let i = 0; i < 9; i++) {
    const id = `book-${String(bookCounter).padStart(3, '0')}`
    const adj = titleAdjectives[(bookCounter + i) % titleAdjectives.length]
    const noun = nouns[i % nouns.length]
    const title = `${adj} ${noun}`
    const slug = `${slugify(title)}-${bookCounter}`
    const author = authorsRaw[(bookCounter * 3 + i) % authorsRaw.length]
    const publisher = publishersRaw[(bookCounter + i * 2) % publishersRaw.length]
    const listPrice = 120 + ((bookCounter * 17) % 340)
    const discountRate = [10, 15, 20, 25, 30, 35, 40][bookCounter % 7]
    const price = Number((listPrice * (1 - discountRate / 100)).toFixed(2))
    const rating = Number((3.6 + ((bookCounter * 7) % 14) / 10).toFixed(1))
    const reviewCount = 12 + ((bookCounter * 19) % 420)
    const pageCount = 112 + ((bookCounter * 23) % 480)
    const publishYear = 2016 + (bookCounter % 11)
    const stock = bookCounter % 17 === 0 ? 0 : 8 + ((bookCounter * 5) % 60)
    const isbn = `978605${String(1000000 + bookCounter * 137).slice(0, 7)}`
    const coverFile = `${id}.svg`
    const coverUrl = `/covers/${coverFile}`
    const colors = palette[bookCounter % palette.length]

    createBookCoverSvg(title, author.name, publisher.name, colors, coverFile)

    const badges = []
    if (bookCounter % 5 === 0) badges.push('Çok Satan')
    if (publishYear >= 2025) badges.push('Yeni')
    if (discountRate >= 35) badges.push('Fırsat')

    const secondCat = categoriesRaw[(categoriesRaw.indexOf(cat) + 1) % categoriesRaw.length]

    books.push({
      id,
      slug,
      title,
      subtitle: `${cat.name} Dizisi — Özel Örnek Baskı`,
      authorId: author.id,
      authorName: author.name,
      authorSlug: slugify(author.name),
      publisherId: publisher.id,
      publisherName: publisher.name,
      publisherSlug: slugify(publisher.name),
      categoryIds: [cat.id, secondCat.id],
      primaryCategorySlug: slugify(cat.name),
      coverImage: coverUrl,
      gallery: [
        coverUrl,
        '/covers/preview-back.svg',
        '/covers/preview-page.svg',
        '/covers/preview-spine.svg'
      ],
      listPrice,
      price,
      discountRate,
      rating,
      reviewCount,
      pageCount,
      publishYear,
      language: 'Türkçe',
      paperType: bookCounter % 3 === 0 ? '1. Hamur' : 'Enzo Kitap Kağıdı',
      dimensions: '13.5 x 21 cm',
      isbn,
      description: `${title}, ${author.name} tarafından kaleme alınan ve ${publisher.name} etiketiyle okurlarla buluşan sürükleyici bir ${cat.name.toLowerCase()} eseridir. Bu içerik eğitim amaçlı proje kapsamında oluşturulmuş örnek bir açıklamadır.`,
      stock,
      isBestseller: bookCounter % 5 === 0,
      isNewRelease: publishYear >= 2025,
      isFeatured: bookCounter % 9 === 1,
      badges,
      variants: [
        {
          id: `${id}-karton`,
          format: 'karton-kapak',
          label: 'Karton Kapak',
          price,
          listPrice,
          stock,
          isbn
        },
        {
          id: `${id}-ciltli`,
          format: 'ciltli',
          label: 'Ciltli Özel Baskı',
          price: Number((price + 45).toFixed(2)),
          listPrice: listPrice + 60,
          stock: Math.max(0, Math.floor(stock / 2)),
          isbn: `${isbn}-C`
        }
      ]
    })

    bookCounter++
  }
}

const categories = categoriesRaw.map((c) => {
  const slug = slugify(c.name)
  return {
    ...c,
    slug,
    parentId: null,
    bookCount: books.filter((b) => b.categoryIds.includes(c.id)).length
  }
})

const publishers = publishersRaw.map((p) => {
  const slug = slugify(p.name)
  return {
    ...p,
    slug,
    bookCount: books.filter((b) => b.publisherId === p.id).length
  }
})

const authors = authorsRaw.map((a) => {
  const slug = slugify(a.name)
  return {
    ...a,
    slug,
    avatar: `/covers/book-${String((authorsRaw.indexOf(a) % 10) + 1).padStart(3, '0')}.svg`,
    bookCount: books.filter((b) => b.authorId === a.id).length
  }
})

const campaigns = [
  {
    id: 'cmp-1',
    slug: 'ayin-cok-satanlari',
    title: 'Ayın Çok Satanları',
    subtitle: '%40’a varan indirimlerle okurların favorileri',
    description: 'Bu ay en çok tercih edilen edebiyat, tarih ve bilim kitaplarında özel fırsatlar.',
    discountBadge: '%40 İndirim',
    bannerImage: '/covers/book-001.svg',
    bookIds: books.filter((b) => b.isBestseller).slice(0, 12).map((b) => b.id),
    startDate: '2026-12-01',
    endDate: '2026-12-31'
  },
  {
    id: 'cmp-2',
    slug: 'yeni-cikan-kitaplar',
    title: 'Yeni Çıkanlar Vitrini',
    subtitle: 'Raflara yeni eklenen seçkin eserler',
    description: '2025 ve 2026 yılı baskılı yeni kitapları ilk keşfeden siz olun.',
    discountBadge: 'Yeni',
    bannerImage: '/covers/book-005.svg',
    bookIds: books.filter((b) => b.isNewRelease).slice(0, 12).map((b) => b.id),
    startDate: '2026-12-01',
    endDate: '2027-01-15'
  },
  {
    id: 'cmp-3',
    slug: 'cocuk-kitaplari-senligi',
    title: 'Çocuk Kitapları Şenliği',
    subtitle: 'Küçük okurlar için büyük hayal dünyaları',
    description: 'Okul öncesi ve ilkokul yaş grubuna özel setlerde avantajlı fiyatlar.',
    discountBadge: '%35 İndirim',
    bannerImage: '/covers/book-055.svg',
    bookIds: books.filter((b) => b.primaryCategorySlug === 'cocuk-kitaplari').map((b) => b.id),
    startDate: '2026-12-10',
    endDate: '2026-12-31'
  },
  {
    id: 'cmp-4',
    slug: 'polisiye-ve-gerilim-haftasi',
    title: 'Polisiye ve Gerilim Haftası',
    subtitle: 'Nefes kesen soruşturmalar ve gizem dolu sayfalar',
    description: 'Seçili polisiye ve gerilim romanlarında sepette ekstra indirim.',
    discountBadge: '%30 İndirim',
    bannerImage: '/covers/book-091.svg',
    bookIds: books.filter((b) => b.primaryCategorySlug === 'polisiye-ve-gerilim').map((b) => b.id),
    startDate: '2026-12-15',
    endDate: '2026-12-31'
  }
]

const banners = [
  {
    id: 'bnr-1',
    title: 'Kış Okuma Festivali Başladı',
    subtitle: 'Seçili edebiyat, roman ve tarih kitaplarında %40’a varan indirim.',
    ctaLabel: 'Kampanyayı İncele',
    targetUrl: '/kampanya/ayin-cok-satanlari',
    image: '/covers/book-001.svg',
    backgroundColor: '#f37021',
    order: 1
  },
  {
    id: 'bnr-2',
    title: 'Yeni Çıkan Kitapları Keşfet',
    subtitle: 'En yeni baskılar ve özel ciltli edisyonlar tek adreste.',
    ctaLabel: 'Yeni Çıkanlar',
    targetUrl: '/kampanya/yeni-cikan-kitaplar',
    image: '/covers/book-010.svg',
    backgroundColor: '#2c3e50',
    order: 2
  },
  {
    id: 'bnr-3',
    title: 'Çocuk Kitapları Şenliği',
    subtitle: 'Genç okurlar için renkli ve eğitici hikayelerde fırsat zamanı.',
    ctaLabel: 'Çocuk Kitapları',
    targetUrl: '/kampanya/cocuk-kitaplari-senligi',
    image: '/covers/book-055.svg',
    backgroundColor: '#16a085',
    order: 3
  },
  {
    id: 'bnr-4',
    title: 'Polisiye & Gerilim Koleksiyonu',
    subtitle: 'Elinizden bırakamayacağınız sürükleyici kurgular.',
    ctaLabel: 'Koleksiyonu Gör',
    targetUrl: '/kampanya/polisiye-ve-gerilim-haftasi',
    image: '/covers/book-091.svg',
    backgroundColor: '#4b3b63',
    order: 4
  }
]

fs.writeFileSync(path.join(dataDir, 'categories.json'), JSON.stringify(categories, null, 2), 'utf8')
fs.writeFileSync(path.join(dataDir, 'publishers.json'), JSON.stringify(publishers, null, 2), 'utf8')
fs.writeFileSync(path.join(dataDir, 'authors.json'), JSON.stringify(authors, null, 2), 'utf8')
fs.writeFileSync(path.join(dataDir, 'books.json'), JSON.stringify(books, null, 2), 'utf8')
fs.writeFileSync(path.join(dataDir, 'campaigns.json'), JSON.stringify(campaigns, null, 2), 'utf8')
fs.writeFileSync(path.join(dataDir, 'banners.json'), JSON.stringify(banners, null, 2), 'utf8')

console.log(`Seed completed: ${books.length} books, ${categories.length} categories, ${publishers.length} publishers, ${authors.length} authors, ${campaigns.length} campaigns, ${banners.length} banners.`)
