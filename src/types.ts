export type Language = 'ms' | 'en'

export type ScreenId =
  | 'home'
  | 'halves'
  | 'shadow'
  | 'wh'
  | 'daily'
  | 'social'
  | 'sorting'
  | 'emotions'
  | 'patterns'

export type Difficulty = 'easy' | 'standard'

export type SpeechRate = 'slow' | 'normal'

export interface BilingualText {
  ms: string
  en: string
}

export interface AppSettings {
  language: Language
  voiceEnabled: boolean
  speechRate: SpeechRate
  musicEnabled: boolean
  sfxEnabled: boolean
  calmMode: boolean
  hintsEnabled: boolean
  difficulty: Difficulty
}

export interface DailyProgress {
  date: string
  completedMissions: ScreenId[]
  starsToday: number
  totalStars: number
}

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'ms',
  voiceEnabled: true,
  speechRate: 'slow',
  musicEnabled: true,
  sfxEnabled: true,
  calmMode: false,
  hintsEnabled: true,
  difficulty: 'standard',
}
