import type { ExportManifest } from '@/types'

export async function parseExportManifest(file: File): Promise<ExportManifest> {
  const text = await file.text()
  const data = JSON.parse(text)

  if (!data || typeof data !== 'object' || !Array.isArray(data.operations)) {
    throw new Error('Invalid operations file')
  }

  return data as ExportManifest
}
