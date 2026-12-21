import { useEffect, useState } from 'react'
import {
  INSTALL_REQUEST_EVENT,
  installDismissed,
  snoozeInstall,
  useAppInstall,
} from '../useAppInstall'

export function InstallPrompt() {
  const { canInstall, installed, isIOS, promptInstall } = useAppInstall()
  const [visible, setVisible] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (installed) return

    const show = () => setVisible(true)
    const timer = window.setTimeout(() => {
      if (!installDismissed()) setVisible(true)
    }, 2500)

    window.addEventListener(INSTALL_REQUEST_EVENT, show)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener(INSTALL_REQUEST_EVENT, show)
    }
  }, [installed])

  useEffect(() => {
    if (installed) {
      setVisible(false)
      setShowHelp(false)
    }
  }, [installed])

  async function handleInstall() {
    if (!canInstall) {
      setShowHelp(true)
      return
    }
    setBusy(true)
    const result = await promptInstall()
    setBusy(false)
    if (result === 'accepted') {
      setVisible(false)
      setShowHelp(false)
    } else if (result === 'dismissed') {
      snoozeInstall()
      setVisible(false)
    } else {
      setShowHelp(true)
    }
  }

  function dismiss() {
    snoozeInstall()
    setVisible(false)
    setShowHelp(false)
  }

  if (!visible || installed) return null

  return (
    <>
      {showHelp && (
        <div
          className="install-help"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-help-title"
          onMouseDown={event => {
            if (event.target === event.currentTarget) setShowHelp(false)
          }}
        >
          <div className="install-help__card">
            <div className="install-help__head">
              <h2 className="install-help__title" id="install-help-title">
                Instalar Mi Garaje 📲
              </h2>
              <button
                type="button"
                className="install-help__close"
                onClick={() => setShowHelp(false)}
                aria-label="Cerrar"
              >
                ×
              </button>
            </div>
            {isIOS ? (
              <ol className="install-help__steps">
                <li>
                  Abrí esta página en <strong>Safari</strong>.
                </li>
                <li>
                  Tocá el botón <strong>Compartir</strong> (el cuadro con la flecha hacia arriba).
                </li>
                <li>
                  Deslizá y elegí <strong>“Agregar a pantalla de inicio”</strong>.
                </li>
                <li>
                  Tocá <strong>Agregar</strong> y listo: se abrirá como una app.
                </li>
              </ol>
            ) : (
              <ol className="install-help__steps">
                <li>
                  Abrí el menú del navegador (los tres puntos <strong>⋮</strong>).
                </li>
                <li>
                  Elegí <strong>“Instalar app”</strong> o <strong>“Agregar a pantalla de inicio”</strong>.
                </li>
                <li>Confirmá y abrila desde tu pantalla de inicio.</li>
              </ol>
            )}
            <button
              type="button"
              className="install-help__done"
              onClick={() => setShowHelp(false)}
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      <div className="install-banner-wrap">
        <div className="install-banner" role="region" aria-label="Instalar Mi Garaje">
          <img
            className="install-banner__icon"
            src="/icons/icon-192.png"
            alt=""
            width={44}
            height={44}
          />
          <div className="install-banner__body">
            <p className="install-banner__title">Instala Mi Garaje</p>
            <p className="install-banner__subtitle">Acceso directo y uso sin conexión.</p>
          </div>
          <div className="install-banner__actions">
            <button
              type="button"
              className="install-banner__install"
              onClick={() => void handleInstall()}
              disabled={busy}
            >
              {busy ? '…' : 'Instalar'}
            </button>
            <button
              type="button"
              className="install-banner__close"
              onClick={dismiss}
              aria-label="Ahora no"
              title="Ahora no"
            >
              ×
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
