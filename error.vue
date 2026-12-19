<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error.statusCode === 404)

const handleClearError = () => {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="error-page">
    <div class="error-card">
      <p class="error-code">{{ error.statusCode || 500 }}</p>
      <h1 class="error-title">
        {{ isNotFound ? 'Aradığınız sayfa bulunamadı' : 'Beklenmeyen bir hata oluştu' }}
      </h1>
      <p class="error-message">
        {{
          isNotFound
            ? 'Ulaşmaya çalıştığınız kitap, kategori veya sayfa taşınmış ya da kaldırılmış olabilir.'
            : error.message || 'Lütfen daha sonra tekrar deneyin.'
        }}
      </p>
      <button type="button" class="error-button" @click="handleClearError">
        Ana Sayfaya Dön
      </button>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-6);
  background-color: var(--color-bg);
}

.error-card {
  max-width: 480px;
  width: 100%;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-8);
  text-align: center;
  box-shadow: var(--shadow-sm);
}

.error-code {
  margin: 0;
  font-size: 4rem;
  font-weight: 800;
  color: var(--color-primary);
  line-height: 1;
}

.error-title {
  margin: var(--space-4) 0 var(--space-2);
  font-size: var(--text-xl);
}

.error-message {
  margin: 0 0 var(--space-6);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.error-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: var(--radius-sm);
  background-color: var(--color-primary);
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.error-button:hover {
  background-color: var(--color-primary-dark);
}
</style>
