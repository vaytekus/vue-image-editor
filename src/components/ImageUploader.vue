<script setup lang="ts">
import { ref } from 'vue'
import { useEditorStore } from '@/stores/editor'
import { parseExportManifest } from '@/utils/parseExportManifest'

const store = useEditorStore()
const error = ref('')
const fileInput = ref<HTMLInputElement | null>(null)
const jsonInput = ref<HTMLInputElement | null>(null)

function openFileDialog() {
  fileInput.value?.click()
}

function openJsonDialog() {
  jsonInput.value?.click()
}

async function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0] ?? null
  input.value = ''
  if (!file) return

  if (!file.type.startsWith('image/')) {
    error.value = 'Please, select an image file'
    return
  }

  error.value = ''
  try {
    await store.loadImage(file)
  } catch {
    error.value = 'Failed to load image'
  }
}

async function onJsonChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0] ?? null
  input.value = ''
  if (!file) return

  error.value = ''
  try {
    const manifest = await parseExportManifest(file)
    store.applyOperations(manifest.operations)
  } catch {
    error.value = 'Failed to import operations'
  }
}
</script>

<template>
  <div>
    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      class="hidden-input"
      @change="onFileChange"
    />
    <v-btn
      prepend-icon="mdi-upload"
      variant="outlined"
      block
      :title="store.hasImage ? store.fileName : undefined"
      @click="openFileDialog"
    >
      <span class="upload-btn-text">{{ store.hasImage ? store.fileName : 'Upload image' }}</span>
    </v-btn>

    <input
      ref="jsonInput"
      type="file"
      accept="application/json"
      class="hidden-input"
      @change="onJsonChange"
    />
    <v-tooltip text="Apply operations from a previously exported JSON file to the current image" location="bottom">
      <template #activator="{ props: tooltipProps }">
        <v-btn
          prepend-icon="mdi-code-json"
          variant="outlined"
          block
          class="mt-2"
          :disabled="!store.hasImage"
          v-bind="tooltipProps"
          @click="openJsonDialog"
        >
          Import JSON
        </v-btn>
      </template>
    </v-tooltip>

    <div v-if="error" class="text-caption text-error mt-1">{{ error }}</div>
  </div>
</template>

<style scoped>
.hidden-input {
  display: none;
}

.upload-btn-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

:deep(.v-btn__content) {
  min-width: 0;
  overflow: hidden;
}
</style>
