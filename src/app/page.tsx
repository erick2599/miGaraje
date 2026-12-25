import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_NAME, SITE_URL } from '../lib/site'
import './landing.css'

const TITLE = 'Mi Garaje Personal — Mantenimiento de carro y moto'
const DESCRIPTION =
  'Plan y historial de mantenimiento para carro y moto, en kilómetros o millas: aceite, llantas, frenos y vencimientos. Gratis, sin conexión y sincroniza entre dispositivos.'
const OG_DESCRIPTION =
  'Llevá el plan y el historial de mantenimiento de tu carro o moto, en kilómetros o millas. Avisos por distancia y tiempo, sin hojas de cálculo.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: SITE_NAME,
    url: `${SITE_URL}/`,
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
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
        url: `${SITE_URL}/og-image.png`,
        alt: 'Garaje: mantenimiento de carro y moto, plan, historial y vencimientos',
      },
    ],
  },
}

type SampleService = {
  name: string
  icon: string
  category: string
  status: string
  statusClass: 'soon' | 'overdue' | 'ok'
  last: string
  next: string
  progress: number
  remaining: string
}

const SAMPLE_SERVICES: ReadonlyArray<SampleService> = [
  {
    name: 'Cambio de aceite y filtro',
    icon: '🛢️',
    category: 'Aceite',
    status: 'Próximo',
    statusClass: 'soon',
    last: '37.500 km · 10 nov 2026',
    next: '42.500 km · 10 may 2027',
    progress: 96,
    remaining: 'Faltan 200 km',
  },
  {
    name: 'Revisión de frenos',
    icon: '🛑',
    category: 'Frenos',
    status: 'Vencido',
    statusClass: 'overdue',
    last: '20.000 km · 15 feb 2026',
    next: '40.000 km · 15 feb 2027',
    progress: 100,
    remaining: 'Vencido hace 2.300 km',
  },
  {
    name: 'Rotación de llantas',
    icon: '🛞',
    category: 'Llantas',
    status: 'Al día',
    statusClass: 'ok',
    last: '34.000 km · 20 jun 2026',
    next: '44.000 km · 20 jun 2027',
    progress: 80,
    remaining: 'Faltan 1.700 km',
  },
]

const BENEFITS = [
  {
    icon: '🚗',
    title: 'Carro y moto',
    text: 'Elegí el tipo de vehículo y la app arma un plan inicial con los servicios más comunes. Después ajustás cada intervalo a tu manual.',
  },
  {
    icon: '🗂️',
    title: 'Varios vehículos',
    text: 'Llevá el carro, la moto o toda tu flota en un mismo garaje. Cambiá de vehículo con un toque sin mezclar historiales.',
  },
  {
    icon: '📶',
    title: 'Funciona sin conexión',
    text: 'Tus datos se guardan en el dispositivo con IndexedDB. Podés registrar un servicio en el taller aunque no tengas señal.',
  },
  {
    icon: '☁️',
    title: 'Sincronización opcional',
    text: 'Si querés, entrá con tu email y un código. El mismo garaje aparece en el celular y en la compu; sin cuenta, todo queda local.',
  },
  {
    icon: '⏰',
    title: 'Alertas de vencimiento',
    text: 'Estados claros de vencido, próximo y al día, calculados por distancia (km o millas) y por tiempo. Sabés qué toca de un vistazo.',
  },
  {
    icon: '🧾',
    title: 'Historial con recibos',
    text: 'Anotá costos de refacciones y mano de obra en USD, adjuntá fotos o PDF y descargá una copia JSON cuando quieras.',
  },
] as const

const STEPS = [
  {
    title: 'Cargá tu vehículo',
    text: 'Indicá si es carro o moto, elegí kilómetros o millas y escribí el odómetro actual. La app propone el plan de mantenimiento.',
  },
  {
    title: 'Mirá qué servicio toca',
    text: 'Cada servicio muestra su próximo vencimiento y una barra de avance: vencidos primero, después los próximos y al día.',
  },
  {
    title: 'Registrá el servicio',
    text: 'Al cambiar aceite o revisar frenos, actualizá el odómetro, sumá costos y guardá la foto del recibo en el historial.',
  },
] as const

export default function HomePage() {
  return (
    <div className="landing">
      <header className="landing__header">
        <Link href="/" className="landing__brand" aria-label="Mi Garaje Personal — Inicio">
          <span className="landing__logo" aria-hidden="true">
            🔧
          </span>
          Garaje
        </Link>
        <nav className="landing__nav" aria-label="Navegación principal">
          <a className="landing__nav-link" href="#beneficios">
            Beneficios
          </a>
          <a className="landing__nav-link" href="#como-funciona">
            Cómo funciona
          </a>
          <Link className="landing__nav-link" href="/privacidad">
            Privacidad
          </Link>
          <Link className="btn btn--primary landing__nav-cta" href="/app">
            Abrir mi garaje
          </Link>
        </nav>
      </header>

      <section className="landing__hero" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow">Mantenimiento de carro y moto</p>
          <h1 className="landing__title" id="hero-title">
            Tu carro y tu moto, <span className="landing__title-accent">al día</span>. Sin hojas de
            cálculo.
          </h1>
          <p className="landing__lead">
            Llevá el plan y el historial de mantenimiento en un solo lugar: aceite, llantas, frenos,
            revisiones y vencimientos. En kilómetros o millas, con avisos por distancia y tiempo.
          </p>
          <div className="landing__cta">
            <Link className="btn btn--primary" href="/app">
              Abrir mi garaje gratis
            </Link>
            <a className="btn btn--ghost" href="#vista-previa">
              Ver vista previa
            </a>
          </div>
          <ul className="landing__micro" aria-label="Ventajas principales">
            <li>Sin registro para empezar</li>
            <li>Funciona sin conexión</li>
            <li>Tus datos quedan en tu dispositivo</li>
          </ul>
        </div>

        <div className="landing__mock-wrap" id="vista-previa">
          <div
            className="landing-mock"
            role="group"
            aria-label="Vista previa de ejemplo de la app Garaje con datos ficticios"
          >
            <div className="landing-mock__bar">
              <span className="landing-mock__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="landing-mock__brand">Mi garaje</span>
              <span className="landing-mock__unit">
                <b>km</b> / millas
              </span>
            </div>
            <div className="landing-mock__body">
              <div className="landing-mock__vehicle">
                <div>
                  <p className="landing-mock__eyebrow">Vehículo activo</p>
                  <p className="landing-mock__name">Sedán familiar</p>
                </div>
                <span className="landing-mock__odo">42.300 km</span>
              </div>

              <p className="landing-mock__alert">
                <span aria-hidden="true">⚠️</span> 1 servicio vencido y 1 próximo
              </p>

              {SAMPLE_SERVICES.map(service => (
                <article
                  key={service.name}
                  className={`card item item--${service.statusClass} landing-mock__item`}
                >
                  <div className="item__top">
                    <span className="item__icon" aria-hidden="true">
                      {service.icon}
                    </span>
                    <div className="item__id">
                      <p className="item__name">{service.name}</p>
                      <p className="item__meta">{service.category}</p>
                    </div>
                    <span className={`pill pill--${service.statusClass}`}>{service.status}</span>
                  </div>
                  <dl className="item__facts">
                    <div>
                      <dt>Último</dt>
                      <dd>{service.last}</dd>
                    </div>
                    <div>
                      <dt>Próximo</dt>
                      <dd>{service.next}</dd>
                    </div>
                  </dl>
                  <div className="item__progress">
                    <div className="bar" aria-hidden="true">
                      <span
                        className={`bar__fill bar__fill--${service.statusClass}`}
                        style={{ width: `${service.progress}%` }}
                      />
                    </div>
                    <p className="item__remaining">{service.remaining}</p>
                  </div>
                </article>
              ))}

              <p className="landing-mock__foot">Vista de ejemplo con datos ficticios</p>
            </div>
          </div>
        </div>
      </section>

      <section id="beneficios" aria-labelledby="beneficios-title">
        <div className="landing__section-head">
          <p className="eyebrow">Todo lo que necesitás</p>
          <h2 className="landing__h2" id="beneficios-title">
            Mantenimiento al día, sin complicarte
          </h2>
          <p className="landing__sub">
            Pensada para quien quiere saber qué servicio toca y cuánto lleva gastado, sin armar una
            planilla desde cero.
          </p>
        </div>
        <div className="landing__grid">
          {BENEFITS.map(benefit => (
            <article key={benefit.title} className="card landing-feature">
              <span className="landing-feature__icon" aria-hidden="true">
                {benefit.icon}
              </span>
              <h3 className="landing-feature__title">{benefit.title}</h3>
              <p className="landing-feature__text">{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="como-funciona" aria-labelledby="como-funciona-title">
        <div className="landing__section-head">
          <p className="eyebrow">En tres pasos</p>
          <h2 className="landing__h2" id="como-funciona-title">
            Empezá en menos de un minuto
          </h2>
          <p className="landing__sub">
            No necesitás crear una cuenta para usar la app. Si después querés sincronizar entre
            dispositivos, la cuenta es opcional.
          </p>
        </div>
        <div className="landing-steps">
          {STEPS.map((step, index) => (
            <article key={step.title} className="card landing-step">
              <span className="landing-step__num" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="landing-step__title">{step.title}</h3>
              <p className="landing-step__text">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing__privacy" aria-labelledby="privacidad-title">
        <div>
          <h2 className="landing__privacy-title" id="privacidad-title">
            Tus datos, tus decisiones
          </h2>
          <p className="landing__privacy-text">
            Sin publicidad ni rastreo. Podés exportar una copia JSON, borrar el garaje desde la app
            o pedir la eliminación de tu cuenta cuando quieras.
          </p>
        </div>
        <Link className="link" href="/privacidad">
          Leer la política de privacidad
        </Link>
      </section>

      <section className="landing__final" aria-labelledby="final-title">
        <p className="eyebrow">Gratis y sin vueltas</p>
        <h2 className="landing__h2" id="final-title">
          ¿Cuándo fue el último cambio de aceite?
        </h2>
        <p className="landing__final-text">
          Si no te acordás, es momento de tener tu garaje ordenado. Cargá el odómetro y empezá a
          registrar los servicios de tu carro o moto.
        </p>
        <Link className="btn btn--primary" href="/app">
          Abrir mi garaje gratis
        </Link>
      </section>

      <footer className="landing__footer">
        <div>
          <p>
            Garaje · {SITE_NAME} · Los datos se guardan en tu dispositivo y se sincronizan si tenés
            cuenta.
          </p>
          <p className="footer__credit">
            Diseñado por{' '}
            <a className="footer__credit-link" href="mailto:erick2599@gmail.com">
              Erick Gaitan
            </a>
          </p>
        </div>
        <div className="landing__footer-links">
          <Link href="/app">Abrir app</Link>
          <Link href="/privacidad">Privacidad</Link>
        </div>
      </footer>
    </div>
  )
}
