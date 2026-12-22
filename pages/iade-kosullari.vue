<script setup lang="ts">
useSeoMeta({
  title: 'İade ve Değişim Koşulları — KitapYurdu Klon',
  description: 'Örnek iade ve değişim koşulları bilgilendirmesi.',
  ogTitle: 'İade ve Değişim Koşulları — KitapYurdu Klon',
  ogDescription: 'Örnek iade ve değişim koşulları bilgilendirmesi.',
  ogType: 'website'
})
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'İade ve Değişim Koşulları' }]" />
    <article class="static-card">
      <h1>İade ve Değişim Koşulları</h1>
      <p>
        Bu proje bir e-ticaret ön yüz klonu olduğundan gerçek ürün gönderimi veya iade işlemi
        bulunmamaktadır. Aşağıdaki bilgiler kullanıcı deneyimini temsil etmek amacıyla yer alır.
      </p>
      <ul>
        <li>Teslimattan itibaren 14 gün içinde hasarsız ürünler için iade talebi oluşturulabilir.</li>
        <li>Kusurlu veya yanlış gönderilen baskılarda değişim ücreti alınmaz.</li>
        <li>İade onayı sonrası tutar aynı ödeme yöntemine iade edilir.</li>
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

.static-card p,
.static-card li {
  font-size: var(--text-sm);
  line-height: 1.7;
}
</style>
