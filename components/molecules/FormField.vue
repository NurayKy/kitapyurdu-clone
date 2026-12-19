<script setup lang="ts">
interface Props {
  label: string
  forId?: string
  error?: string
  hint?: string
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  forId: undefined,
  error: undefined,
  hint: undefined,
  required: false
})
</script>

<template>
  <div class="form-field">
    <label :for="forId" class="form-field__label">
      {{ label }}
      <span v-if="required" class="form-field__required" aria-hidden="true">*</span>
    </label>
    <slot />
    <p v-if="error" class="form-field__error" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="form-field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form-field__label {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text);
}

.form-field__required {
  color: var(--color-danger);
  margin-left: 0.15rem;
}

.form-field__error {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-danger);
}

.form-field__hint {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}
</style>
