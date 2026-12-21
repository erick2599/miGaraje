import { requestInstallPrompt, useAppInstall } from '../useAppInstall'

type Props = {
  className?: string
  label?: string
}

/** Enlace discreto para volver a mostrar el aviso de instalación cuando se quiera. */
export function InstallButton({
  className = 'link',
  label = '📲 Instalar app',
}: Props) {
  const { installed } = useAppInstall()

  if (installed) return null

  return (
    <button type="button" className={className} onClick={requestInstallPrompt}>
      {label}
    </button>
  )
}
