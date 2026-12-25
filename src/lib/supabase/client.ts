import { createBrowserClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.VITE_SUPABASE_URL
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

let browserClient: SupabaseClient | null = null

/**
 * Migra una sesión existente de la versión Vite (supabase-js guardaba la sesión
 * en localStorage) al almacenamiento en cookies de @supabase/ssr. Así quien ya
 * tenía la sesión iniciada no tiene que volver a pedir código al actualizar.
 */
function migrateLegacyLocalStorageSession(instance: SupabaseClient, url: string): void {
  if (typeof window === 'undefined') return
  try {
    const projectRef = new URL(url).hostname.split('.')[0]
    const legacyKey = `sb-${projectRef}-auth-token`
    const raw = window.localStorage.getItem(legacyKey)
    if (!raw) return

    const parsed = JSON.parse(raw) as { access_token?: string; refresh_token?: string }
    if (!parsed?.access_token || !parsed?.refresh_token) return

    void instance.auth
      .setSession({ access_token: parsed.access_token, refresh_token: parsed.refresh_token })
      .then(({ error }) => {
        if (!error) window.localStorage.removeItem(legacyKey)
      })
  } catch {
    // Formato inesperado o almacenamiento bloqueado: se ignora y la app sigue local.
  }
}

/**
 * Cliente Supabase de navegador (cookies vía @supabase/ssr). Solo debe usarse
 * en componentes cliente: devuelve null sin credenciales o fuera del navegador.
 */
export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) return null
  if (!browserClient) {
    browserClient = createBrowserClient(supabaseUrl, supabaseAnonKey)
    migrateLegacyLocalStorageSession(browserClient, supabaseUrl)
  }
  return browserClient
}

/**
 * Instancia para los componentes cliente de la app (useAuth/useGarage).
 * La app se carga con ssr:false, así que en el navegador siempre está disponible
 * cuando hay credenciales; sin ellas queda en modo local.
 */
export const supabase = typeof window !== 'undefined' ? getSupabaseBrowserClient() : null
