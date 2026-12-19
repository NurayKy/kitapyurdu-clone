<script setup lang="ts">
interface Props {
  modelValue: string
  value: string
  name: string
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
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <label :for="id" :class="['base-radio', { 'base-radio--disabled': disabled }]">
    <input
      :id="id"
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      :disabled="disabled"
      class="base-radio__input"
      @change="emit('update:modelValue', value)"
    >
    <span v-if="label || $slots.default" class="base-radio__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style scoped>
.base-radio {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: var(--text-sm);
  color: var(--color-text);
}

.base-radio--disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.base-radio__input {
  width: 1rem;
  height: 1rem;
  accent-color: var(--color-primary);
  cursor: pointer;
}
</style>
