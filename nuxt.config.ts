// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  components: [
    {
      path: '~/components',
      pathPrefix: false
    }
  ],

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
    typeCheck: false
  },

  runtimeConfig: {
    apiSecret: '',
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api',
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || ''
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'KitapYurdu Klon - Online Kitap Alışverişi',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Eğitim amaçlı geliştirilmiş Nuxt 3 + Vue 3 + TypeScript kitap e-ticaret ön yüz klonu.'
        }
      ]
    }
  },

  // Sayfa bazlı render stratejisi (SSR 7 · SSG 6 · CSR 6+)
  routeRules: {
    // SSR: SEO ve sık değişen katalog içerikleri
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/kitap/**': { ssr: true },
    '/arama': { ssr: true },
    '/yayinevi/**': { ssr: true },
    '/yazar/**': { ssr: true },
    '/kampanya/**': { ssr: true },

    // SSG / Prerender: Nadir değişen bilgilendirme sayfaları
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/gizlilik-politikasi': { prerender: true },
    '/iade-kosullari': { prerender: true },
    '/kullanim-kosullari': { prerender: true },

    // CSR: Kullanıcıya özel ve giriş gerektiren sayfalar
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis-onayi': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifre-sifirla': { ssr: false },
    '/hesabim/**': { ssr: false }
  }
})
