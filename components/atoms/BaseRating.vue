<script setup lang="ts">
interface Props {
  value: number
  max?: number
  count?: number
  showValue?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  max: 5,
  count: undefined,
  showValue: false
})

const rounded = computed(() => Math.round(props.value))
</script>

<template>
  <span class="base-rating" :aria-label="`${value} / ${max} yıldız`">
    <span class="base-rating__stars">
      <span
        v-for="n in max"
        :key="n"
        :class="['base-rating__star', { 'base-rating__star--filled': n <= rounded }]"
      >
        ★
      </span>
    </span>
    <span v-if="showValue" class="base-rating__value">{{ value.toFixed(1) }}</span>
    <span v-if="count !== undefined" class="base-rating__count">({{ count }})</span>
  </span>
</template>

<style scoped>
.base-rating {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: var(--text-xs);
}

.base-rating__stars {
  display: inline-flex;
  gap: 1px;
}

.base-rating__star {
  color: #dddddd;
  font-size: 0.9rem;
  line-height: 1;
}

.base-rating__star--filled {
  color: #f5a623;
}

.base-rating__value {
  font-weight: 600;
  color: var(--color-text);
}

.base-rating__count {
  color: var(--color-text-muted);
}
</style>
