<script setup lang="ts">
import { useEditorStore } from '@/stores/editor'
import { renderPipeline } from '@/utils/renderPipeline'
import { downloadCanvas, withExportSuffix } from '@/utils/downloadCanvas'
import { downloadJson } from '@/utils/downloadJson'
import { buildExportManifest } from '@/utils/buildExportManifest'

const store = useEditorStore()

function exportImage() {
  if (!store.originalImage) return
  const canvas = renderPipeline(store.originalImage, store.operations)
  downloadCanvas(canvas, store.fileName)
}

function exportOperationsJson() {
  if (!store.originalImage) return
  const manifest = buildExportManifest(store.originalImage, store.fileName, store.operations)
  downloadJson(manifest, withExportSuffix(store.fileName, 'json'))
}
</script>

<template>
  <div class="toolbar-actions">
    <v-btn
      prepend-icon="mdi-restore"
      variant="text"
      :disabled="!store.hasEdits"
      @click="store.reset()"
    >
      <span class="d-none d-sm-inline">Reset</span>
    </v-btn>

    <v-btn
      :prepend-icon="store.showOriginal ? 'mdi-pencil-outline' : 'mdi-eye-outline'"
      variant="text"
      :disabled="!store.hasEdits"
      @click="store.showOriginal = !store.showOriginal"
    >
      <span class="d-none d-sm-inline">{{ store.showOriginal ? 'Edited' : 'Original' }}</span>
    </v-btn>

    <v-menu>
      <template #activator="{ props: menuProps }">
        <v-btn
          prepend-icon="mdi-download"
          color="white"
          variant="flat"
          class="text-primary"
          :disabled="!store.hasImage"
          v-bind="menuProps"
        >
          <span class="d-none d-sm-inline">Export</span>
        </v-btn>
      </template>

      <v-list>
        <v-list-item prepend-icon="mdi-image-outline" title="Export Image" @click="exportImage" />
        <v-list-item prepend-icon="mdi-code-json" title="Export JSON" @click="exportOperationsJson" />
      </v-list>
    </v-menu>
  </div>
</template>

<style scoped>
.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
