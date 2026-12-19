# AGENTS.md — Proje Kuralları ve Ajan Kılavuzu

Bu dosya, **KitapYurdu Klon** projesinde çalışan yapay zeka kodlama ajanları ve geliştiriciler için bağlayıcı mimari ve kodlama kurallarını tanımlar.

## 1. Teknoloji Yığını
- **Framework:** Nuxt 3 + Vue 3
- **Bileşen sözdizimi:** Yalnızca Composition API ve `<script setup lang="ts">`. **Options API yasaktır.**
- **Dil:** TypeScript (`strict: true`). **Açık `any` kullanımı yasaktır.** Tüm ortak tipler `types/` klasöründe tutulur.
- **Durum yönetimi:** Pinia (`stores/`)
- **Veri katmanı:**
  - Herkese açık katalog verisi: `server-api/` altındaki yerel **Express + JSON** API (`http://localhost:3001/api`). `json-server` kullanılmaz.
  - Kullanıcıya özel veri: **Firebase** Authentication + Cloud Firestore (`plugins/firebase.client.ts`).

## 2. Atomic Design Katman Kuralları
Bağımlılık yönü **yalnızca yukarı doğrudur**: `atoms` → `molecules` → `organisms` → `templates (layouts)` → `pages`.

- **Atom (`components/atoms/`):** Tek sorumlu en küçük arayüz parçası. Store veya API çağrısı içermez. Başka bileşen import etmez.
- **Molecule (`components/molecules/`):** Birkaç atomun birleşimi. Yalnızca `props` ve `emit` ile çalışır; store veya API'ye doğrudan erişmez.
- **Organism (`components/organisms/`):** Bağımsız arayüz bölümü. Gerektiğinde composable veya store kullanabilir.
- **Template (`layouts/`):** Sayfa iskeleti. Veri çekmez, yalnızca yerleşim ve `<slot />` sağlar.
- **Page (`pages/`):** Rotaya karşılık gelir; veriyi çeker (`useAsyncData` / `useFetch`) ve organism'leri bir araya getirir.

## 3. İsimlendirme Kuralları
- Bileşen dosyaları: `PascalCase.vue` (ör. `BaseButton.vue`, `SearchBar.vue`, `BookCard.vue`).
- Composable'lar: `useCamelCase.ts` (ör. `useBooks.ts`, `useToast.ts`).
- Pinia store'lar: `camelCase.ts` (ör. `auth.ts`, `cart.ts`, `catalog.ts`).
- Route'lar: Türkçe ve `kebab-case` (ör. `/kategori/[slug]`, `/kitap/[slug]`, `/hesabim/siparislerim`).
- TypeScript interface/type adları: `PascalCase` (`Book`, `CartItem`, `ApiResponse<T>`).

## 4. Render Modu Kuralları (`nuxt.config.ts` → `routeRules`)
- **SSR:** Ana sayfa, kategori, kitap detay, arama, yayınevi, yazar, kampanya.
- **SSG (prerender):** Hakkımızda, SSS, iletişim, gizlilik politikası, iade koşulları, kullanım koşulları.
- **CSR (`ssr: false`):** Sepet, ödeme, sipariş onayı, giriş, kayıt, şifre sıfırlama, hesabım alt sayfaları.

## 5. Yapılmaması Gerekenler
- Hedef sitenin logosu, telifli görselleri veya gerçek metinleri doğrudan kopyalanmaz.
- Hedef sitenin API'lerine otomatik istek (scraping) atılmaz.
- API anahtarları veya Firebase gizli bilgileri repoya ya da ajan bağlamına **kesinlikle konmaz** (`.env` ve `.env.example` kullanılır).
- Üretilen kod çalıştırılıp test edilmeden commit edilmez.
- Devasa tek commit yapılmaz; küçük ve anlamlı commit'ler atılır.
- Hidrasyon (hydration) uyuşmazlığına yol açacak `window`/`document` erişimleri SSR sırasında doğrudan yapılmaz (`onMounted` veya `.client.ts` kullanılır).
