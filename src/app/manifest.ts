import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Garaje — Mantenimiento de carro y moto',
    short_name: 'Garaje',
    description:
      'Plan y historial de mantenimiento para carro y moto, en kilómetros o millas: aceite, llantas, frenos, revisiones y vencimientos.',
    lang: 'es',
    dir: 'ltr',
    start_url: '/app',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    theme_color: '#2563eb',
    background_color: '#f4f6fa',
    categories: ['auto', 'productivity', 'utilities'],
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
