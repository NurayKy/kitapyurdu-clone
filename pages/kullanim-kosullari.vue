<script setup lang="ts">
useSeoMeta({
  title: 'Kullanım Koşulları — KitapYurdu Klon',
  description: 'Örnek kullanım koşulları metni.',
  ogTitle: 'Kullanım Koşulları — KitapYurdu Klon',
  ogDescription: 'Örnek kullanım koşulları metni.',
  ogType: 'website'
})
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kullanım Koşulları' }]" />
    <article class="static-card">
      <h1>Kullanım Koşulları</h1>
      <p>
        Bu web uygulaması yalnızca akademik eğitim amacıyla hazırlanmıştır. Herhangi bir ticari
        faaliyet veya gerçek satış işlemi gerçekleştirilmez.
      </p>
      <p>
        Sayfada görüntülenen görseller, kitap isimleri, fiyatlar ve kampanyalar örnek olarak
        üretilmiş olup telif hakkı ihlali oluşturmayacak şekilde tasarlanmıştır.
      </p>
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

.static-card p {
  font-size: var(--text-sm);
  line-height: 1.7;
}
</style>
