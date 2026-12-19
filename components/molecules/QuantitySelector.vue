<script setup lang="ts">
interface Props {
  modelValue: number
  min?: number
  max?: number
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 99,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const decrease = () => {
  if (!props.disabled && props.modelValue > props.min) {
    emit('update:modelValue', props.modelValue - 1)
  }
}

const increase = () => {
  if (!props.disabled && props.modelValue < props.max) {
    emit('update:modelValue', props.modelValue + 1)
  }
}
</script>

<template>
  <div class="qty-selector">
    <BaseButton
      variant="outline"
      size="sm"
      :disabled="disabled || modelValue <= min"
      aria-label="Adedi azalt"
      @click="decrease"
    >
      <BaseIcon name="minus" :size="14" />
    </BaseButton>
    <span class="qty-selector__value" aria-live="polite">{{ modelValue }}</span>
    <BaseButton
      variant="outline"
      size="sm"
      :disabled="disabled || modelValue >= max"
      aria-label="Adedi artır"
      @click="increase"
    >
      <BaseIcon name="plus" :size="14" />
    </BaseButton>
  </div>
</template>

<style scoped>
.qty-selector {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.qty-selector__value {
  min-width: 1.75rem;
  text-align: center;
  font-weight: 700;
  font-size: var(--text-sm);
}
</style>
