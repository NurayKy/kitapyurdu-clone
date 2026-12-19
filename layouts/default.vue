<script setup lang="ts">
// Ana sayfa ve katalog sayfaları için temel iskelet.
// Header, Footer ve drawer/modal organism'leri Adım 4'te bağlanır.
</script>

<template>
  <div class="layout-default">
    <slot name="header" />
    <main class="layout-default__main">
      <slot />
    </main>
    <slot name="footer" />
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
