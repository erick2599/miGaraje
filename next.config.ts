import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import withSerwistInit from '@serwist/next'
import type { NextConfig } from 'next'

/**
 * Archivos públicos que conviene precachear (íconos, favicon, imagen OG).
 * Se listan con "/" explícitos para evitar rutas con "\" en Windows.
 */
function publicPrecacheEntries() {
  const publicDir = path.join(process.cwd(), 'public')
  const files = [
    'apple-touch-icon.png',
    'favicon.svg',
    'icons/icon-192.png',
    'icons/icon-512.png',
    'icons/icon-maskable-512.png',
    'og-image.png',
  ]

  return files
    .filter(file => fs.existsSync(path.join(publicDir, file)))
    .map(file => ({
      url: `/${file}`,
      revision: crypto
        .createHash('md5')
        .update(fs.readFileSync(path.join(publicDir, file)))
        .digest('hex'),
    }))
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Serwist agrega un plugin de webpack (usado en `next build --webpack`).
  // En desarrollo se corre con Turbopack y Serwist deshabilitado.
  turbopack: {},
  // Compatibilidad temporal durante la migración: expone también VITE_SUPABASE_*
  // al bundle de cliente hasta completar el cambio a NEXT_PUBLIC_*.
  env: {
    VITE_SUPABASE_URL: process.env.VITE_SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL,
    VITE_SUPABASE_ANON_KEY:
      process.env.VITE_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
  async redirects() {
    return [
      {
        // URL histórica de la política de privacidad (Vite/public).
        source: '/privacidad.html',
        destination: '/privacidad',
        permanent: true,
      },
    ]
  },
}

const withSerwist = withSerwistInit({
  swSrc: 'src/app/sw.ts',
  swDest: 'public/sw.js',
  swUrl: '/sw.js',
  scope: '/',
  // El registro y el aviso de actualización los maneja PwaRegisterClient.
  register: false,
  cacheOnNavigation: false,
  reloadOnOnline: false,
  // En desarrollo se usa Turbopack sin Service Worker; en build se genera con webpack.
  disable: process.env.NODE_ENV === 'development',
  // Reemplaza el glob por defecto de public/ (en Windows genera "\").
  additionalPrecacheEntries: publicPrecacheEntries(),
  manifestTransforms: [
    manifest => ({
      // En Windows glob devuelve rutas con "\"; el manifest de precache usa "/".
      manifest: manifest.map(entry => ({
        ...entry,
        url: entry.url.replace(/\\/g, '/'),
      })),
      warnings: [],
    }),
  ],
})

export default withSerwist(nextConfig)
