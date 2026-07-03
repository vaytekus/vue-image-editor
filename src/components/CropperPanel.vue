<script setup lang="ts">
import { nextTick, ref } from 'vue'
import Cropper from 'cropperjs'
import 'cropperjs/dist/cropper.css'
import { useEditorStore } from '@/stores/editor'

const store = useEditorStore()

const dialogOpen = ref(false)
const imageEl = ref<HTMLImageElement | null>(null)
let cropper: Cropper | null = null

async function openCropMode() {
  if (!store.originalImage) return
  dialogOpen.value = true
  await nextTick()

  const img = imageEl.value
  if (!img) return

  cropper = new Cropper(img, {
    viewMode: 1,
    autoCropArea: 1,
    background: false,
    ready() {
      if (store.crop && cropper) {
        cropper.setData({
          x: store.crop.x,
          y: store.crop.y,
          width: store.crop.width,
          height: store.crop.height,
        })
      }
    },
  })
}

function confirmCrop() {
  if (!cropper) return
  const data = cropper.getData(true)
  store.setCrop({ x: data.x, y: data.y, width: data.width, height: data.height })
  closeCropMode()
}

function clearAndClose() {
  store.clearCrop()
  closeCropMode()
}

function closeCropMode() {
  cropper?.destroy()
  cropper = null
  dialogOpen.value = false
}
</script>

<template>
  <div class="crop-row">
    <v-btn
      prepend-icon="mdi-crop"
      variant="outlined"
      block
      :disabled="!store.hasImage"
      @click="openCropMode"
    >
      Crop
    </v-btn>

    <dl v-if="store.crop" class="crop-data">
      <div class="crop-data__item"><dt>X</dt><dd>{{ Math.round(store.crop.x) }}</dd></div>
      <div class="crop-data__item"><dt>Y</dt><dd>{{ Math.round(store.crop.y) }}</dd></div>
      <div class="crop-data__item"><dt>W</dt><dd>{{ Math.round(store.crop.width) }}</dd></div>
      <div class="crop-data__item"><dt>H</dt><dd>{{ Math.round(store.crop.height) }}</dd></div>
    </dl>
  </div>

  <v-dialog v-model="dialogOpen" max-width="900" persistent>
    <v-card>
      <v-card-title>Обрізка зображення</v-card-title>
      <v-card-text>
        <div class="cropper-wrap">
          <img v-if="store.originalImage" ref="imageEl" :src="store.originalImage.src" alt="crop source" />
        </div>
      </v-card-text>
      <v-card-actions>
        <v-btn variant="text" v-if="store.crop" @click="clearAndClose">Скинути кроп</v-btn>
        <v-spacer />
        <v-btn variant="text" @click="closeCropMode">Скасувати</v-btn>
        <v-btn color="primary" variant="flat" @click="confirmCrop">Застосувати</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.crop-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.crop-data {
  display: flex;
  gap: 10px;
  margin: 0;
  font-size: 0.8em;
  color: #666;
}

.crop-data__item {
  display: flex;
  gap: 3px;
}

.crop-data__item dt {
  font-weight: 600;
}

.crop-data__item dd {
  margin: 0;
}

.cropper-wrap {
  max-height: 65vh;
  overflow: visible;
}

.cropper-wrap img {
  display: block;
  max-width: 100%;
}

.cropper-wrap :deep(.cropper-point) {
  width: 12px;
  height: 12px;
}

.cropper-wrap :deep(.cropper-point.point-nw) {
  top: -6px;
  left: -6px;
}

.cropper-wrap :deep(.cropper-point.point-ne) {
  top: -6px;
  right: -6px;
}

.cropper-wrap :deep(.cropper-point.point-sw) {
  bottom: -6px;
  left: -6px;
}

.cropper-wrap :deep(.cropper-point.point-se) {
  bottom: -6px;
  right: -6px;
}
</style>
