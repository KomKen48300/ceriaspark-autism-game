import { Capacitor } from '@capacitor/core'
import { TextToSpeech } from '@capacitor-community/text-to-speech'
import type { Language, SpeechRate } from '../types'

class AudioEngine {
  private ctx: AudioContext | null = null
  private musicTimer: number | null = null
  private musicPlaying = false
  private stepIndex = 0

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  public unlock() {
    this.ensureContext()
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delay = 0
  ) {
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + duration + 0.02)
  }

  public playTap(enabled: boolean) {
    if (!enabled) return
    this.playTone(420, 0.08, 'sine', 0.07)
  }

  public playMatchChime(enabled: boolean) {
    if (!enabled) return
    this.playTone(523.25, 0.24, 'triangle', 0.11, 0)
    this.playTone(659.25, 0.26, 'triangle', 0.11, 0.09)
    this.playTone(783.99, 0.38, 'sine', 0.12, 0.18)
  }

  public playGentleNudge(enabled: boolean) {
    if (!enabled) return
    this.playTone(260, 0.16, 'sine', 0.06, 0)
    this.playTone(230, 0.18, 'sine', 0.05, 0.09)
  }

  public playBalloonPop(enabled: boolean) {
    if (!enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(320, now)
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.08)
    gain.gain.setValueAtTime(0.11, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.11)
  }

  public playCelebration(enabled: boolean) {
    if (!enabled) return
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
    notes.forEach((n, i) => {
      this.playTone(n, 0.35, 'triangle', 0.1, i * 0.09)
    })
  }

  public startCalmMusic(enabled: boolean) {
    if (!enabled) {
      this.stopCalmMusic()
      return
    }
    if (this.musicPlaying) return
    this.musicPlaying = true

    const melody = [
      261.63, 329.63, 392.0, 329.63,
      293.66, 392.0, 440.0, 392.0,
      329.63, 392.0, 523.25, 440.0,
      392.0, 329.63, 293.66, 0,
    ]

    const tick = () => {
      if (!this.musicPlaying) return
      if (document.visibilityState === 'visible') {
        const note = melody[this.stepIndex % melody.length]
        if (note > 0) {
          this.playTone(note, 0.65, 'sine', 0.028)
        }
        this.stepIndex++
      }
      this.musicTimer = window.setTimeout(tick, 750)
    }

    tick()
  }

  public stopCalmMusic() {
    this.musicPlaying = false
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer)
      this.musicTimer = null
    }
  }

  public speak(text: string, lang: Language, rate: SpeechRate, enabled: boolean) {
    if (!enabled || typeof window === 'undefined') return

    // Use Android native Text-To-Speech engine inside the APK for reliable offline BM/EN voice
    if (Capacitor.isNativePlatform()) {
      TextToSpeech.stop()
        .catch(() => {})
        .finally(() => {
          TextToSpeech.speak({
            text,
            lang: lang === 'ms' ? 'ms-MY' : 'en-US',
            rate: rate === 'slow' ? 0.85 : 1.0,
            pitch: 1.04,
            volume: 1.0,
            category: 'ambient',
          }).catch(() => {})
        })
      return
    }

    if (!('speechSynthesis' in window)) return
    try {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      const voices = window.speechSynthesis.getVoices()

      if (lang === 'ms') {
        utterance.lang = 'ms-MY'
        const preferred =
          voices.find((v) => v.lang.toLowerCase().startsWith('ms')) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('id'))
        if (preferred) utterance.voice = preferred
      } else {
        utterance.lang = 'en-US'
        const preferred =
          voices.find(
            (v) => v.lang.toLowerCase() === 'en-us' && /natural|google|samantha/i.test(v.name)
          ) || voices.find((v) => v.lang.toLowerCase().startsWith('en'))
        if (preferred) utterance.voice = preferred
      }

      utterance.rate = rate === 'slow' ? 0.84 : 0.98
      utterance.pitch = 1.04
      utterance.volume = 0.95
      window.speechSynthesis.speak(utterance)
    } catch {
      // Ignore synthesis errors gracefully
    }
  }

  public stopSpeech() {
    if (Capacitor.isNativePlatform()) {
      TextToSpeech.stop().catch(() => {})
      return
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }
}

export const audioEngine = new AudioEngine()
