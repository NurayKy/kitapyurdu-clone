<script setup lang="ts">
interface Props {
  modelValue: string
  placeholder?: string
}

withDefaults(defineProps<Props>(), {
  placeholder: 'Kitap adı, yazar veya yayınevi ara...'
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: []
  focus: []
  blur: []
}>()
</script>

<template>
  <form class="search-bar" @submit.prevent="emit('submit')">
    <BaseInput
      :model-value="modelValue"
      type="search"
      :placeholder="placeholder"
      @update:model-value="emit('update:modelValue', $event)"
      @focus="emit('focus')"
      @blur="emit('blur')"
    />
    <BaseButton type="submit" variant="primary" aria-label="Ara">
      <BaseIcon name="search" :size="18" />
    </BaseButton>
  </form>
</template>

<style scoped>
.search-bar {
  display: flex;
  width: 100%;
  gap: 0;
}

.search-bar :deep(.base-input) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-right: none;
}

.search-bar :deep(.base-btn) {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  padding-left: 1rem;
  padding-right: 1rem;
}
</style>
