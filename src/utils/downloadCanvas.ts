export function downloadCanvas(canvas: HTMLCanvasElement, fileName: string) {
  canvas.toBlob((blob) => {
    if (!blob) return
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = withExportSuffix(fileName, 'png')
    link.click()
    URL.revokeObjectURL(url)
  }, 'image/png')
}

export function withExportSuffix(fileName: string, extension: string): string {
  const base = fileName.replace(/\.[^.]+$/, '') || 'image'
  return `${base}-edited.${extension}`
}
