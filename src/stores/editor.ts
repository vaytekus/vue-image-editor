import { acceptHMRUpdate, defineStore } from 'pinia';

import type { Operation, AdjustType, CropType, FilterType } from '@/types';
import { NEUTRAL_ADJUST, isNeutralAdjust } from '@/types';
import { readFileAsDataUrl } from '@/utils/readFileAsDataUrl';
import { loadImageElement } from '@/utils/loadImageElement';

export const useEditorStore = defineStore('editor', {
  state: () => ({
    originalImage: null as HTMLImageElement | null,
    fileName: '',
    crop: null as CropType | null,
    filter: null as FilterType | null,
    adjust: { type: 'adjust', ...NEUTRAL_ADJUST } as AdjustType,
    showOriginal: false
  }),
  getters: {
    hasImage(state): boolean {
      return state.originalImage !== null
    },
    hasEdits(state): boolean {
      return state.crop !== null || !isNeutralAdjust(state.adjust) || state.filter !== null
    },
    operations(state): Operation[] {
      const ops: Operation[] = []
      if (state.crop) ops.push(state.crop)
      if (!isNeutralAdjust(state.adjust)) ops.push(state.adjust)
      if (state.filter) ops.push(state.filter)
      return ops
    },
    activeOperations(state): Operation[] {
      return state.showOriginal ? [] : this.operations
    },
  },
  actions: {
    async loadImage(file: File) {
      const dataUrl = await readFileAsDataUrl(file)
      const img = await loadImageElement(dataUrl)
      this.originalImage = img
      this.fileName = file.name
      this.crop = null
      this.adjust = { type: 'adjust', ...NEUTRAL_ADJUST }
      this.filter = null
      this.showOriginal = false
    },
    setCrop(rect: Omit<CropType, 'type'>) {
      this.crop = { type: 'crop', ...rect }
    },
    clearCrop() {
      this.crop = null
    },
    setAdjust(values: Partial<Omit<AdjustType, 'type'>>) {
      this.adjust = { ...this.adjust, ...values }
    },
    setFilter(name: FilterType['name'], amount: number) {
      this.filter = { type: 'filter', name, amount }
    },
    clearFilter() {
      this.filter = null
    },
    applyOperations(operations: Operation[]) {
      this.crop = null
      this.adjust = { type: 'adjust', ...NEUTRAL_ADJUST }
      this.filter = null
      for (const op of operations) {
        if (op.type === 'crop') this.crop = op
        else if (op.type === 'adjust') this.adjust = op
        else if (op.type === 'filter') this.filter = op
      }
      this.showOriginal = false
    },
    reset() {
      this.crop = null
      this.adjust = { type: 'adjust', ...NEUTRAL_ADJUST }
      this.filter = null
      this.showOriginal = false
    },
  },
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useEditorStore, import.meta.hot));
}
