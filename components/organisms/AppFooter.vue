<script setup lang="ts">
const year = 2026
</script>

<template>
  <footer class="app-footer">
    <div class="container app-footer__grid">
      <div>
        <h3 class="app-footer__brand">Kitap<span>Yurdu</span> Klon</h3>
        <p class="app-footer__desc">
          Web Programlama dersi için geliştirilmiş eğitim amaçlı Nuxt 3 · Vue 3 · TypeScript
          e-ticaret ön yüz klonudur. Gerçek ödeme veya kargo işlemi yapılmaz.
        </p>
      </div>

      <div>
        <h4 class="app-footer__heading">Kurumsal</h4>
        <ul class="app-footer__list">
          <li><NuxtLink to="/hakkimizda">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/iletisim">İletişim</NuxtLink></li>
          <li><NuxtLink to="/sss">SSS / Yardım</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h4 class="app-footer__heading">Politikalar</h4>
        <ul class="app-footer__list">
          <li><NuxtLink to="/gizlilik-politikasi">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/iade-kosullari">İade ve Değişim Koşulları</NuxtLink></li>
          <li><NuxtLink to="/kullanim-kosullari">Kullanım Koşulları</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h4 class="app-footer__heading">Alışveriş</h4>
        <ul class="app-footer__list">
          <li><NuxtLink to="/kampanya/ayin-cok-satanlari">Çok Satanlar</NuxtLink></li>
          <li><NuxtLink to="/kampanya/yeni-cikan-kitaplar">Yeni Çıkanlar</NuxtLink></li>
          <li><NuxtLink to="/sepet">Sepetim</NuxtLink></li>
          <li><NuxtLink to="/hesabim/siparislerim">Siparişlerim</NuxtLink></li>
        </ul>
      </div>
    </div>

    <div class="app-footer__bottom">
      <div class="container app-footer__bottom-inner">
        <span>© {{ year }} KitapYurdu Klon — Eğitim amaçlı örnek proje</span>
        <span class="app-footer__trust">
          <BaseIcon name="shield" :size="15" /> Örnek veriler ve simüle edilmiş ödeme
        </span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background-color: var(--color-header-dark);
  border-top: 3px solid var(--color-primary);
  color: #e0e0e0;
  margin-top: auto;
}

.app-footer__grid {
  display: grid;
  grid-template-columns: 1.5fr repeat(3, 1fr);
  gap: var(--space-6);
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
}

.app-footer__brand {
  margin: 0 0 var(--space-3);
  font-size: var(--text-xl);
  color: #ffffff;
}

.app-footer__brand span {
  color: var(--color-primary);
}

.app-footer__desc {
  margin: 0;
  font-size: var(--text-sm);
  color: #bbbbbb;
}

.app-footer__heading {
  margin: 0 0 var(--space-3);
  font-size: var(--text-sm);
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.app-footer__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: var(--text-sm);
}

.app-footer__list a:hover {
  color: var(--color-primary);
}

.app-footer__bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  padding: var(--space-4) 0;
  font-size: var(--text-xs);
  color: #aaaaaa;
}

.app-footer__bottom-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.app-footer__trust {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

@media (max-width: 768px) {
  .app-footer__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .app-footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
