import React from 'react'
import { Check, Download, Play, Settings, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { UI_TEXT } from '../i18n/translations'
import type { ScreenId } from '../types'
import { StickerArt } from './StickerArt'
import { EmotionFace } from './EmotionFace'

interface HomeHubProps {
  onOpenSettings: () => void
}

const DAILY_MISSION_ORDER: { id: ScreenId; labelKey: keyof typeof UI_TEXT; stepClass: string }[] = [
  { id: 'halves', labelKey: 'modHalvesTitle', stepClass: 'step-1' },
  { id: 'sorting', labelKey: 'modSortingTitle', stepClass: 'step-2' },
  { id: 'wh', labelKey: 'modWhTitle', stepClass: 'step-3' },
  { id: 'emotions', labelKey: 'modEmotionsTitle', stepClass: 'step-4' },
  { id: 'daily', labelKey: 'modDailyTitle', stepClass: 'step-5' },
]

export const HomeHub: React.FC<HomeHubProps> = ({ onOpenSettings }) => {
  const {
    progress,
    navigate,
    t,
    playTap,
    canInstall,
    triggerInstall,
    settings,
    appVersion,
  } = useApp()

  const nextMission =
    DAILY_MISSION_ORDER.find((m) => !progress.completedMissions.includes(m.id)) ||
    DAILY_MISSION_ORDER[0]
  const completedDailyCount = DAILY_MISSION_ORDER.filter((m) =>
    progress.completedMissions.includes(m.id)
  ).length
  const allDone = completedDailyCount >= DAILY_MISSION_ORDER.length

  const go = (target: ScreenId) => {
    playTap()
    navigate(target)
  }

  return (
    <div className="home-screen">
      {/* Calm meadow & trees backdrop inspired by Video 2 */}
      <svg
        className="home-scenery"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="140" cy="110" r="46" fill="rgba(255,255,255,0.7)" />
        <circle cx="185" cy="120" r="34" fill="rgba(255,255,255,0.7)" />
        <circle cx="1020" cy="95" r="52" fill="rgba(255,255,255,0.68)" />
        <circle cx="1075" cy="110" r="36" fill="rgba(255,255,255,0.68)" />
        <path
          d="M0 360 Q320 290 640 345 T1200 325 L1200 700 L0 700 Z"
          fill="rgba(126, 206, 114, 0.45)"
        />
        <rect x="44" y="255" width="22" height="90" rx="8" fill="#8f6343" opacity="0.6" />
        <circle cx="55" cy="235" r="56" fill="#59b864" opacity="0.5" />
        <rect x="1128" y="245" width="24" height="96" rx="8" fill="#8f6343" opacity="0.6" />
        <circle cx="1140" cy="222" r="62" fill="#59b864" opacity="0.5" />
      </svg>

      <header className="game-topbar">
        <div className="topbar-left">
          <div className="brand-pill">
            <div
              className="brand-icon"
              style={{
                background: 'linear-gradient(180deg, #bde8f8 0%, #c8f1d4 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-hidden="true"
            >
              <StickerArt id="star" size={34} />
            </div>
            <div>
              <h1 className="brand-title">{t(UI_TEXT.appName)}</h1>
              <div className="brand-sub">
                {t(UI_TEXT.appSubtitle)} · v{appVersion}
              </div>
            </div>
          </div>
        </div>

        <div className="topbar-right">
          <div className="pill-badge" aria-label={t(UI_TEXT.starsLabel)}>
            <Star size={20} fill="#f7b83c" color="#d8961b" />
            <span>{progress.starsToday}</span>
          </div>

          {canInstall && (
            <button type="button" className="pill-btn amber" onClick={triggerInstall}>
              <Download size={18} />
              {t(UI_TEXT.installApp)}
            </button>
          )}

          <button
            type="button"
            className="pill-badge"
            onClick={() => {
              playTap()
              onOpenSettings()
            }}
            aria-label={t(UI_TEXT.languageLabel)}
          >
            <span>{settings.language === 'ms' ? '🇲🇾 BM' : '🇬🇧 EN'}</span>
          </button>

          <button
            type="button"
            className="circle-btn soft"
            onClick={() => {
              playTap()
              onOpenSettings()
            }}
            aria-label={t(UI_TEXT.parentZone)}
          >
            <Settings size={26} />
          </button>
        </div>
      </header>

      <main className="home-content">
        {/* Today's Games 1-5 Structured Progression Card */}
        <section className="today-card" aria-label={t(UI_TEXT.todaysGames)}>
          <div className="today-header">
            <div>
              <h2 className="today-title">{t(UI_TEXT.todaysGames)}</h2>
              <p className="today-subtitle">
                {allDone ? t(UI_TEXT.allMissionsDone) : t(UI_TEXT.todaysHint)}
              </p>
            </div>
            <button type="button" className="pill-btn blue" onClick={() => go(nextMission.id)}>
              <Play size={20} fill="#ffffff" />
              {t(UI_TEXT.startNextMission)}
            </button>
          </div>

          <div className="today-track five-steps">
            {DAILY_MISSION_ORDER.map((mission, idx) => {
              const isDone = progress.completedMissions.includes(mission.id)
              return (
                <button
                  key={mission.id}
                  type="button"
                  className={`mission-step-btn ${mission.stepClass} ${isDone ? 'completed' : ''}`}
                  onClick={() => go(mission.id)}
                >
                  <span className="mission-number">
                    {isDone ? <Check size={20} strokeWidth={3.5} /> : idx + 1}
                  </span>
                  <span className="mission-label">
                    {t(UI_TEXT[mission.labelKey] as { ms: string; en: string })}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Balanced 4x2 Grid of All 8 Interactive Activities */}
        <section className="pillars-grid seven-games" aria-label={t(UI_TEXT.exploreGames)}>
          <button type="button" className="pillar-card halves" onClick={() => go('halves')}>
            <div className="pillar-icon-wrap">
              <StickerArt id="rocket" size={56} />
            </div>
            <h3 className="pillar-title">{t(UI_TEXT.modHalvesTitle)}</h3>
            <p className="pillar-desc">{t(UI_TEXT.modHalvesDesc)}</p>
          </button>

          <button type="button" className="pillar-card shadow" onClick={() => go('shadow')}>
            <div className="pillar-icon-wrap">
              <StickerArt id="taxi" size={56} />
            </div>
            <h3 className="pillar-title">{t(UI_TEXT.modShadowTitle)}</h3>
            <p className="pillar-desc">{t(UI_TEXT.modShadowDesc)}</p>
          </button>

          <button type="button" className="pillar-card wh" onClick={() => go('wh')}>
            <div className="pillar-icon-wrap">
              <StickerArt id="panda" size={56} mood="happy" />
            </div>
            <h3 className="pillar-title">{t(UI_TEXT.modWhTitle)}</h3>
            <p className="pillar-desc">{t(UI_TEXT.modWhDesc)}</p>
          </button>

          <button type="button" className="pillar-card sorting" onClick={() => go('sorting')}>
            <div className="pillar-icon-wrap">
              <StickerArt id="apple" size={56} />
            </div>
            <h3 className="pillar-title">{t(UI_TEXT.modSortingTitle)}</h3>
            <p className="pillar-desc">{t(UI_TEXT.modSortingDesc)}</p>
          </button>

          <button type="button" className="pillar-card emotions" onClick={() => go('emotions')}>
            <div className="pillar-icon-wrap">
              <EmotionFace emotion="happy" size={56} />
            </div>
            <h3 className="pillar-title">{t(UI_TEXT.modEmotionsTitle)}</h3>
            <p className="pillar-desc">{t(UI_TEXT.modEmotionsDesc)}</p>
          </button>

          <button type="button" className="pillar-card patterns" onClick={() => go('patterns')}>
            <div className="pillar-icon-wrap">
              <StickerArt id="star" size={56} />
            </div>
            <h3 className="pillar-title">{t(UI_TEXT.modPatternsTitle)}</h3>
            <p className="pillar-desc">{t(UI_TEXT.modPatternsDesc)}</p>
          </button>

          <button type="button" className="pillar-card daily" onClick={() => go('daily')}>
            <div className="pillar-icon-wrap">
              <StickerArt id="shoes" size={56} />
            </div>
            <h3 className="pillar-title">{t(UI_TEXT.modDailyTitle)}</h3>
            <p className="pillar-desc">{t(UI_TEXT.modDailyDesc)}</p>
          </button>

          <button type="button" className="pillar-card shadow" onClick={() => go('social')}>
            <div className="pillar-icon-wrap">
              <StickerArt id="book" size={56} />
            </div>
            <h3 className="pillar-title">{t(UI_TEXT.modSocialTitle)}</h3>
            <p className="pillar-desc">{t(UI_TEXT.modSocialDesc)}</p>
          </button>
        </section>
      </main>
    </div>
  )
}
