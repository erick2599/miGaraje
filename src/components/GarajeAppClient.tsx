'use client'

import dynamic from 'next/dynamic'

/**
 * Toda la aplicación interactiva es local-first y usa APIs del navegador
 * (IndexedDB, localStorage, canvas, eventos PWA). Se carga solo en cliente
 * para mantener paridad con el build Vite y evitar desajustes de hidratación.
 */
const App = dynamic(() => import('../App'), {
  ssr: false,
  loading: () => (
    <main className="loading" style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center' }}>
      <p>Cargando Garaje…</p>
    </main>
  ),
})

export function GarajeAppClient() {
  return <App />
}
