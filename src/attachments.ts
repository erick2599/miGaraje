import type { ServiceAttachment } from './types'

export const MAX_ATTACHMENTS = 5
export const MAX_PDF_BYTES = 3 * 1024 * 1024

export function newAttachmentId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('No se pudo leer el archivo.'))
    reader.readAsDataURL(file)
  })
}

function compressImage(file: File, maxDim = 1280, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        let { width, height } = img
        if (width > maxDim || height > maxDim) {
          const scale = Math.min(maxDim / width, maxDim / height)
          width = Math.round(width * scale)
          height = Math.round(height * scale)
        }
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('No se pudo procesar la imagen.'))
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.onerror = () => reject(new Error('No se pudo procesar la imagen.'))
      img.src = String(reader.result)
    }
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'))
    reader.readAsDataURL(file)
  })
}

export async function fileToAttachment(file: File): Promise<ServiceAttachment> {
  const isImage = file.type.startsWith('image/')
  const dataUrl = isImage ? await compressImage(file) : await readFileAsDataUrl(file)
  return {
    id: newAttachmentId(),
    name: file.name || (isImage ? 'foto.jpg' : 'archivo.pdf'),
    type: isImage ? 'image/jpeg' : file.type || 'application/octet-stream',
    dataUrl,
  }
}

export function isSupportedAttachment(file: File): { ok: boolean; reason?: string } {
  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
  const isImage = file.type.startsWith('image/')
  if (!isPdf && !isImage) {
    return { ok: false, reason: 'Solo se permiten imágenes o archivos PDF.' }
  }
  if (isPdf && file.size > MAX_PDF_BYTES) {
    return { ok: false, reason: `El PDF "${file.name}" supera 3 MB. Usa uno más liviano.` }
  }
  return { ok: true }
}
