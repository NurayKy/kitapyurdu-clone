<script setup lang="ts">
// Giriş, kayıt ve şifre sıfırlama sayfaları için sade iskelet.
</script>

<template>
  <div class="layout-auth">
    <header class="layout-auth__header">
      <NuxtLink to="/" class="layout-auth__brand">
        <span class="layout-auth__logo-dot" />
        Kitap<strong>Yurdu</strong> <span class="layout-auth__tag">Klon</span>
      </NuxtLink>
    </header>
    <main class="layout-auth__main">
      <div class="layout-auth__card">
        <slot />
      </div>
    </main>
    <footer class="layout-auth__footer">
      <p>Eğitim amaçlı dönem projesi — Örnek veriler kullanılmaktadır.</p>
    </footer>
  </div>
</template>

<style scoped>
.layout-auth {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg);
}

.layout-auth__header {
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  padding: var(--space-4);
  text-align: center;
}

.layout-auth__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--text-xl);
  color: var(--color-text);
}

.layout-auth__brand strong {
  color: var(--color-primary);
}

.layout-auth__logo-dot {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background-color: var(--color-primary);
}

.layout-auth__tag {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-left: 0.2rem;
}

.layout-auth__main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-6) var(--space-4);
}

.layout-auth__card {
  width: 100%;
  max-width: 440px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
}

.layout-auth__footer {
  text-align: center;
  padding: var(--space-4);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}
</style>
