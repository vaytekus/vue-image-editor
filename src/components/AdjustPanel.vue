<script setup lang="ts">
import { computed } from 'vue'
import { useEditorStore } from '@/stores/editor'
import Slider from '@/components/Slider.vue'

const store = useEditorStore()

const brightness = computed({
  get: () => store.adjust.brightness,
  set: (v: number) => store.setAdjust({ brightness: v }),
})
const contrast = computed({
  get: () => store.adjust.contrast,
  set: (v: number) => store.setAdjust({ contrast: v }),
})
const saturation = computed({
  get: () => store.adjust.saturation,
  set: (v: number) => store.setAdjust({ saturation: v }),
})
</script>

<template>
  <div class="adjust-panel">
    <Slider v-model="brightness" label="Brightness" />
    <Slider v-model="contrast" label="Contrast" />
    <Slider v-model="saturation" label="Saturation" />
  </div>
</template>

<style scoped>
.adjust-panel {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.value-label {
  width: 44px;
  text-align: right;
  font-size: 0.85em;
  color: #666;
}
</style>
