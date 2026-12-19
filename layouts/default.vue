<script setup lang="ts">
// Ana sayfa ve katalog sayfaları için temel iskelet.
const catalog = useCatalogStore()

// Navigasyon kategorileri SSR sırasında da gelsin
await useAsyncData('layout-catalog-ref', () => catalog.fetchReferenceData())
</script>

<template>
  <div class="layout-default">
    <AppHeader />
    <main class="layout-default__main">
      <slot />
    </main>
    <AppFooter />

    <!-- Global çekmece ve modal'lar -->
    <MiniCartDrawer />
    <MobileMenuDrawer />
    <AuthModal />
    <QuickViewModal />
  </div>
</template>

<style scoped>
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg);
}

.layout-default__main {
  flex: 1;
  padding: var(--space-5) 0 var(--space-8);
}
</style>
