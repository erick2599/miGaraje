import { Modal } from './Modal'

type Props = {
  isIOS: boolean
  canInstall: boolean
  busy: boolean
  onNativeInstall: () => void
  onClose: () => void
}

export function InstallDialog({ isIOS, canInstall, busy, onNativeInstall, onClose }: Props) {
  return (
    <Modal
      title="Instalar Mi Garaje"
      subtitle="Accedé como a una app, desde el ícono de tu pantalla."
      onClose={onClose}
    >
      <div className="install-dialog">
        {canInstall && (
          <button
            type="button"
            className="btn btn--primary btn--block"
            onClick={onNativeInstall}
            disabled={busy}
          >
            {busy ? 'Instalando…' : 'Instalar app ahora'}
          </button>
        )}

        {isIOS ? (
          <>
            <p className="install-dialog__intro">
              En iPhone/iPad, Safari no permite instalar con un botón automático. Hacé estos pasos
              una sola vez:
            </p>
            <ol className="install-steps">
              <li>
                <strong>Abrí esta página en Safari.</strong> (Si la estás viendo en Chrome u otra
                app, tocá «Compartir» y elegí «Abrir en Safari»).
              </li>
              <li>
                <strong>Tocá el botón Compartir</strong> (el cuadrado con una flecha hacia arriba,
                abajo en la pantalla).
              </li>
              <li>
                <strong>Buscá «Agregar a pantalla de inicio»</strong> y tocá esa opción.
              </li>
              <li>
                <strong>Confirmá con «Agregar».</strong> Ya vas a tener el ícono en tu pantalla.
              </li>
            </ol>
            <p className="install-dialog__hint">
              Importante: abrí la app instalada desde ese ícono (no desde Safari) para que funcione
              como app y mantenga el acceso sin conexión.
            </p>
          </>
        ) : (
          <>
            <p className="install-dialog__intro">
              Si el botón de arriba no aparece, podés instalarlo desde el menú del navegador:
            </p>
            <ol className="install-steps">
              <li>
                <strong>Android (Chrome):</strong> tocá el menú <span className="install-key">⋮</span>{' '}
                y elegí «Instalar aplicación» o «Agregar a pantalla de inicio».
              </li>
              <li>
                <strong>Computadora (Chrome/Edge):</strong> tocá el ícono de instalación en la barra
                de direcciones (o el menú → «Instalar página como aplicación»).
              </li>
              <li>
                <strong>Confirmá la instalación.</strong> Se abre como una app, sin tiendas ni
                descargas.
              </li>
            </ol>
            <p className="install-dialog__hint">
              Necesitás estar en <strong>https://www.migarajepersonal.com/</strong> (con conexión la
              primera vez). Después funciona sin internet.
            </p>
          </>
        )}
      </div>
    </Modal>
  )
}
