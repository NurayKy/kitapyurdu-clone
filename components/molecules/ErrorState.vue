<script setup lang="ts">
interface Props {
  title?: string
  message: string
  retryLabel?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Bir sorun oluştu',
  retryLabel: 'Tekrar Dene'
})

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="error-state" role="alert">
    <BaseBadge variant="danger" size="md">Hata</BaseBadge>
    <h3 class="error-state__title">{{ title }}</h3>
    <p class="error-state__msg">{{ message }}</p>
    <BaseButton variant="outline" @click="emit('retry')">
      {{ retryLabel }}
    </BaseButton>
  </div>
</template>

<style scoped>
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-2);
  padding: var(--space-6);
  background-color: #fff5f5;
  border: 1px solid #f5c2c7;
  border-radius: var(--radius-md);
}

.error-state__title {
  margin: var(--space-1) 0 0;
  font-size: var(--text-lg);
  color: #842029;
}

.error-state__msg {
  margin: 0 0 var(--space-2);
  font-size: var(--text-sm);
  color: #6c1921;
}
</style>
