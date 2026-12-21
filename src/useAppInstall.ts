import { useEffect, useState } from 'react'

export type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export function isAppInstalled(): boolean {
  if (typeof window === 'undefined') return false
  const displayMode = window.matchMedia('(display-mode: standalone)').matches
  const navigatorFlag = (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  return displayMode || navigatorFlag
}

export function isIOSDevice(): boolean {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent
  const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  return /iphone|ipad|ipod/i.test(ua) || iPadOS
}

/**
 * Estado compartido de instalación PWA. Un solo listener para toda la app,
 * así el banner y el botón usan el mismo evento `beforeinstallprompt`.
 */
let deferredPrompt: BeforeInstallPromptEvent | null = null
let installed = false
let listening = false
const subscribers = new Set<() => void>()

function notify() {
  subscribers.forEach(fn => fn())
}

function ensureListening() {
  if (listening || typeof window === 'undefined') return
  listening = true
  installed = isAppInstalled()

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault()
    deferredPrompt = event as BeforeInstallPromptEvent
    notify()
  })

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null
    installed = true
    notify()
  })
}

export type InstallOutcome = 'accepted' | 'dismissed' | 'unavailable'

export function useAppInstall() {
  const [, forceRender] = useState(0)

  useEffect(() => {
    ensureListening()
    const subscriber = () => forceRender(value => value + 1)
    subscribers.add(subscriber)
    return () => {
      subscribers.delete(subscriber)
    }
  }, [])

  async function promptInstall(): Promise<InstallOutcome> {
    if (!deferredPrompt) return 'unavailable'
    const event = deferredPrompt
    deferredPrompt = null
    notify()
    try {
      await event.prompt()
      const choice = await event.userChoice
      if (choice.outcome === 'accepted') installed = true
      notify()
      return choice.outcome
    } catch {
      notify()
      return 'unavailable'
    }
  }

  return {
    canInstall: Boolean(deferredPrompt),
    installed,
    isIOS: isIOSDevice(),
    promptInstall,
  }
}
