<script setup lang="ts">
useSeoMeta({
  title: 'Gizlilik Politikası — KitapYurdu Klon',
  description: 'Örnek gizlilik politikası ve veri koruma ilkeleri.',
  ogTitle: 'Gizlilik Politikası — KitapYurdu Klon',
  ogDescription: 'Örnek gizlilik politikası ve veri koruma ilkeleri.',
  ogType: 'website'
})
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Gizlilik Politikası' }]" />
    <article class="static-card">
      <h1>Gizlilik Politikası</h1>
      <p>
        Bu uygulama eğitim amaçlı bir demo projesidir. Gerçek kredi kartı bilgisi, TC kimlik numarası
        veya hassas kişisel veri toplanmaz ve işlenmez.
      </p>
      <h2>Veri Saklama</h2>
      <p>
        Kullanıcıya özel demo veriler (sepet, favoriler, adresler, örnek siparişler) yalnızca tarayıcı
        yerel depolamasında (`localStorage`) veya yapılandırılmışsa kendi Firebase projenizde saklanır.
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

.static-card h2 {
  margin: var(--space-5) 0 var(--space-2);
  font-size: var(--text-lg);
}

.static-card p {
  font-size: var(--text-sm);
  line-height: 1.7;
}
</style>
