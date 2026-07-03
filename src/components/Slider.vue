<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    modelValue: number
    min?: number
    max?: number
  }>(),
  { min: 0, max: 200 },
)

defineEmits<{ 'update:modelValue': [value: number] }>()
</script>

<template>
  <div class="adjust-slider">
    <div class="adjust-slider__header">
      <span class="adjust-slider__label">{{ label }}</span>
      <span class="adjust-slider__value">{{ modelValue }}%</span>
    </div>
    <v-slider
      :model-value="modelValue"
      :min="min"
      :max="max"
      step="1"
      thumb-label
      hide-details="auto"
      density="comfortable"
      @update:model-value="$emit('update:modelValue', $event)"
    />
  </div>
</template>

<style scoped>
.adjust-slider__header {
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
}

.adjust-slider__value {
  color: #666;
}
</style>
