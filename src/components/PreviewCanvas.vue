<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useEditorStore } from '@/stores/editor'
import { renderPipeline } from '@/utils/renderPipeline'

const store = useEditorStore()
const { originalImage, activeOperations } = storeToRefs(store)

const canvasEl = ref<HTMLCanvasElement | null>(null)
let rafId = 0

function draw() {
  const canvas = canvasEl.value
  const image = originalImage.value
  if (!canvas || !image) return

  const rendered = renderPipeline(image, activeOperations.value)
  canvas.width = rendered.width
  canvas.height = rendered.height
  const ctx = canvas.getContext('2d')
  ctx?.drawImage(rendered, 0, 0)
}

function scheduleDraw() {
  cancelAnimationFrame(rafId)
  rafId = requestAnimationFrame(draw)
}

watch([originalImage, activeOperations], scheduleDraw, { deep: true, immediate: true })

onBeforeUnmount(() => cancelAnimationFrame(rafId))

defineExpose({ getCanvas: () => canvasEl.value })
</script>

<template>
  <div class="preview-wrap">
    <canvas v-if="originalImage" ref="canvasEl" class="preview-canvas" />
    <div v-else class="preview-empty">
      <v-icon icon="mdi-image-outline" size="64" color="grey" />
      <p>Load image to start</p>
    </div>
  </div>
</template>

<style scoped>
.preview-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 400px;
  background: repeating-conic-gradient(#e0e0e0 0% 25%, #f5f5f5 0% 50%) 50% / 20px 20px;
  border-radius: 8px;
  overflow: auto;
}

.preview-canvas {
  max-width: 100%;
  max-height: 70vh;
  object-fit: contain;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
}

.preview-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #888;
}
</style>
