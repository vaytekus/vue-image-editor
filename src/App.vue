<script setup lang="ts">
import { computed } from 'vue'
import { useDisplay } from 'vuetify'
import { useEditorStore } from '@/stores/editor'
import ToolbarActions from '@/components/ToolbarActions.vue'
import ImageUploader from '@/components/ImageUploader.vue'
import PreviewCanvas from '@/components/PreviewCanvas.vue'
import CropperPanel from '@/components/CropperPanel.vue'
import AdjustPanel from '@/components/AdjustPanel.vue'
import FilterPanel from '@/components/FilterPanel.vue'

const store = useEditorStore()

const { width } = useDisplay()
const isStackedHeader = computed(() => width.value < 768)
</script>

<template>
  <v-app>
    <v-app-bar color="primary" :height="isStackedHeader ? 112 : 64">
      <v-container
        fluid
        class="pa-4 app-container"
        :class="isStackedHeader ? 'header-row header-row--stacked' : 'header-row'"
      >
        <v-app-bar-title class="text-left">
          Image Editor
        </v-app-bar-title>

        <v-spacer v-if="!isStackedHeader" />

        <ToolbarActions :class="isStackedHeader ? 'justify-center' : 'mr-2'" />
      </v-container>
    </v-app-bar>
    <v-main>
      <v-container fluid class="pa-4 app-container">
        <v-row>
          <v-col cols="12" md="3">
            <v-card variant="outlined" class="pa-4 mb-4">
              <ImageUploader />
            </v-card>
            <template v-if="store.hasImage">
              <div class="edit-panels" :class="{ 'edit-panels--disabled': store.showOriginal }">
                <v-card variant="outlined" class="pa-4 mb-4">
                  <CropperPanel />
                </v-card>
                <v-card variant="outlined" class="pa-4 mb-4">
                  <AdjustPanel />
                </v-card>
                <v-card variant="outlined" class="pa-4 mb-4">
                  <FilterPanel />
                </v-card>
              </div>
            </template>
          </v-col>
          
          <v-col cols="12" md="9">
            <PreviewCanvas />
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.app-container {
  max-width: 1400px;
  margin-inline: auto;
}

.header-row {
  display: flex;
  align-items: center;
}

.header-row--stacked {
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
  padding-top: 8px;
  padding-bottom: 8px;
}

.edit-panels--disabled {
  pointer-events: none;
  opacity: 0.5;
}
</style>