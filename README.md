# KitapYurdu Klon — Web Programlama Dönem Projesi

Eğitim amaçlı geliştirilmiş **Nuxt 3 · Vue 3 · TypeScript · Pinia · SSR/SSG/CSR · Firebase · Express** tabanlı e-ticaret ön yüz klonudur.

> **Etik ve Telif Notu:** Bu proje yalnızca eğitim amaçlıdır, ticari olarak kullanılmaz ve yayımlanmaz. Hedef sitenin logosu, gerçek ürün fotoğrafları ve metinleri doğrudan kopyalanmaz; örnek veriler ve yer tutucu/telifsiz görseller kullanılır.

## Hedef Site ve Seçim Gerekçesi
- **Hedef Site:** Kitapyurdu (`kitapyurdu.com`)
- **Seçim Gerekçesi:** Türkiye'nin en bilinen ve zengin katalog yapısına sahip kitap e-ticaret sitelerinden biridir. Kategori/alt kategori filtreleme, yayınevi ve yazar sayfaları, baskı varyantları (karton kapak / ciltli), çok adımlı ödeme akışı, yorum/değerlendirme ve kampanya sayfaları sayesinde Nuxt 3 + SSR/SSG/CSR + Pinia + Atomic Design mimarisini eksiksiz uygulamaya elverişlidir.

## Kurulum ve Çalıştırma

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
2. `.env.example` dosyasını `.env` olarak kopyalayıp kendi Firebase ayarlarınızı girin:
   ```bash
   cp .env.example .env
   ```
3. Yerel Express katalog API'sini başlatın (port `3001`):
   ```bash
   npm run api
   ```
4. Yeni bir terminalde Nuxt 3 uygulamasını başlatın:
   ```bash
   npm run dev
   ```

## Klasör Yapısı

```text
├── assets/css/          # Tasarım token'ları ve temel stiller
├── components/
│   ├── atoms/           # En küçük, bağımsız arayüz parçaları (store/API içermez)
│   ├── molecules/       # Atom birleşimleri (yalnızca props/emit)
│   └── organisms/       # Bağımsız arayüz bölümleri (composable/store kullanabilir)
├── composables/         # Yeniden kullanılabilir Composition API mantıkları
├── layouts/             # Sayfa iskeletleri (default, auth, checkout, account)
├── middleware/          # Route middleware (auth, guest, cart-not-empty)
├── pages/               # Dosya tabanlı rotalar
├── plugins/             # İstemci eklentileri (firebase.client.ts)
├── server-api/          # Yerel Express REST API ve data/*.json dosyaları
├── stores/              # Pinia store'ları (auth, cart, favorites, catalog, ui)
├── types/               # Merkezi TypeScript tip ve arayüz tanımları
├── utils/               # Yardımcı fonksiyonlar
├── AGENTS.md            # Yapay zeka ajanı kural dosyası
├── AI-LOG.md            # Yapay zeka kullanım günlüğü
└── README.md
```

## Sayfa – Render Modu Tablosu

| Rota | Render Modu | Gerekçe |
|---|---|---|
| `/` | SSR | SEO ve sık değişen vitrin içeriği |
| `/kategori/[slug]` | SSR | SEO ve filtre/sıralama desteği |
| `/kitap/[slug]` | SSR | SEO ve ürün detay zenginliği |
| `/arama` | SSR | Dinamik arama sonuçları |
| `/yayinevi/[slug]` | SSR | SEO ve yayınevi kataloğu |
| `/yazar/[slug]` | SSR | SEO ve yazar kitapları |
| `/kampanya/[slug]` | SSR | Güncel kampanya içeriği |
| `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik-politikasi`, `/iade-kosullari`, `/kullanim-kosullari` | SSG (prerender) | Nadir değişen statik içerik |
| `/sepet`, `/odeme`, `/siparis-onayi` | CSR | Kullanıcıya özel satın alma akışı |
| `/giris`, `/kayit`, `/sifre-sifirla` | CSR | Kimlik doğrulama |
| `/hesabim` | CSR | Profilim sayfası (`auth` middleware, `account` layout) |
| `/hesabim/siparislerim` | CSR | Sipariş listesi (`auth` middleware, `account` layout) |
| `/hesabim/siparislerim/[id]` | CSR | Sipariş detayı (`auth` middleware, `account` layout) |
| `/hesabim/adreslerim` | CSR | Adres yönetimi ve ekle/düzenle modalı (`auth` middleware, `account` layout) |
| `/hesabim/favorilerim` | CSR | Favori kitaplarım (`auth` middleware, `account` layout) |
| `/hesabim/yorumlarim` | CSR | Yorumlarım ve değerlendirmelerim (`auth` middleware, `account` layout) |

## Sayısal Gereksinim Özeti
- **Sayfa (`pages/`):** 25 `.vue` sayfası *(alt sınır: 15)*
- **Layout / Template (`layouts/`):** 4 (`default`, `auth`, `checkout`, `account`) *(alt sınır: 4)*
- **Atomic Design:** 15 Atom · 12 Molecule · 12 Organism *(alt sınır: 15 / 12 / 8)*
- **Pinia Store (`stores/`):** 5 (`auth`, `cart`, `favorites`, `catalog`, `ui`) *(alt sınır: 5)*
- **Composable (`composables/`):** 6 (`useAuth`, `useCart`, `useBooks`, `useDebounce`, `useFormValidation`, `useToast`) *(alt sınır: 6)*
- **Route Middleware (`middleware/`):** 3 (`auth`, `guest`, `cart-not-empty`) *(alt sınır: 3)*
- **Express API (`server-api/index.ts`):** 18 GET ucu · 108 kitap · 12 kategori · 10 yayınevi · 16 yazar · 4 kampanya · 4 banner *(alt sınır: 12 uç / 100 ürün / 10 kategori / 8 marka)*
- **Firebase:** `plugins/firebase.client.ts` + `utils/firebase.ts` + `firestore.rules` — 6 koleksiyon (`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`) *(alt sınır: 4)*; giriş yapmış Firebase kullanıcılarında Firestore ile senkronize olur, misafir/demo kullanımda `localStorage` fallback çalışır.

## Bilinen Eksikler ve Sınırlamalar
- Gerçek ödeme, kargo takibi ve stok düşümü yapılmaz; satın alma adımları eğitim amaçlı simüle edilir.
- Kitap kapakları telif kuralları gereği gerçek Kitapyurdu görselleri yerine otomatik üretilmiş SVG kitap kapaklarıdır (`public/covers/`).
- Uzak depo bağlantısı: [github.com/NurayKy/kitapyurdu-clone](https://github.com/NurayKy/kitapyurdu-clone)
- 3–5 dakikalık demo videosu teslim aşamasında eklenecektir ([DEMO-REHBERI.md](./DEMO-REHBERI.md) hazır).

## Ek Teslim Belgeleri
- [AGENTS.md](./AGENTS.md) — Yapay zeka ajanı kural dosyası
- [AI-LOG.md](./AI-LOG.md) — Yapay zeka kullanım günlüğü (16 anlamlı kayıt)
- [DEMO-REHBERI.md](./DEMO-REHBERI.md) — 3–5 dakikalık demo videosu (arayüz + kod) anlatım rehberi
- [RAPOR.md](./RAPOR.md) — Kısa proje raporu (en çok 2 sayfa)

## Doğrulama Durumu
- `npm run build` → 0 hata
- `npm run generate` → 29 rota prerender edildi (0 hata)
- `npm run typecheck` → 0 hata (açık `any` yok)
- Firebase Auth + Cloud Firestore (`firestore.rules` + 6 koleksiyon senkronizasyonu) bağlı; anahtar yoksa `localStorage` fallback çalışır.
- **Bonus özellikler:**
  - Karanlık tema (Dark Mode) — üst menüden değiştirilebilir, `localStorage` ile kalıcıdır ve sistem tercihini algılar.
  - Birim testleri (Vitest) — `npm test` → 4 dosya, 15/15 test geçti (`useFormValidation`, `cart`, `favorites`, `ui` store).
- Git commit geçmişi → **53+ anlamlı commit** ([github.com/NurayKy/kitapyurdu-clone](https://github.com/NurayKy/kitapyurdu-clone)).
