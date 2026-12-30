import React, { useEffect, useState } from 'react'
import { Home, RotateCcw, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { UI_TEXT } from '../i18n/translations'

interface CelebrationModalProps {
  onPlayAgain: () => void
  onGoHome: () => void
  earnedStars?: number
}

interface BalloonItem {
  id: number
  left: number
  color: string
  delay: number
  popped: boolean
}

const BALLOON_COLORS = ['#f07d73', '#f7b83c', '#58c4b7', '#5aa6eb', '#b87ae0', '#73cb75']

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  onPlayAgain,
  onGoHome,
  earnedStars = 3,
}) => {
  const { t, speak, playCelebration, playPop, settings } = useApp()
  const [balloons, setBalloons] = useState<BalloonItem[]>(() =>
    Array.from({ length: 10 }, (_, i) => ({
      id: i,
      left: 6 + i * 9,
      color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      delay: (i % 5) * 0.7,
      popped: false,
    }))
  )

  useEffect(() => {
    playCelebration()
    const timer = window.setTimeout(() => {
      speak(UI_TEXT.celebrationTitle)
    }, 280)
    return () => window.clearTimeout(timer)
  }, [playCelebration, speak])

  const popBalloon = (id: number) => {
    playPop()
    setBalloons((prev) => prev.map((b) => (b.id === id ? { ...b, popped: true } : b)))
  }

  return (
    <div className="celebration-overlay" role="dialog" aria-modal="true">
      {!settings.calmMode &&
        balloons.map(
          (b) =>
            !b.popped && (
              <button
                key={b.id}
                type="button"
                className="floating-balloon"
                style={{ left: `${b.left}%`, animationDelay: `${b.delay}s` }}
                onClick={() => popBalloon(b.id)}
                aria-label="Balloon"
              >
                <svg width="78" height="98" viewBox="0 0 78 98">
                  <ellipse cx="39" cy="36" rx="30" ry="34" fill={b.color} stroke="#ffffff" strokeWidth="3.5" />
                  <circle cx="28" cy="24" r="6" fill="rgba(255,255,255,0.45)" />
                  <circle cx="50" cy="40" r="5" fill="rgba(255,255,255,0.35)" />
                  <circle cx="34" cy="48" r="4" fill="rgba(255,255,255,0.35)" />
                  <polygon points="34,69 44,69 39,76" fill={b.color} />
                  <path d="M39 76 Q34 86 41 96" fill="none" stroke="#ffffff" strokeWidth="2.5" />
                </svg>
              </button>
            )
        )}

      <div className="celebration-card">
        <div className="celebration-stars">
          {Array.from({ length: earnedStars }).map((_, idx) => (
            <Star key={idx} size={46} fill="#f7b83c" color="#d8961b" strokeWidth={2.5} />
          ))}
        </div>
        <h2 className="celebration-title">{t(UI_TEXT.celebrationTitle)}</h2>
        <p className="celebration-sub">{t(UI_TEXT.celebrationSubtitle)}</p>

        <div className="celebration-actions">
          <button type="button" className="pill-btn amber" onClick={onPlayAgain}>
            <RotateCcw size={20} />
            {t(UI_TEXT.playAgain)}
          </button>
          <button type="button" className="pill-btn blue" onClick={onGoHome}>
            <Home size={20} />
            {t(UI_TEXT.backHome)}
          </button>
        </div>
      </div>
    </div>
  )
}
