import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_NAME, SITE_URL } from '../../lib/site'
import './privacidad.css'

const TITLE = 'Política de privacidad — Mi Garaje Personal'
const DESCRIPTION =
  'Política de privacidad de Mi Garaje Personal: qué datos guarda la app de mantenimiento de carro y moto, dónde se almacenan y cómo eliminarlos.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/privacidad' },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: SITE_NAME,
    url: `${SITE_URL}/privacidad`,
    title: TITLE,
    description: 'Qué datos guarda Mi Garaje Personal, dónde se almacenan y cómo eliminarlos.',
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: 'Qué datos guarda Mi Garaje Personal, dónde se almacenan y cómo eliminarlos.',
  },
}

export default function PrivacyPage() {
  return (
    <main className="legal">
      <p className="eyebrow">Garaje</p>
      <h1>Política de privacidad</h1>
      <p className="updated">Última actualización: 16 de diciembre de 2026</p>

      <p>
        Garaje es una app para llevar el mantenimiento del carro o la moto. Esta página explica qué
        datos se tratan, dónde se guardan y cómo podés eliminarlos. Es un documento simple, pensado
        para una app sin publicidad ni rastreo.
      </p>

      <h2>1. Qué datos se guardan</h2>
      <ul>
        <li>
          <strong>Datos del garaje:</strong> nombre del vehículo, odómetro (en kilómetros o millas),
          servicios, vencimientos, fechas, costos e historial que cargues.
        </li>
        <li>
          <strong>Fotos/recibos que adjuntes (opcional):</strong> imágenes o PDF que subas a un
          registro de servicio. Se guardan como parte del historial para que puedas consultarlos.
        </li>
        <li>
          <strong>Email:</strong> solo si creás una cuenta para sincronizar. Se usa para enviarte un
          código o enlace de acceso; no hay contraseñas.
        </li>
      </ul>
      <p>
        No se piden nombre, teléfono, dirección ni datos de pago. La app no incluye analítica,
        publicidad, ni cookies de seguimiento.
      </p>

      <h2>2. Dónde se guardan</h2>
      <p>
        <strong>Sin cuenta:</strong> todo queda en tu dispositivo, en el almacenamiento del navegador
        (IndexedDB, con una copia en <code>localStorage</code>). Si borrás los datos del navegador o
        desinstalás la app, esa información se pierde.
      </p>
      <p>
        <strong>Con cuenta:</strong> el garaje (incluyendo los adjuntos que hayas agregado) se guarda
        además en{' '}
        <a href="https://supabase.com" rel="noreferrer noopener" target="_blank">
          Supabase
        </a>
        , que actúa como proveedor de base de datos y autenticación, para poder sincronizarlo entre
        tus dispositivos. Supabase aloja los datos en la región elegida al crear el proyecto. El
        sitio se publica con{' '}
        <a href="https://vercel.com" rel="noreferrer noopener" target="_blank">
          Vercel
        </a>
        , que puede registrar datos técnicos (como la IP) en sus registros de acceso por seguridad y
        funcionamiento.
      </p>

      <h2>3. Para qué se usan</h2>
      <ul>
        <li>Mostrar tu plan de mantenimiento y calcular vencimientos.</li>
        <li>Guardar y recuperar tus datos cuando volvés a abrir la app.</li>
        <li>Sincronizar el mismo garaje entre tus dispositivos, si iniciás sesión.</li>
        <li>Enviarte el código o enlace de acceso cuando lo pedís.</li>
      </ul>
      <p>No se venden ni se comparten datos con terceros para publicidad.</p>

      <h2>4. Cuánto tiempo se conservan</h2>
      <p>
        Los datos locales permanecen hasta que los borres desde la app o el navegador. Los datos de la
        cuenta permanecen mientras la cuenta exista. Podés borrar el contenido del garaje desde la
        app en cualquier momento; eso elimina también la copia sincronizada en la nube.
      </p>

      <h2>5. Eliminación y control de tus datos</h2>
      <ul>
        <li>
          <strong>Exportar tus datos:</strong> usa «Descargar copia JSON» en la app.
        </li>
        <li>
          <strong>Borrar datos del garaje:</strong> usa «Reiniciar garaje». Si tenés sesión iniciada,
          también se borra la copia sincronizada en la nube.
        </li>
        <li>
          <strong>Cerrar sesión en un dispositivo:</strong> usa «Cerrar sesión» (borra la copia local
          de ese dispositivo; los datos en la nube se mantienen).
        </li>
        <li>
          <strong>Eliminar cuenta y email:</strong> escribí a{' '}
          <strong>erick2599@gmail.com</strong> solicitando la eliminación. La eliminación de la
          cuenta de autenticación (email) se realiza de forma manual por el administrador.
        </li>
      </ul>
      <p>
        También podés pedir acceso, corrección o exportación de tus datos escribiendo al mismo
        correo.
      </p>

      <h2>6. Menores</h2>
      <p>
        La app no está dirigida a menores de 16 años y no se recopilan datos de forma consciente de
        ese grupo.
      </p>

      <h2>7. Cambios</h2>
      <p>
        Si esta política cambia, se actualizará esta página con una nueva fecha. Los cambios
        importantes se avisarán dentro de la app.
      </p>

      <h2>8. Contacto</h2>
      <p>
        Por cualquier duda sobre privacidad: <strong>erick2599@gmail.com</strong>.
      </p>

      <p className="note">
        Este texto es una base razonable para una app personal o de un proyecto pequeño. Antes de
        publicarla de forma comercial, revisá los requisitos legales de tu país.
      </p>

      <footer className="legal__footer">
        <div className="legal__footer-links">
          <Link href="/app">← Volver a la app</Link>
          <Link href="/">Inicio</Link>
        </div>
        <p className="footer__credit">
          Diseñado por{' '}
          <a className="footer__credit-link" href="mailto:erick2599@gmail.com">
            Erick Gaitan
          </a>
        </p>
      </footer>
    </main>
  )
}
