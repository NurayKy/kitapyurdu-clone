<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && ui.isMobileMenuOpen) {
    ui.closeMobileMenu()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div v-if="ui.isMobileMenuOpen" class="mobile-overlay" @click="ui.closeMobileMenu()" />
  <aside
    :class="['mobile-drawer', { 'mobile-drawer--open': ui.isMobileMenuOpen }]"
    aria-label="Mobil menü"
  >
    <div class="mobile-drawer__header">
      <strong class="mobile-drawer__brand">Kitap<span>Yurdu</span></strong>
      <button type="button" class="mobile-drawer__close" aria-label="Menüyü kapat" @click="ui.closeMobileMenu()">
        <BaseIcon name="close" :size="20" />
      </button>
    </div>

    <nav class="mobile-drawer__nav">
      <p class="mobile-drawer__section">Kategoriler</p>
      <NuxtLink
        v-for="cat in catalog.categories"
        :key="cat.id"
        :to="`/kategori/${cat.slug}`"
        class="mobile-drawer__link"
        @click="ui.closeMobileMenu()"
      >
        {{ cat.name }}
      </NuxtLink>

      <BaseDivider />
      <p class="mobile-drawer__section">Kurumsal & Yardım</p>
      <NuxtLink to="/hakkimizda" class="mobile-drawer__link" @click="ui.closeMobileMenu()">Hakkımızda</NuxtLink>
      <NuxtLink to="/sss" class="mobile-drawer__link" @click="ui.closeMobileMenu()">SSS / Yardım</NuxtLink>
      <NuxtLink to="/iletisim" class="mobile-drawer__link" @click="ui.closeMobileMenu()">İletişim</NuxtLink>
    </nav>
  </aside>
</template>

<style scoped>
.mobile-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  z-index: 80;
}

.mobile-drawer {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(300px, 85vw);
  background-color: var(--color-surface);
  z-index: 90;
  display: flex;
  flex-direction: column;
  transform: translateX(-100%);
  transition: transform 0.25s ease;
  box-shadow: var(--shadow-md);
}

.mobile-drawer--open {
  transform: translateX(0);
}

.mobile-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.mobile-drawer__brand span {
  color: var(--color-primary);
}

.mobile-drawer__close {
  border: none;
  background: transparent;
  cursor: pointer;
}

.mobile-drawer__nav {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-3) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mobile-drawer__section {
  margin: var(--space-2) 0 var(--space-1);
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--color-text-muted);
  text-transform: uppercase;
}

.mobile-drawer__link {
  padding: 0.5rem 0.25rem;
  font-size: var(--text-sm);
  border-bottom: 1px solid #f0f0f0;
}

.mobile-drawer__link:hover {
  color: var(--color-primary);
}
</style>
