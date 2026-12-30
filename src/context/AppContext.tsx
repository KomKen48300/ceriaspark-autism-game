import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import {
  DEFAULT_SETTINGS,
  type AppSettings,
  type BilingualText,
  type DailyProgress,
  type ScreenId,
} from '../types'
import { audioEngine } from '../utils/audio'
import { pickText } from '../i18n/translations'

const SETTINGS_KEY = 'ceriaspark_settings_v1'
const PROGRESS_KEY = 'ceriaspark_progress_v1'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

function getTodayKey(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function loadProgress(): DailyProgress {
  const today = getTodayKey()
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) {
      return { date: today, completedMissions: [], starsToday: 0, totalStars: 0 }
    }
    const parsed: DailyProgress = JSON.parse(raw)
    if (parsed.date !== today) {
      return {
        date: today,
        completedMissions: [],
        starsToday: 0,
        totalStars: parsed.totalStars || 0,
      }
    }
    return parsed
  } catch {
    return { date: today, completedMissions: [], starsToday: 0, totalStars: 0 }
  }
}

interface AppContextValue {
  settings: AppSettings
  updateSettings: (patch: Partial<AppSettings>) => void
  progress: DailyProgress
  completeMission: (mission: ScreenId, bonusStars?: number) => void
  resetTodayProgress: () => void
  screen: ScreenId
  navigate: (next: ScreenId) => void
  t: (text: BilingualText) => string
  speak: (text: BilingualText | string) => void
  playTap: () => void
  playMatch: () => void
  playNudge: () => void
  playPop: () => void
  playCelebration: () => void
  // PWA Install & Auto-Update
  canInstall: boolean
  isInstalled: boolean
  triggerInstall: () => Promise<void>
  needRefresh: boolean
  offlineReady: boolean
  applyUpdate: () => void
  checkForUpdates: () => Promise<'checking' | 'up-to-date' | 'update-found'>
  appVersion: string
}

const AppContext = createContext<AppContextValue | null>(null)

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(loadSettings)
  const [progress, setProgress] = useState<DailyProgress>(loadProgress)
  const [screen, setScreen] = useState<ScreenId>('home')
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    )
  })
  const [swRegistration, setSwRegistration] = useState<ServiceWorkerRegistration | null>(null)

  const {
    needRefresh: [needRefresh],
    offlineReady: [offlineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (registration) {
        setSwRegistration(registration)
        // Check for updates automatically every 30 minutes when app is open
        window.setInterval(() => {
          registration.update().catch(() => {})
        }, 30 * 60 * 1000)
      }
    },
  })

  // Apply calm mode attribute & html lang
  useEffect(() => {
    document.documentElement.lang = settings.language
    document.documentElement.dataset.calm = settings.calmMode ? 'true' : 'false'
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  }, [settings])

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
  }, [progress])

  // Unlock Web Audio on first touch/click & handle calm music
  useEffect(() => {
    const handleFirstInteraction = () => {
      audioEngine.unlock()
      if (settings.musicEnabled) {
        audioEngine.startCalmMusic(true)
      }
      window.removeEventListener('pointerdown', handleFirstInteraction)
    }
    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true })
    return () => window.removeEventListener('pointerdown', handleFirstInteraction)
  }, [settings.musicEnabled])

  useEffect(() => {
    if (settings.musicEnabled) {
      audioEngine.startCalmMusic(true)
    } else {
      audioEngine.stopCalmMusic()
    }
  }, [settings.musicEnabled])

  // Capture Android PWA install prompt
  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
    }
    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  // Preload speech synthesis voices on Chrome/Android
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices()
    }
  }, [])

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }))
  }, [])

  const completeMission = useCallback((mission: ScreenId, bonusStars = 3) => {
    setProgress((prev) => {
      const today = getTodayKey()
      const baseMissions = prev.date === today ? prev.completedMissions : []
      const baseStarsToday = prev.date === today ? prev.starsToday : 0
      const updatedMissions = baseMissions.includes(mission)
        ? baseMissions
        : [...baseMissions, mission]
      return {
        date: today,
        completedMissions: updatedMissions,
        starsToday: baseStarsToday + bonusStars,
        totalStars: prev.totalStars + bonusStars,
      }
    })
  }, [])

  const resetTodayProgress = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      date: getTodayKey(),
      completedMissions: [],
      starsToday: 0,
    }))
  }, [])

  const navigate = useCallback((next: ScreenId) => {
    audioEngine.stopSpeech()
    setScreen(next)
  }, [])

  const t = useCallback(
    (text: BilingualText) => pickText(text, settings.language),
    [settings.language]
  )

  const speak = useCallback(
    (text: BilingualText | string) => {
      const phrase = typeof text === 'string' ? text : pickText(text, settings.language)
      audioEngine.speak(phrase, settings.language, settings.speechRate, settings.voiceEnabled)
    },
    [settings.language, settings.speechRate, settings.voiceEnabled]
  )

  const playTap = useCallback(() => audioEngine.playTap(settings.sfxEnabled), [settings.sfxEnabled])
  const playMatch = useCallback(
    () => audioEngine.playMatchChime(settings.sfxEnabled),
    [settings.sfxEnabled]
  )
  const playNudge = useCallback(
    () => audioEngine.playGentleNudge(settings.sfxEnabled),
    [settings.sfxEnabled]
  )
  const playPop = useCallback(
    () => audioEngine.playBalloonPop(settings.sfxEnabled),
    [settings.sfxEnabled]
  )
  const playCelebration = useCallback(
    () => audioEngine.playCelebration(settings.sfxEnabled),
    [settings.sfxEnabled]
  )

  const triggerInstall = useCallback(async () => {
    if (!deferredPrompt) return
    await deferredPrompt.prompt()
    const choice = await deferredPrompt.userChoice
    if (choice.outcome === 'accepted') {
      setIsInstalled(true)
    }
    setDeferredPrompt(null)
  }, [deferredPrompt])

  const applyUpdate = useCallback(() => {
    updateServiceWorker(true)
  }, [updateServiceWorker])

  const checkForUpdates = useCallback(async (): Promise<
    'checking' | 'up-to-date' | 'update-found'
  > => {
    if (!swRegistration) return 'up-to-date'
    try {
      await swRegistration.update()
      if (swRegistration.waiting || swRegistration.installing) {
        return 'update-found'
      }
      return 'up-to-date'
    } catch {
      return 'up-to-date'
    }
  }, [swRegistration])

  return (
    <AppContext.Provider
      value={{
        settings,
        updateSettings,
        progress,
        completeMission,
        resetTodayProgress,
        screen,
        navigate,
        t,
        speak,
        playTap,
        playMatch,
        playNudge,
        playPop,
        playCelebration,
        canInstall: Boolean(deferredPrompt) && !isInstalled,
        isInstalled,
        triggerInstall,
        needRefresh,
        offlineReady,
        applyUpdate,
        checkForUpdates,
        appVersion: typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.0.0',
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
