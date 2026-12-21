import { useState } from 'react'
import { InstallButton } from './InstallButton'
import { useAppInstall } from '../useAppInstall'

const DISMISS_KEY = 'garaje.install.dismissedUntil'
const DISMISS_DAYS = 30

function isSnoozed(): boolean {
  try {
    const until = Number(localStorage.getItem(DISMISS_KEY))
    return Number.isFinite(until) && until > Date.now()
  } catch {
    return false
  }
}

export function InstallCard() {
  const { canInstall, installed, isIOS } = useAppInstall()
  const [snoozed, setSnoozed] = useState(isSnoozed)

  function snooze() {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now() + DISMISS_DAYS * 86_400_000))
    } catch {
      // Sin almacenamiento: se oculta solo en esta sesión.
    }
    setSnoozed(true)
  }

  if (installed || snoozed || (!isIOS && !canInstall)) return null

  return (
    <section className="install" aria-label="Instalar Garaje">
      <div className="install__body">
        <p className="install__label">App instalable</p>
        <h2 className="install__title">
          {isIOS ? 'Llevá Garaje en tu iPhone' : 'Instalá Garaje en tu dispositivo'}
        </h2>
        <p className="install__text">
          {isIOS
            ? 'Tocá el botón de abajo y seguí los pasos para dejarlo en tu pantalla de inicio.'
            : 'Se abre como una app, sin tiendas ni descargas. Funciona sin conexión y se actualiza sola.'}
        </p>
        <div className="install__actions">
          <InstallButton className="btn btn--primary btn--sm" />
          <button type="button" className="btn btn--ghost btn--sm" onClick={snooze}>
            Ahora no
          </button>
        </div>
      </div>
    </section>
  )
}
