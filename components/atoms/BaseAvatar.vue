<script setup lang="ts">
interface Props {
  name: string
  src?: string
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  src: undefined,
  size: 'md'
})

const initials = computed(() => {
  return props.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase('tr-TR') || '')
    .join('')
})
</script>

<template>
  <div :class="['base-avatar', `base-avatar--${size}`]">
    <img v-if="src" :src="src" :alt="name" class="base-avatar__img">
    <span v-else>{{ initials }}</span>
  </div>
</template>

<style scoped>
.base-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  overflow: hidden;
  background-color: var(--color-primary-light);
  color: var(--color-primary-dark);
  font-weight: 700;
  flex-shrink: 0;
}

.base-avatar--sm {
  width: 2rem;
  height: 2rem;
  font-size: var(--text-xs);
}

.base-avatar--md {
  width: 2.75rem;
  height: 2.75rem;
  font-size: var(--text-sm);
}

.base-avatar--lg {
  width: 4rem;
  height: 4rem;
  font-size: var(--text-lg);
}

.base-avatar__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
