export interface CropType {
  type: 'crop',
  x: number,
  y: number,
  width: number,
  height: number
}

export type FilterName = 'grayscale' | 'sepia'

export interface FilterType {
  type: 'filter',
  name: FilterName,
  amount: number
}

export interface AdjustType {
  type: 'adjust',
  brightness: number,
  contrast: number,
  saturation: number
}

export type Operation = CropType | AdjustType | FilterType

export const NEUTRAL_ADJUST: Omit<AdjustType, 'type'> = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
}

export function isNeutralAdjust(op: AdjustType): boolean {
  return op.brightness === 100 && op.contrast === 100 && op.saturation === 100
}

export interface ExportManifest {
  version: 1
  sourceImage: {
    fileName: string
    width: number
    height: number
  }
  operations: Operation[]
}
