<script setup lang="ts">
// Ödeme adımları için adım göstergeli iskelet.
const route = useRoute()

const steps = [
  { key: 'sepet', label: '1. Sepet', path: '/sepet' },
  { key: 'odeme', label: '2. Ödeme Bilgileri', path: '/odeme' },
  { key: 'onay', label: '3. Sipariş Onayı', path: '/siparis-onayi' }
]

const activeIndex = computed(() => {
  if (route.path.startsWith('/siparis-onayi')) return 2
  if (route.path.startsWith('/odeme')) return 1
  return 0
})
</script>

<template>
  <div class="layout-checkout">
    <header class="layout-checkout__header">
      <div class="container layout-checkout__header-inner">
        <NuxtLink to="/" class="layout-checkout__brand">
          Kitap<strong>Yurdu</strong> <span class="layout-checkout__badge">Güvenli Ödeme (Simülasyon)</span>
        </NuxtLink>
        <ol class="checkout-steps">
          <li
            v-for="(step, idx) in steps"
            :key="step.key"
            :class="[
              'checkout-steps__item',
              {
                'checkout-steps__item--active': idx === activeIndex,
                'checkout-steps__item--done': idx < activeIndex
              }
            ]"
          >
            {{ step.label }}
          </li>
        </ol>
      </div>
    </header>

    <main class="layout-checkout__main">
      <div class="container">
        <slot />
      </div>
    </main>
  </div>
</template>

<style scoped>
.layout-checkout {
  min-height: 100vh;
  background-color: var(--color-bg);
}

.layout-checkout__header {
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  padding: var(--space-4) 0;
}

.layout-checkout__header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.layout-checkout__brand {
  font-size: var(--text-lg);
  color: var(--color-text);
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.layout-checkout__brand strong {
  color: var(--color-primary);
}

.layout-checkout__badge {
  font-size: var(--text-xs);
  color: var(--color-success-dark);
  background-color: #eaf6ea;
  padding: 0.2rem 0.5rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
}

.checkout-steps {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: var(--text-sm);
}

.checkout-steps__item {
  color: var(--color-text-light);
  font-weight: 600;
}

.checkout-steps__item--active {
  color: var(--color-primary-dark);
}

.checkout-steps__item--done {
  color: var(--color-success-dark);
}

.layout-checkout__main {
  padding: var(--space-6) 0 var(--space-8);
}
</style>
