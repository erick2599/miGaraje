'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Deja en caché el HTML de "/" y "/app" apenas el Service Worker controla la
 * página, para que ambas rutas abran sin conexión aunque no se hayan visitado.
 */
async function warmUpOfflineShell(): Promise<void> {
  if (!navigator.onLine) return

  if (!navigator.serviceWorker.controller) {
    await new Promise<void>(resolve => {
      let done = false
      const finish = () => {
        if (done) return
        done = true
        window.clearTimeout(timer)
        navigator.serviceWorker.removeEventListener('controllerchange', finish)
        resolve()
      }
      const timer = window.setTimeout(finish, 5000)
      navigator.serviceWorker.addEventListener('controllerchange', finish)
    })
  }

  if (!navigator.onLine) return
  for (const path of ['/', '/app']) {
    void fetch(path, { credentials: 'same-origin' }).catch(() => {})
  }
}

/**
 * Registra el Service Worker de Serwist en producción y muestra un aviso
 * cuando hay una versión nueva esperando. El usuario decide cuándo recargar.
 */
export function PwaRegisterClient() {
  const [updateReady, setUpdateReady] = useState(false)
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null)
  const applyingRef = useRef(false)

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return

    let cancelled = false

    async function register() {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/' })
        if (cancelled) return
        registrationRef.current = registration

        void warmUpOfflineShell()

        if (registration.waiting) setUpdateReady(true)

        registration.addEventListener('updatefound', () => {
          const installing = registration.installing
          if (!installing) return
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              setUpdateReady(true)
            }
          })
        })
      } catch (error) {
        console.warn('No se pudo registrar el service worker de Garaje.', error)
      }
    }

    void register()

    // En apps instaladas, buscar actualizaciones al volver a primer plano.
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void registrationRef.current?.update()
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return

    const handleControllerChange = () => {
      if (!applyingRef.current) return
      applyingRef.current = false
      window.location.reload()
    }

    navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange)
    return () =>
      navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange)
  }, [])

  function applyUpdate() {
    const waiting = registrationRef.current?.waiting
    if (waiting) {
      applyingRef.current = true
      waiting.postMessage({ type: 'SKIP_WAITING' })
      return
    }
    window.location.reload()
  }

  if (!updateReady) return null

  return (
    <div className="update-banner-wrap">
      <div className="update-banner" role="status" aria-live="polite">
        <span className="update-banner__icon" aria-hidden="true">
          ✨
        </span>
        <span className="update-banner__text">Hay una nueva versión disponible.</span>
        <button type="button" className="update-banner__btn" onClick={applyUpdate}>
          Actualizar
        </button>
        <button
          type="button"
          className="update-banner__close"
          onClick={() => setUpdateReady(false)}
          aria-label="Ahora no"
          title="Ahora no"
        >
          ×
        </button>
      </div>
    </div>
  )
}
