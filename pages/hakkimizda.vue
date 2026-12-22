<script setup lang="ts">
useSeoMeta({
  title: 'Hakkımızda — KitapYurdu Klon',
  description: 'Eğitim amaçlı geliştirilen KitapYurdu Klon projesi hakkında bilgi.',
  ogTitle: 'Hakkımızda — KitapYurdu Klon',
  ogDescription: 'Eğitim amaçlı geliştirilen KitapYurdu Klon projesi hakkında bilgi.',
  ogType: 'website'
})
</script>

<template>
  <div class="container static-page">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Hakkımızda' }]" />
    <article class="static-card">
      <h1>Hakkımızda</h1>
      <p>
        <strong>KitapYurdu Klon</strong>, Web Programlama dersi dönem projesi kapsamında Nuxt 3,
        Vue 3 (Composition API), TypeScript, Pinia, Express ve Firebase teknolojilerini uçtan uca
        uygulamak amacıyla geliştirilmiş bir ön yüz klonudur.
      </p>
      <p>
        Bu platform ticari amaç taşımaz. Yer alan tüm kitap bilgileri, yazarlar, yayınevleri,
        fiyatlar ve kampanyalar eğitim amaçlı oluşturulmuş örnek verilerdir.
      </p>
      <h2>Kullanılan Mimariler</h2>
      <ul>
        <li>Atomic Design (Atom → Molecule → Organism → Layout → Page)</li>
        <li>Sayfa bazlı render stratejisi (SSR, SSG/prerender, CSR)</li>
        <li>Yerel Express REST API + JSON katalog verisi</li>
        <li>Firebase Authentication ve Cloud Firestore güvenlik kuralları</li>
      </ul>
    </article>
  </div>
</template>

<style scoped>
.static-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-8);
  max-width: 860px;
}

.static-card h1 {
  margin: 0 0 var(--space-4);
  border-left: 4px solid var(--color-primary);
  padding-left: var(--space-3);
}

.static-card h2 {
  margin: var(--space-5) 0 var(--space-2);
  font-size: var(--text-lg);
}

.static-card p,
.static-card li {
  color: var(--color-text);
  font-size: var(--text-sm);
  line-height: 1.7;
}
</style>
