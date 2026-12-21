import { useState } from 'react'
import { InstallDialog } from './InstallDialog'
import { useAppInstall } from '../useAppInstall'

type Props = {
  className?: string
  label?: string
}

export function InstallButton({ className = 'btn btn--ghost btn--sm', label = 'Instalar app' }: Props) {
  const { canInstall, installed, isIOS, promptInstall } = useAppInstall()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)

  if (installed) return null

  async function handleInstall() {
    setBusy(true)
    const result = await promptInstall()
    setBusy(false)
    if (result !== 'accepted') setOpen(true)
  }

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          if (canInstall) void handleInstall()
          else setOpen(true)
        }}
        disabled={busy}
      >
        {busy ? 'Instalando…' : label}
      </button>
      {open && (
        <InstallDialog
          isIOS={isIOS}
          canInstall={canInstall}
          busy={busy}
          onNativeInstall={() => void handleInstall()}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  )
}
