<script setup lang="ts">
interface Props {
  modelValue: string
  placeholder?: string
  rows?: number
  id?: string
  name?: string
  disabled?: boolean
  invalid?: boolean
}

withDefaults(defineProps<Props>(), {
  placeholder: '',
  rows: 4,
  id: undefined,
  name: undefined,
  disabled: false,
  invalid: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const onInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <textarea
    :id="id"
    :name="name"
    :value="modelValue"
    :placeholder="placeholder"
    :rows="rows"
    :disabled="disabled"
    :class="['base-textarea', { 'base-textarea--invalid': invalid }]"
    @input="onInput"
  />
</template>

<style scoped>
.base-textarea {
  width: 100%;
  padding: 0.6rem 0.85rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--color-surface);
  color: var(--color-text);
  font-size: var(--text-sm);
  resize: vertical;
}

.base-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px var(--color-primary-light);
}

.base-textarea--invalid {
  border-color: var(--color-danger);
}
</style>
