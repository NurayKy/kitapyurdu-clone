# Demo Videosu Anlatım Rehberi (3–5 Dakika)

Bu rehber, öğretim üyesinin belirttiği kurala göre hazırlanmıştır:
> *"Hem kodları hem de arayüzü göstermelisiniz. Pinia store'larım şunlar, moleküler component'lerim bunlar, bunları şu sayfa ve template'lerde kullandım. Sanki bir mobilya mağazasındaki tezgahtar gibi koltuğu ve içindeki sandığı açıp göstermelisiniz."*

---

## Hazırlık (Kayda başlamadan önce)
1. 1. terminalde `npm run api` çalışıyor olsun (`localhost:3001`).
2. 2. terminalde `npm run dev` çalışıyor olsun (`localhost:3000`).
3. Tarayıcıda **2 sekme** açık olsun: gerçek **Kitapyurdu** ve **`http://localhost:3000`**.
4. VS Code'da şu dosyalar önceden sekme olarak açık olsun:
   - `nuxt.config.ts`
   - `components/atoms/BaseButton.vue`
   - `components/molecules/BookPrice.vue`
   - `components/organisms/BookCard.vue`
   - `stores/cart.ts`
   - `layouts/default.vue`
   - `pages/kategori/[slug].vue`
   - `server-api/index.ts`

---

## Dakika Dakika Akış Planı

### 0:00 – 0:45 | Giriş ve Yan Yana Karşılaştırma
* **Ekranda:** Gerçek Kitapyurdu ↔ Senin siten (`localhost:3000`) yan yana.
* **Söyle:** *"Hedef sitem Kitapyurdu. Yerleşim, renk paleti (turuncu-koyu gri), üst kategori şeridi, slider, avantajlar şeridi, çok satanlar, kampanyalar ve haftanın yazarları bölümlerini birebir benzeterek Nuxt 3 + TypeScript ile yeniden geliştirdim. Kitap kapakları da konuya uygun olarak kitap kapağı formatında oluşturuldu."*

### 0:45 – 1:35 | Atomic Design + "İçini Açıp Gösterme" (Arayüz → Kod)
* **Ekranda:** Ana sayfada bir kitap kartını göster, sonra VS Code'da sırasıyla aç:
  1. `components/organisms/BookCard.vue` *(Organism)*
  2. `components/molecules/BookPrice.vue` *(Molecule — sadece props/emit, store yok)*
  3. `components/atoms/BaseButton.vue` ve `BasePrice.vue` *(Atom — en küçük parça, API/store yok)*
* **Söyle:** *"Bakın bu ana sayfadaki kitap kartı (`BookCard.vue`) bir organism. İçindeki fiyat ve indirim rozeti (`BookPrice.vue`) bir molecule; sadece props ile veri alır, store çağırmaz. Onun içindeki `BaseBadge` ve `BasePrice` ile sepete ekle butonum (`BaseButton.vue`) ise atom katmanında. Bu yapıyı ana sayfada, kategori listelemede, aramada, yayınevi/yazar sayfalarında ve favorilerde yeniden kullandım."*

### 1:35 – 2:15 | Layout / Template'ler ve `routeRules` (SSR / SSG / CSR)
* **Ekranda:** VS Code → `nuxt.config.ts` (`routeRules` bölümü) ve `layouts/` klasörü.
* **Söyle:** *"4 layout kullandım: katalog sayfalarında `default.vue` (header, footer, mini sepet ve modal'lar burada bağlı), giriş/kayıt sayfalarında `auth.vue`, sepet/ödeme adımlarında adım göstergeli `checkout.vue`, hesabım alt sayfalarında yan menülü `account.vue`. `routeRules` ile katalog sayfalarını **SSR**, bilgilendirme sayfalarını **SSG (prerender)**, sepet/ödeme/hesabım gibi kullanıcıya özel sayfaları **CSR** yaptım."*

### 2:15 – 3:05 | Pinia Store'lar + Canlı Alışveriş Akışı
* **Ekranda:** Tarayıcıda **Arama → Kitap Detay → Baskı Varyantı Seç → Sepete Ekle → Mini Sepet Çekmecesi → Ödeme Adımı**. Ardından VS Code'da `stores/cart.ts` aç.
* **Söyle:** *"Arama çubuğunda `useDebounce` ile Express API'den canlı öneri geliyor. Kitap detayında karton/ciltli varyant seçip sepete eklediğimde `stores/cart.ts` Pinia store'u güncelleniyor; ara toplam, indirim, 500 TL ücretsiz kargo eşiği ve genel toplam otomatik hesaplanıyor. `MiniCartDrawer` ve `CheckoutSummary` bu store'u kullanıyor. Ödeme sayfasında da `cart-not-empty` middleware'i boş sepetle girişi engelliyor."*

### 3:05 – 3:50 | Express API + Firebase Veri Katmanı
* **Ekranda:** VS Code → `server-api/index.ts` ve `plugins/firebase.client.ts` + `firestore.rules`.
* **Söyle:** *"Katalog verilerini `json-server` kullanmadan kendi yazdığım Express API (`port 3001`) ile sunuyorum. 108 kitap, 12 kategori, 10 yayınevi ve 18 GET ucu var; filtreleme, sıralama ve sayfalama destekliyor. Kullanıcıya özel veriler için `firebase.client.ts` ve 6 koleksiyonluk `firestore.rules` tanımladım; anahtarlar `.env` dosyasında tutuluyor ve repoya konmuyor."*

### 3:50 – 4:20 | Hesabım, Form Doğrulama ve Kapanış
* **Ekranda:** Giriş / Adres ekleme modalı veya `/hesabim/siparislerim`, sonra kısa bir **mobil görünüm (F12 → telefon ikonu)** kontrolü.
* **Söyle:** *"Giriş, kayıt, iletişim, adres ve ödeme formlarında `useFormValidation` composable'ı ile istemci taraflı doğrulama yaptım. Mobil, tablet ve masaüstü kırılımları çalışıyor; `nuxt build`, `nuxt generate` ve `nuxt typecheck` hatasız geçti. Teşekkür ederim."*
