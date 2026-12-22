# Kısa Proje Raporu — KitapYurdu Klon

**Ders:** Web Programlama — Dönem Projesi
**Hedef Site:** Kitapyurdu (`https://www.kitapyurdu.com/`)
**Teknoloji Yığını:** Nuxt 3 · Vue 3 (Composition API) · TypeScript (`strict: true`) · Pinia · Express · Firebase · Atomic Design

---

## 1. Mimari ve Uygulanan Kapsam
Bu projede hedef e-ticaret sitesinin ön yüzü, katmanlı **Atomic Design** mimarisi ve sayfa bazlı render stratejisi (**SSR / SSG / CSR**) kullanılarak yeniden geliştirilmiştir.

- **Sayfa ve Layout Yapısı:** 25 sayfa (`pages/`) ve 4 layout (`default`, `auth`, `checkout`, `account`).
- **Bileşen Katmanları:** 15 Atom (`components/atoms/`), 12 Molecule (`components/molecules/`) ve 12 Organism (`components/organisms/`). Atom ve molecule bileşenleri store veya API çağrısı yapmaz; bağımlılık yönü yalnızca yukarı doğrudur.
- **Durum Yönetimi ve Mantık Ayrımı:** 5 Pinia store (`auth`, `cart`, `favorites`, `catalog`, `ui`), 6 composable (`useAuth`, `useCart`, `useBooks`, `useDebounce`, `useFormValidation`, `useToast`) ve 3 route middleware (`auth`, `guest`, `cart-not-empty`).
- **Render Stratejisi (`routeRules`):** Ana sayfa, kategori, kitap detay, arama, yayınevi, yazar ve kampanya sayfaları **SSR**; bilgilendirme sayfaları (`hakkimizda`, `sss`, `iletisim`, politikalar) **SSG (prerender)**; sepet, ödeme, kimlik doğrulama ve hesabım alt sayfaları **CSR (`ssr: false`)** olarak yapılandırılmıştır.
- **Veri Katmanı:** Yerel Express API (`server-api/index.ts`, port `3001`) üzerinden 18 GET ucu (filtreleme, sıralama, sayfalama ve arama önerisi destekli) ile 108 kitap, 12 kategori, 10 yayınevi, 16 yazar, 4 kampanya ve 4 banner sunulmaktadır. Kullanıcıya özel veriler için `plugins/firebase.client.ts` ve 6 koleksiyonluk `firestore.rules` tanımlanmıştır.

## 2. Karşılaşılan Zorluklar ve Çözümler
1. **SSR Hidrasyon Uyuşmazlığı:** Sepet, favoriler ve oturum bilgileri `localStorage`'da tutulduğu için SSR render çıktısıyla istemci ilk yüklemesi arasında uyuşmazlık riski oluşuyordu. Bu durum `plugins/hydrate.client.ts` ile istemci tarafında güvenli yükleme yapılarak çözüldü.
2. **TypeScript Strict Kontrolleri:** `nuxt typecheck` çalıştırıldığında `HeroCarousel.vue` içindeki `window.setInterval` dönüş tipi (`number` vs `Timeout`) ve `firebase.client.ts` eklentisinin birleşik dönüş tipi hatası yakalandı ve açık `any` kullanmadan düzeltildi.
3. **Temiz Kurulum Çalışabilirliği:** Firebase anahtarları henüz girilmemiş ortamlarda uygulamanın çökmemesi için `firebase.client.ts` içinde kontrollü bir yerel demo modu kurgulandı; gerçek anahtarlar `.env` dosyasından okunur ve repoya konmaz.
4. **Görsel Tutarlılık:** Hedef sitenin kitap mağazası kimliğine uygun olarak tüm örnek kitaplar için sırt gölgeli ve tipografili, konuya uygun **108 adet yerel SVG kitap kapağı** üretildi.

## 3. Yapay Zeka Araçlarının Katkısı ve Yetersiz Kaldığı Noktalar
- **Katkısı:** Proje iskeletinin, tip tanımlarının, Atomic Design bileşenlerinin, Express API uçlarının ve örnek JSON veri üretecinin hızlı ve tutarlı biçimde oluşturulmasını sağladı. Ayrıca tüm süreç `AGENTS.md` kurallarıyla sınırlandırıldı ve `AI-LOG.md` içinde kayıt altına alındı.
- **Yetersiz Kaldığı Noktalar / Manuel Müdahale Gerektiren Alanlar:**
  - İlk yazılan kodlarda `BaseRadio.vue` içinde kullanılmayan bir değişken oluştu ve manuel olarak temizlendi.
  - Firebase Console arayüz güncellemeleri nedeniyle kurulum adımları ekran görüntüleri üzerinden doğrulanarak ilerletildi.
  - Üretilen kodun `nuxt build`, `nuxt generate`, `nuxt typecheck` ve tarayıcı testleriyle doğrulanması, görsel benzerlik ayarları ve gizli anahtarların (`.env`) güvenliğinin korunması öğrenci sorumluluğunda gerçekleştirildi.

## 4. Sonuç
Proje; `npm run build`, `npm run generate` (29 prerender rota) ve `npm run typecheck` komutlarından sıfır hatayla geçmektedir. Kod tabanında açık `any` kullanımı bulunmamaktadır ve tüm asgari sayısal gereksinimler karşılanmıştır.
