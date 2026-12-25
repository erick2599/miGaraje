import type { Metadata, Viewport } from 'next'
import { PwaRegisterClient } from '../components/PwaRegisterClient'
import { SITE_URL } from '../lib/site'
import '../styles.css'

const TITLE = 'Mi Garaje Personal — Mantenimiento de carro y moto'
const DESCRIPTION =
  'Plan y historial de mantenimiento para carro y moto, en kilómetros o millas: aceite, llantas, frenos y vencimientos. Gratis, sin conexión y sincroniza entre dispositivos.'
const OG_DESCRIPTION =
  'Llevá el plan y el historial de mantenimiento de tu carro o moto, en kilómetros o millas. Avisos por distancia y tiempo, sin hojas de cálculo.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: 'Garaje',
  alternates: { canonical: '/' },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-touch-icon.png' }],
  },
  appleWebApp: {
    capable: true,
    title: 'Garaje',
    statusBarStyle: 'default',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'Mi Garaje Personal',
    url: '/',
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Garaje: mantenimiento de carro y moto, plan, historial y vencimientos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        alt: 'Garaje: mantenimiento de carro y moto, plan, historial y vencimientos',
      },
    ],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#2563eb',
  colorScheme: 'light dark',
}

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Mi Garaje Personal',
      alternateName: 'Garaje',
      description: 'Plan y historial de mantenimiento para carro y moto.',
      inLanguage: 'es',
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#app`,
      name: 'Mi Garaje Personal',
      alternateName: 'Garaje',
      url: `${SITE_URL}/`,
      description:
        'App para llevar el plan y el historial de mantenimiento de tu carro o moto: aceite, llantas, frenos, revisiones, odómetro y vencimientos. Funciona en kilómetros o millas, sin conexión y con sincronización entre dispositivos.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'iOS, Android, Windows, macOS, Linux',
      browserRequirements: 'Requiere un navegador moderno con JavaScript.',
      inLanguage: 'es',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Plan de mantenimiento para carro y moto',
        'Intervalos por kilómetros o millas y por meses',
        'Avisos de servicios vencidos y próximos',
        'Historial de servicios con costos de refacciones y mano de obra',
        'Varios vehículos en un mismo garaje',
        'Funciona sin conexión',
        'Sincronización entre dispositivos con cuenta',
      ],
      screenshot: `${SITE_URL}/og-image.png`,
      publisher: { '@id': `${SITE_URL}/#website` },
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <head>
        <meta name="format-detection" content="telephone=no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body>
        {children}
        <PwaRegisterClient />
        <noscript>
          <main
            style={{
              maxWidth: '640px',
              margin: '10vh auto',
              padding: '1.5rem',
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            <h1>Garaje — Mantenimiento de carro y moto</h1>
            <p>
              Plan y historial de mantenimiento para tu carro o moto: aceite, llantas, frenos,
              revisiones, odómetro y vencimientos. Elegí kilómetros o millas, llevá varios vehículos
              y consultá qué servicio toca.
            </p>
            <p>Activá JavaScript para usar la app.</p>
            <p>
              <a href="/privacidad">Política de privacidad</a>
            </p>
          </main>
        </noscript>
      </body>
    </html>
  )
}
