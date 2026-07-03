import type { AdjustType, CropType, FilterType, Operation } from '@/types'

export function renderPipeline(source: HTMLImageElement, ops: Operation[]): HTMLCanvasElement {
  const crop = ops.find((op): op is CropType => op.type === 'crop')
  const adjust = ops.find((op): op is AdjustType => op.type === 'adjust')
  const filter = ops.find((op): op is FilterType => op.type === 'filter')

  const sx = crop?.x ?? 0
  const sy = crop?.y ?? 0
  const sw = crop?.width ?? source.naturalWidth
  const sh = crop?.height ?? source.naturalHeight

  const canvas = document.createElement('canvas')
  canvas.width = sw
  canvas.height = sh

  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D context unavailable')

  ctx.filter = buildFilterString(adjust, filter)
  ctx.drawImage(source, sx, sy, sw, sh, 0, 0, sw, sh)

  return canvas
}

function buildFilterString(adjust: AdjustType | undefined, filter: FilterType | undefined): string {
  const parts: string[] = []

  if (adjust) {
    parts.push(`brightness(${adjust.brightness}%)`)
    parts.push(`contrast(${adjust.contrast}%)`)
    parts.push(`saturate(${adjust.saturation}%)`)
  }

  if (filter) {
    parts.push(`${filter.name}(${filter.amount}%)`)
  }

  return parts.length > 0 ? parts.join(' ') : 'none'
}
