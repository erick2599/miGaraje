/// <reference lib="webworker" />

import type { PrecacheEntry, RuntimeCaching, SerwistGlobalConfig } from 'serwist'
import {
  CacheFirst,
  ExpirationPlugin,
  NetworkFirst,
  NetworkOnly,
  Serwist,
  StaleWhileRevalidate,
} from 'serwist'

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined
  }
}

declare const self: ServiceWorkerGlobalScope

const DAY = 24 * 60 * 60
const STATIC_CACHE_SECONDS = 30 * DAY

/**
 * Estrategias de caché de la PWA:
 * - Solo se cachean recursos del mismo origen. Supabase (otro origen) y /api
 *   siempre van a la red y nunca se guardan en caché.
 * - Las páginas (/, /app, /privacidad) y los payloads RSC usan NetworkFirst
 *   con respaldo en caché: con red muestran la última versión y sin conexión
 *   abren lo último que se visitó.
 */
const runtimeCaching: RuntimeCaching[] = [
  {
    matcher: ({ url, sameOrigin }) =>
      sameOrigin && /\/_next\/static\/.+\.(?:js|css)$/i.test(url.pathname),
    handler: new CacheFirst({
      cacheName: 'next-static-assets',
      plugins: [
        new ExpirationPlugin({ maxEntries: 80, maxAgeSeconds: STATIC_CACHE_SECONDS }),
      ],
    }),
  },
  {
    matcher: ({ url, sameOrigin }) =>
      sameOrigin && /\.(?:png|jpe?g|gif|svg|ico|webp|avif|woff2?)$/i.test(url.pathname),
    handler: new StaleWhileRevalidate({
      cacheName: 'static-assets',
      plugins: [
        new ExpirationPlugin({ maxEntries: 80, maxAgeSeconds: STATIC_CACHE_SECONDS }),
      ],
    }),
  },
  {
    matcher: ({ request, url, sameOrigin }) =>
      sameOrigin &&
      request.headers.get('RSC') === '1' &&
      url.pathname !== '/api' &&
      !url.pathname.startsWith('/api/'),
    handler: new NetworkFirst({
      cacheName: 'next-rsc',
      networkTimeoutSeconds: 10,
      plugins: [new ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: DAY })],
    }),
  },
  {
    // Navegaciones y HTML de las rutas públicas de la app. PwaRegisterClient
    // además precalienta "/" y "/app" para que ambos abran sin conexión.
    matcher: ({ request, url, sameOrigin }) =>
      sameOrigin &&
      !url.pathname.startsWith('/api/') &&
      url.pathname !== '/api' &&
      (request.mode === 'navigate' ||
        (request.method === 'GET' &&
          (url.pathname === '/' || url.pathname === '/app' || url.pathname === '/privacidad'))),
    handler: new NetworkFirst({
      cacheName: 'app-pages',
      networkTimeoutSeconds: 10,
      plugins: [new ExpirationPlugin({ maxEntries: 24, maxAgeSeconds: DAY })],
    }),
  },
  {
    matcher: ({ url, sameOrigin }) =>
      sameOrigin &&
      !url.pathname.startsWith('/api/') &&
      /\.(?:json|xml|webmanifest)$/i.test(url.pathname),
    handler: new StaleWhileRevalidate({
      cacheName: 'static-data',
      plugins: [new ExpirationPlugin({ maxEntries: 16, maxAgeSeconds: 7 * DAY })],
    }),
  },
  {
    // Supabase y /api: siempre red, nunca caché.
    matcher: ({ url }) =>
      url.hostname.endsWith('.supabase.co') ||
      url.pathname === '/api' ||
      url.pathname.startsWith('/api/'),
    handler: new NetworkOnly(),
  },
  {
    // Cualquier otra petición (incluidos otros orígenes): solo red.
    matcher: /.*/i,
    handler: new NetworkOnly(),
  },
]

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: false,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching,
})

serwist.addEventListeners()

// PwaRegisterClient envía SKIP_WAITING cuando el usuario acepta actualizar.
self.addEventListener('message', (event: ExtendableMessageEvent) => {
  if (
    event.data &&
    typeof event.data === 'object' &&
    'type' in event.data &&
    event.data.type === 'SKIP_WAITING'
  ) {
    void self.skipWaiting()
  }
})
