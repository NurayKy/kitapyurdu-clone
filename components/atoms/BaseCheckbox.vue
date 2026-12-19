<script setup lang="ts">
interface Props {
  modelValue: boolean
  label?: string
  id?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  label: undefined,
  id: undefined,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const onChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
}
</script>

<template>
  <label :for="id" :class="['base-checkbox', { 'base-checkbox--disabled': disabled }]">
    <input
      :id="id"
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      class="base-checkbox__input"
      @change="onChange"
    >
    <span v-if="label || $slots.default" class="base-checkbox__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style scoped>
.base-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: var(--text-sm);
  color: var(--color-text);
  user-select: none;
}

.base-checkbox--disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.base-checkbox__input {
  width: 1rem;
  height: 1rem;
  accent-color: var(--color-primary);
  cursor: pointer;
}
</style>
