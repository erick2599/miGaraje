import type { Metadata } from 'next'
import { GarajeAppClient } from '../../components/GarajeAppClient'

/**
 * Ruta definitiva de la aplicación interactiva según la arquitectura aprobada.
 * Mientras "/" siga sirviendo la app en las Fases 1-2, se marca noindex para
 * evitar contenido duplicado; se revisará al construir la landing en Fase 3.
 */
export const metadata: Metadata = {
  title: 'Mi Garaje — Tu app de mantenimiento',
  robots: { index: false, follow: true },
}

export default function GarageAppPage() {
  return <GarajeAppClient />
}
