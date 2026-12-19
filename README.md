# KitapYurdu Klon — Web Programlama Dönem Projesi

Eğitim amaçlı geliştirilmiş **Nuxt 3 · Vue 3 · TypeScript · Pinia · SSR/SSG/CSR · Firebase · Express** tabanlı e-ticaret ön yüz klonudur.

> **Etik ve Telif Notu:** Bu proje yalnızca eğitim amaçlıdır, ticari olarak kullanılmaz ve yayımlanmaz. Hedef sitenin logosu, gerçek ürün fotoğrafları ve metinleri doğrudan kopyalanmaz; örnek veriler ve yer tutucu/telifsiz görseller kullanılır.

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
| `/hesabim/**` | CSR | Giriş gerektiren hesap alt sayfaları |

## Bilinen Eksikler (Geliştirme Aşamasında)
- Yerel JSON katalog verileri (100+ kitap, 10 kategori, 8 yayınevi) ve Express uçları eklenecek.
- Atomic Design bileşenleri, Pinia store'lar, composable'lar, middleware'ler ve sayfalar sırayla geliştirilecek.
- Firebase Authentication ve Firestore güvenlik kuralları bağlanacak.
