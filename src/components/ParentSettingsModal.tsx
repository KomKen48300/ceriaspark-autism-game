import React, { useEffect, useRef, useState } from 'react'
import { Download, Lock, RefreshCw, RotateCcw, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { UI_TEXT } from '../i18n/translations'

interface ParentSettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

export const ParentSettingsModal: React.FC<ParentSettingsModalProps> = ({ isOpen, onClose }) => {
  const {
    settings,
    updateSettings,
    progress,
    resetTodayProgress,
    t,
    playTap,
    canInstall,
    isInstalled,
    triggerInstall,
    needRefresh,
    applyUpdate,
    checkForUpdates,
    appVersion,
  } = useApp()

  const [unlocked, setUnlocked] = useState(false)
  const [holdProgress, setHoldProgress] = useState(0)
  const [updateMsg, setUpdateMsg] = useState<string | null>(null)
  const holdTimerRef = useRef<number | null>(null)

  useEffect(() => {
    if (!isOpen) {
      setUnlocked(false)
      setHoldProgress(0)
      setUpdateMsg(null)
    }
  }, [isOpen])

  const stopHold = () => {
    if (holdTimerRef.current !== null) {
      window.clearInterval(holdTimerRef.current)
      holdTimerRef.current = null
    }
    setHoldProgress(0)
  }

  const startHold = () => {
    stopHold()
    const started = Date.now()
    const duration = 2000
    holdTimerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - started
      const pct = Math.min(100, (elapsed / duration) * 100)
      setHoldProgress(pct)
      if (pct >= 100) {
        stopHold()
        playTap()
        setUnlocked(true)
      }
    }, 40)
  }

  useEffect(() => stopHold, [])

  if (!isOpen) return null

  const handleCheckUpdate = async () => {
    setUpdateMsg(t(UI_TEXT.checkingUpdates))
    const result = await checkForUpdates()
    if (result === 'update-found' || needRefresh) {
      setUpdateMsg(t(UI_TEXT.updateAvailableTitle))
    } else {
      setUpdateMsg(t(UI_TEXT.upToDate))
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {unlocked ? t(UI_TEXT.parentZone) : t(UI_TEXT.parentGateTitle)}
          </h2>
          <button
            type="button"
            className="circle-btn soft"
            style={{ width: 42, height: 42 }}
            onClick={onClose}
            aria-label={t(UI_TEXT.close)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {!unlocked ? (
            <div style={{ textAlign: 'center', padding: '14px 4px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: '50%',
                    background: '#e5f6f4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--teal-dark)',
                  }}
                >
                  <Lock size={32} />
                </div>
              </div>
              <p className="activity-text">{t(UI_TEXT.parentGateDesc)}</p>
              <button
                type="button"
                className="hold-gate-btn"
                onPointerDown={startHold}
                onPointerUp={stopHold}
                onPointerLeave={stopHold}
                onPointerCancel={stopHold}
              >
                <div
                  className="hold-gate-fill"
                  style={{ transform: `scaleX(${holdProgress / 100})` }}
                />
                <span
                  className="hold-gate-label"
                  style={{ color: holdProgress > 45 ? '#ffffff' : 'var(--ink-primary)' }}
                >
                  {holdProgress > 0 ? t(UI_TEXT.unlocking) : t(UI_TEXT.holdToUnlock)}
                </span>
              </button>
            </div>
          ) : (
            <>
              {/* Language Switch */}
              <div className="settings-group">
                <h3 className="settings-group-title">{t(UI_TEXT.languageLabel)}</h3>
                <div className="segmented-control">
                  <button
                    type="button"
                    className={`segment-btn ${settings.language === 'ms' ? 'active' : ''}`}
                    onClick={() => {
                      playTap()
                      updateSettings({ language: 'ms' })
                    }}
                  >
                    🇲🇾 Bahasa Melayu
                  </button>
                  <button
                    type="button"
                    className={`segment-btn ${settings.language === 'en' ? 'active' : ''}`}
                    onClick={() => {
                      playTap()
                      updateSettings({ language: 'en' })
                    }}
                  >
                    🇬🇧 English
                  </button>
                </div>
              </div>

              {/* Sensory Controls */}
              <div className="settings-group">
                <h3 className="settings-group-title">{t(UI_TEXT.sensorySection)}</h3>

                <div className="setting-row">
                  <span className="setting-label">{t(UI_TEXT.voiceToggle)}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.voiceEnabled}
                    className={`toggle-switch ${settings.voiceEnabled ? 'on' : ''}`}
                    onClick={() => updateSettings({ voiceEnabled: !settings.voiceEnabled })}
                  >
                    <span className="toggle-knob" />
                  </button>
                </div>

                {settings.voiceEnabled && (
                  <div className="segmented-control">
                    <button
                      type="button"
                      className={`segment-btn ${settings.speechRate === 'slow' ? 'active' : ''}`}
                      onClick={() => updateSettings({ speechRate: 'slow' })}
                    >
                      {t(UI_TEXT.speedSlow)}
                    </button>
                    <button
                      type="button"
                      className={`segment-btn ${settings.speechRate === 'normal' ? 'active' : ''}`}
                      onClick={() => updateSettings({ speechRate: 'normal' })}
                    >
                      {t(UI_TEXT.speedNormal)}
                    </button>
                  </div>
                )}

                <div className="setting-row">
                  <span className="setting-label">{t(UI_TEXT.musicToggle)}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.musicEnabled}
                    className={`toggle-switch ${settings.musicEnabled ? 'on' : ''}`}
                    onClick={() => updateSettings({ musicEnabled: !settings.musicEnabled })}
                  >
                    <span className="toggle-knob" />
                  </button>
                </div>

                <div className="setting-row">
                  <span className="setting-label">{t(UI_TEXT.sfxToggle)}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.sfxEnabled}
                    className={`toggle-switch ${settings.sfxEnabled ? 'on' : ''}`}
                    onClick={() => updateSettings({ sfxEnabled: !settings.sfxEnabled })}
                  >
                    <span className="toggle-knob" />
                  </button>
                </div>

                <div className="setting-row">
                  <span className="setting-label">{t(UI_TEXT.calmModeToggle)}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.calmMode}
                    className={`toggle-switch ${settings.calmMode ? 'on' : ''}`}
                    onClick={() => updateSettings({ calmMode: !settings.calmMode })}
                  >
                    <span className="toggle-knob" />
                  </button>
                </div>

                <div className="setting-row">
                  <span className="setting-label">{t(UI_TEXT.hintsToggle)}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.hintsEnabled}
                    className={`toggle-switch ${settings.hintsEnabled ? 'on' : ''}`}
                    onClick={() => updateSettings({ hintsEnabled: !settings.hintsEnabled })}
                  >
                    <span className="toggle-knob" />
                  </button>
                </div>
              </div>

              {/* Difficulty */}
              <div className="settings-group">
                <h3 className="settings-group-title">{t(UI_TEXT.difficultySection)}</h3>
                <div className="segmented-control">
                  <button
                    type="button"
                    className={`segment-btn ${settings.difficulty === 'easy' ? 'active' : ''}`}
                    onClick={() => updateSettings({ difficulty: 'easy' })}
                  >
                    {t(UI_TEXT.diffEasy)}
                  </button>
                  <button
                    type="button"
                    className={`segment-btn ${settings.difficulty === 'standard' ? 'active' : ''}`}
                    onClick={() => updateSettings({ difficulty: 'standard' })}
                  >
                    {t(UI_TEXT.diffStandard)}
                  </button>
                </div>
              </div>

              {/* Progress, Install & Auto-Update */}
              <div className="settings-group">
                <h3 className="settings-group-title">{t(UI_TEXT.progressSection)}</h3>

                <div className="setting-row">
                  <span className="setting-label">{t(UI_TEXT.missionsCompletedToday)}</span>
                  <strong>{progress.completedMissions.length} / 4</strong>
                </div>

                <div className="setting-row">
                  <span className="setting-label">{t(UI_TEXT.totalStarsEarned)}</span>
                  <strong>⭐ {progress.totalStars}</strong>
                </div>

                <div className="setting-row">
                  <span className="setting-label">{t(UI_TEXT.appVersion)}</span>
                  <strong>v{appVersion}</strong>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {needRefresh ? (
                    <button type="button" className="pill-btn amber" onClick={applyUpdate}>
                      <RefreshCw size={18} />
                      {t(UI_TEXT.updateNow)}
                    </button>
                  ) : (
                    <button type="button" className="pill-btn blue" onClick={handleCheckUpdate}>
                      <RefreshCw size={18} />
                      {t(UI_TEXT.checkUpdates)}
                    </button>
                  )}

                  {canInstall && (
                    <button type="button" className="pill-btn" onClick={triggerInstall}>
                      <Download size={18} />
                      {t(UI_TEXT.installApp)}
                    </button>
                  )}

                  <button
                    type="button"
                    className="pill-btn white"
                    onClick={() => {
                      playTap()
                      resetTodayProgress()
                    }}
                  >
                    <RotateCcw size={18} />
                    {t(UI_TEXT.resetToday)}
                  </button>
                </div>

                {isInstalled && (
                  <small style={{ color: 'var(--teal-dark)', fontWeight: 700 }}>
                    ✓ {t(UI_TEXT.installSuccess)}
                  </small>
                )}

                {updateMsg && (
                  <small style={{ color: 'var(--blue-dark)', fontWeight: 700 }}>{updateMsg}</small>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
