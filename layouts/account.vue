<script setup lang="ts">
// Hesabım ve alt sayfaları için yan menülü iskelet.
const menuItems = [
  { label: 'Profilim', to: '/hesabim' },
  { label: 'Siparişlerim', to: '/hesabim/siparislerim' },
  { label: 'Adreslerim', to: '/hesabim/adreslerim' },
  { label: 'Favorilerim', to: '/hesabim/favorilerim' },
  { label: 'Yorumlarım', to: '/hesabim/yorumlarim' }
]
</script>

<template>
  <div class="layout-account">
    <div class="container">
      <div class="layout-account__topbar">
        <NuxtLink to="/" class="layout-account__back">← Alışverişe Dön</NuxtLink>
        <h1 class="layout-account__title">Hesabım</h1>
      </div>

      <div class="layout-account__grid">
        <aside class="account-nav" aria-label="Hesap menüsü">
          <nav class="account-nav__list">
            <NuxtLink
              v-for="item in menuItems"
              :key="item.to"
              :to="item.to"
              class="account-nav__link"
              active-class="account-nav__link--active"
              exact-active-class="account-nav__link--exact"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>
        </aside>

        <section class="layout-account__content">
          <slot />
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.layout-account {
  min-height: 100vh;
  background-color: var(--color-bg);
  padding: var(--space-6) 0 var(--space-8);
}

.layout-account__topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-5);
}

.layout-account__back {
  font-size: var(--text-sm);
  color: var(--color-primary-dark);
  font-weight: 600;
}

.layout-account__title {
  margin: 0;
  font-size: var(--text-xl);
}

.layout-account__grid {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: var(--space-5);
  align-items: start;
}

.account-nav {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.account-nav__list {
  display: flex;
  flex-direction: column;
}

.account-nav__link {
  padding: 0.85rem 1rem;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text);
  border-bottom: 1px solid var(--color-border);
  transition: background-color 0.15s ease, color 0.15s ease;
}

.account-nav__link:last-child {
  border-bottom: none;
}

.account-nav__link:hover {
  background-color: var(--color-primary-light);
  color: var(--color-primary-dark);
}

.account-nav__link--exact,
.account-nav__link--active[href="/hesabim/siparislerim"] {
  background-color: var(--color-primary);
  color: #ffffff;
}

.layout-account__content {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  min-height: 360px;
}

@media (max-width: 768px) {
  .layout-account__grid {
    grid-template-columns: 1fr;
  }
}
</style>
