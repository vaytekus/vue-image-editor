<script setup lang="ts">
import { computed } from 'vue'
import { useEditorStore } from '@/stores/editor'
import Slider from '@/components/Slider.vue'
import type { FilterName } from '@/types'

const store = useEditorStore()

const selected = computed<FilterName | null>({
  get: () => store.filter?.name ?? null,
  set: (name) => {
    if (name === null) {
      store.clearFilter()
    } else {
      store.setFilter(name, store.filter?.amount ?? 100)
    }
  },
})

const amount = computed({
  get: () => store.filter?.amount ?? 100,
  set: (v: number) => {
    if (store.filter) store.setFilter(store.filter.name, v)
  },
})

const options = [
  { title: 'No filter', value: null },
  { title: 'Grayscale', value: 'grayscale' as const },
  { title: 'Sepia', value: 'sepia' as const },
]
</script>

<template>
  <div class="filter-panel">
    <v-select
      v-model="selected"
      :items="options"
      item-title="title"
      item-value="value"
      variant="outlined"
      density="comfortable"
      hide-details="auto"
    />

    <Slider v-if="selected" v-model="amount" label="Intensity" :min="0" :max="100" class="mt-2" />
  </div>
</template>

<style scoped>
.filter-panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
