import type { ExportManifest, Operation } from '@/types'

export function buildExportManifest(
  source: HTMLImageElement,
  fileName: string,
  operations: Operation[],
): ExportManifest {
  return {
    version: 1,
    sourceImage: {
      fileName,
      width: source.naturalWidth,
      height: source.naturalHeight,
    },
    operations,
  }
}
