<script setup lang="ts">
useSeoMeta({
  title: 'SSS / Yardım — KitapYurdu Klon',
  description: 'Sıkça sorulan sorular ve yardım merkezi.',
  ogTitle: 'SSS / Yardım — KitapYurdu Klon',
  ogDescription: 'Sıkça sorulan sorular ve yardım merkezi.',
  ogType: 'website'
})

const faqs = [
  {
    q: 'Sipariş verince gerçekten kargo gönderilir mi?',
    a: 'Hayır. Bu site Web Programlama dersi için hazırlanmış eğitim amaçlı bir klondur. Ödeme ve kargo adımları yalnızca simüle edilir.'
  },
  {
    q: 'Ücretsiz kargo sınırı nedir?',
    a: 'Simülasyon kapsamında 500 TL ve üzeri siparişlerde kargo ücreti 0 TL olarak hesaplanır.'
  },
  {
    q: 'İade ve değişim koşulları nelerdir?',
    a: 'Demo siparişleriniz için iade süreci bilgilendirme amaçlı olarak İade ve Değişim Koşulları sayfasında özetlenmiştir.'
  },
  {
    q: 'Firebase anahtarları olmadan proje çalışır mı?',
    a: 'Evet. .env dosyasında Firebase anahtarları tanımlı değilse uygulama otomatik olarak yerel demo oturum ve localStorage modunda çalışır.'
  }
]
</script>

<template>
  <div class="container">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'SSS / Yardım' }]" />
    <article class="static-card">
      <h1>Sıkça Sorulan Sorular</h1>
      <div class="faq-list">
        <details v-for="item in faqs" :key="item.q" class="faq-item">
          <summary class="faq-item__q">{{ item.q }}</summary>
          <p class="faq-item__a">{{ item.a }}</p>
        </details>
      </div>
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
  margin: 0 0 var(--space-5);
  border-left: 4px solid var(--color-primary);
  padding-left: var(--space-3);
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.faq-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: var(--space-4);
}

.faq-item__q {
  font-weight: 700;
  cursor: pointer;
  font-size: var(--text-sm);
}

.faq-item__a {
  margin: var(--space-2) 0 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}
</style>
