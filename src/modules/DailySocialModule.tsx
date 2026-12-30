import React, { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Volume2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { DAILY_ROUTINES, SOCIAL_STORIES, type SocialPage } from '../data/gameData'
import { UI_TEXT } from '../i18n/translations'
import { StickerArt } from '../components/StickerArt'
import { CelebrationModal } from '../components/CelebrationModal'

interface DailySocialModuleProps {
  initialTab?: 'daily' | 'social'
}

/** High-contrast minimal line-art storybook illustration (inspired by Video 2 Social Stories) */
const SocialLineIllustration: React.FC<{ scene: SocialPage['scene'] }> = ({ scene }) => {
  return (
    <svg width="240" height="190" viewBox="0 0 240 190" aria-hidden="true">
      {/* Ground line */}
      <line x1="20" y1="168" x2="220" y2="168" stroke="#1f2933" strokeWidth="3.5" strokeLinecap="round" />

      {(scene === 'door' || scene === 'family' || scene === 'greet' || scene === 'smile') && (
        <g stroke="#1f2933" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="#ffffff">
          {/* Door / Living room frame */}
          {scene === 'door' && (
            <>
              <rect x="28" y="42" width="54" height="126" rx="4" fill="#ffffff" />
              <circle cx="72" cy="108" r="3.5" fill="#1f2933" />
            </>
          )}
          {/* Child character (simple expressive face) */}
          <circle cx="158" cy="84" r="24" />
          <circle cx="150" cy="80" r="3" fill="#1f2933" />
          <circle cx="166" cy="80" r="3" fill="#1f2933" />
          <path d={scene === 'smile' || scene === 'greet' ? 'M148 92 Q158 102 168 92' : 'M151 94 Q158 97 165 94'} fill="none" />
          {/* Hair tufts */}
          <path d="M148 60 L144 50 M158 58 L158 47 M168 60 L173 50" fill="none" />
          {/* Child body */}
          <line x1="158" y1="108" x2="158" y2="146" />
          <line x1="158" y1="146" x2="144" y2="168" />
          <line x1="158" y1="146" x2="172" y2="168" />
          {/* Waving arm on smile/greet */}
          <path d={scene === 'smile' ? 'M158 122 L188 98' : 'M158 122 L138 136'} fill="none" />
          <line x1="158" y1="122" x2="176" y2="136" />

          {/* Friendly Guest character */}
          <circle cx="96" cy="68" r="26" />
          <circle cx="88" cy="64" r="3" fill="#1f2933" />
          <circle cx="104" cy="64" r="3" fill="#1f2933" />
          <path d="M87 76 Q96 86 105 76" fill="none" />
          <line x1="96" y1="94" x2="96" y2="142" />
          <line x1="96" y1="142" x2="80" y2="168" />
          <line x1="96" y1="142" x2="112" y2="168" />
          <line x1="96" y1="112" x2="74" y2="128" />
          <path d="M96 112 L124 94" fill="none" />

          {/* Speech bubble "Hi!" */}
          {(scene === 'greet' || scene === 'smile') && (
            <g>
              <rect x="116" y="18" width="66" height="32" rx="14" fill="#ffffff" />
              <text
                x="149"
                y="40"
                textAnchor="middle"
                fill="#1f2933"
                stroke="none"
                fontFamily="Fredoka, sans-serif"
                fontWeight="700"
                fontSize="18"
              >
                {scene === 'smile' ? 'Hai! 😊' : 'Hi!'}
              </text>
            </g>
          )}
        </g>
      )}

      {(scene === 'toys' || scene === 'wait' || scene === 'share') && (
        <g stroke="#1f2933" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="#ffffff">
          {/* Friend 1 */}
          <circle cx="74" cy="78" r="22" />
          <circle cx="67" cy="75" r="2.8" fill="#1f2933" />
          <circle cx="81" cy="75" r="2.8" fill="#1f2933" />
          <path d="M66 86 Q74 93 82 86" fill="none" />
          <line x1="74" y1="100" x2="74" y2="144" />
          <line x1="74" y1="144" x2="62" y2="168" />
          <line x1="74" y1="144" x2="86" y2="168" />
          <line x1="74" y1="118" x2="104" y2="126" />

          {/* Toy block / truck in center */}
          <rect x="106" y="136" width="32" height="22" rx="5" fill="#ffd166" />
          <circle cx="114" cy="161" r="6" fill="#1f2933" />
          <circle cx="132" cy="161" r="6" fill="#1f2933" />

          {/* Child waiting calmly / sharing */}
          <circle cx="174" cy="78" r="22" />
          <circle cx="167" cy="75" r="2.8" fill="#1f2933" />
          <circle cx="181" cy="75" r="2.8" fill="#1f2933" />
          <path d={scene === 'wait' ? 'M168 87 Q174 89 180 87' : 'M166 86 Q174 94 182 86'} fill="none" />
          <line x1="174" y1="100" x2="174" y2="144" />
          <line x1="174" y1="144" x2="162" y2="168" />
          <line x1="174" y1="144" x2="186" y2="168" />
          <line x1="174" y1="118" x2="148" y2="126" />

          {scene === 'share' && (
            <path d="M120 44 C120 34 106 34 106 44 C106 54 120 62 120 62 C120 62 134 54 134 44 C134 34 120 34 120 44 Z" fill="#f07d73" />
          )}
        </g>
      )}

      {(scene === 'hard' || scene === 'breathe' || scene === 'ask') && (
        <g stroke="#1f2933" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="#ffffff">
          {/* Child */}
          <circle cx="120" cy="78" r="26" />
          <circle cx="110" cy="74" r="3" fill="#1f2933" />
          <circle cx="130" cy="74" r="3" fill="#1f2933" />
          {scene === 'hard' && <path d="M110 90 Q120 84 130 90" fill="none" />}
          {scene === 'breathe' && <circle cx="120" cy="90" r="5" fill="#bfe8ff" />}
          {scene === 'ask' && <path d="M110 88 Q120 96 130 88" fill="none" />}

          <line x1="120" y1="104" x2="120" y2="146" />
          <line x1="120" y1="146" x2="104" y2="168" />
          <line x1="120" y1="146" x2="136" y2="168" />

          {scene === 'ask' ? (
            <>
              <line x1="120" y1="120" x2="158" y2="70" />
              <line x1="120" y1="120" x2="94" y2="136" />
            </>
          ) : (
            <>
              <line x1="120" y1="120" x2="94" y2="134" />
              <line x1="120" y1="120" x2="146" y2="134" />
            </>
          )}

          {scene === 'breathe' && (
            <>
              <path d="M158 76 Q178 70 192 78" fill="none" stroke="#3fb8aa" />
              <path d="M162 90 Q182 86 196 94" fill="none" stroke="#3fb8aa" />
            </>
          )}

          {scene === 'ask' && (
            <g>
              <rect x="148" y="20" width="76" height="34" rx="14" fill="#ffffff" />
              <text
                x="186"
                y="43"
                textAnchor="middle"
                fill="#1f2933"
                stroke="none"
                fontFamily="Fredoka, sans-serif"
                fontWeight="700"
                fontSize="16"
              >
                Help? ✋
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  )
}

export const DailySocialModule: React.FC<DailySocialModuleProps> = ({ initialTab = 'daily' }) => {
  const { navigate, completeMission, t, speak, playTap, playMatch, playNudge } = useApp()

  const [tab, setTab] = useState<'daily' | 'social'>(initialTab)
  const [routineIdx, setRoutineIdx] = useState(0)
  const [dailyStepIdx, setDailyStepIdx] = useState(0)
  const [stepCompleted, setStepCompleted] = useState(false)

  const [storyIdx, setStoryIdx] = useState(0)
  const [storyPageIdx, setStoryPageIdx] = useState(0)
  const [choiceFeedback, setChoiceFeedback] = useState<'none' | 'correct' | 'gentle'>('none')
  const [pickedChoiceIdx, setPickedChoiceIdx] = useState<number | null>(null)

  const [showCelebration, setShowCelebration] = useState(false)

  const activeRoutine = DAILY_ROUTINES[routineIdx]
  const activeStep = activeRoutine.steps[dailyStepIdx]

  const activeStory = SOCIAL_STORIES[storyIdx]
  const isStoryQuestionPage = storyPageIdx >= activeStory.pages.length
  const activeStoryPage = activeStory.pages[storyPageIdx]

  // Narrate current step or story page
  useEffect(() => {
    if (showCelebration) return
    const timer = window.setTimeout(() => {
      if (tab === 'daily') {
        speak(`${t(activeStep.title)}. ${t(activeStep.instruction)}`)
      } else if (isStoryQuestionPage) {
        speak(activeStory.question)
      } else if (activeStoryPage) {
        speak(activeStoryPage.text)
      }
    }, 260)
    return () => window.clearTimeout(timer)
  }, [
    tab,
    routineIdx,
    dailyStepIdx,
    storyIdx,
    storyPageIdx,
    isStoryQuestionPage,
    activeStep,
    activeStory,
    activeStoryPage,
    showCelebration,
    speak,
    t,
  ])

  const handleDailyAction = () => {
    if (stepCompleted) return
    playMatch()
    setStepCompleted(true)
    window.setTimeout(() => {
      if (dailyStepIdx + 1 < activeRoutine.steps.length) {
        setDailyStepIdx((s) => s + 1)
        setStepCompleted(false)
      } else {
        completeMission('daily', 3)
        setShowCelebration(true)
      }
    }, 850)
  }

  const handleStoryNext = () => {
    playTap()
    setStoryPageIdx((p) => p + 1)
    setChoiceFeedback('none')
    setPickedChoiceIdx(null)
  }

  const handleSocialChoice = (idx: number, isBest: boolean) => {
    setPickedChoiceIdx(idx)
    if (isBest) {
      playMatch()
      setChoiceFeedback('correct')
      speak(UI_TEXT.socialCorrectPraise)
      window.setTimeout(() => {
        completeMission('daily', 3)
        setShowCelebration(true)
      }, 1500)
    } else {
      playNudge()
      setChoiceFeedback('gentle')
      speak(UI_TEXT.socialGentleGuide)
    }
  }

  const handlePlayAgain = () => {
    setShowCelebration(false)
    if (tab === 'daily') {
      setRoutineIdx((r) => (r + 1) % DAILY_ROUTINES.length)
      setDailyStepIdx(0)
      setStepCompleted(false)
    } else {
      setStoryIdx((s) => (s + 1) % SOCIAL_STORIES.length)
      setStoryPageIdx(0)
      setChoiceFeedback('none')
      setPickedChoiceIdx(null)
    }
  }

  return (
    <div className={`game-screen ${tab === 'daily' ? 'daily-screen' : 'social-screen'}`}>
      <header className="game-topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="circle-btn"
            onClick={() => {
              playTap()
              navigate('home')
            }}
            aria-label={t(UI_TEXT.back)}
          >
            <ArrowLeft size={28} strokeWidth={3} />
          </button>

          <div className="module-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'daily'}
              className={`module-tab ${tab === 'daily' ? 'active' : ''}`}
              onClick={() => {
                playTap()
                setTab('daily')
                setDailyStepIdx(0)
                setStepCompleted(false)
              }}
            >
              {t(UI_TEXT.modDailyTitle)}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'social'}
              className={`module-tab ${tab === 'social' ? 'active' : ''}`}
              onClick={() => {
                playTap()
                setTab('social')
                setStoryPageIdx(0)
                setChoiceFeedback('none')
                setPickedChoiceIdx(null)
              }}
            >
              {t(UI_TEXT.modSocialTitle)}
            </button>
          </div>
        </div>

        <div className="topbar-right">
          <button
            type="button"
            className="circle-btn teal"
            onClick={() => {
              if (tab === 'daily') {
                speak(`${t(activeStep.title)}. ${t(activeStep.instruction)}`)
              } else if (isStoryQuestionPage) {
                speak(activeStory.question)
              } else if (activeStoryPage) {
                speak(activeStoryPage.text)
              }
            }}
            aria-label={t(UI_TEXT.listenAgain)}
          >
            <Volume2 size={26} />
          </button>
        </div>
      </header>

      <main className="story-stage">
        {tab === 'daily' ? (
          <>
            <div className="selector-row">
              {DAILY_ROUTINES.map((routine, idx) => (
                <button
                  key={routine.id}
                  type="button"
                  className={`selector-chip ${idx === routineIdx ? 'active' : ''}`}
                  onClick={() => {
                    playTap()
                    setRoutineIdx(idx)
                    setDailyStepIdx(0)
                    setStepCompleted(false)
                  }}
                >
                  {t(routine.title)}
                </button>
              ))}
            </div>

            <section className="activity-card">
              <div
                className="activity-illustration-box"
                style={{ background: activeStep.bg }}
                onClick={handleDailyAction}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleDailyAction()
                }}
              >
                <StickerArt
                  id={activeStep.art}
                  size={156}
                  mood={stepCompleted ? 'happy' : 'normal'}
                />
                {!stepCompleted && (
                  <span className="hand-cue" aria-hidden="true">
                    👆
                  </span>
                )}
              </div>

              <div className="activity-info">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <span className="step-badge">
                    {t(UI_TEXT.stepLabel)} {dailyStepIdx + 1} / {activeRoutine.steps.length}
                  </span>
                  <div className="progress-dots" style={{ padding: '5px 10px' }}>
                    {activeRoutine.steps.map((_, idx) => (
                      <span
                        key={idx}
                        className={`progress-dot ${
                          idx < dailyStepIdx ? 'done' : idx === dailyStepIdx ? 'current' : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h1 className="activity-heading">{t(activeStep.title)}</h1>
                <p className="activity-text">{t(activeStep.instruction)}</p>

                <div>
                  <button
                    type="button"
                    className={`pill-btn ${stepCompleted ? 'amber' : ''}`}
                    onClick={handleDailyAction}
                  >
                    <CheckCircle2 size={22} />
                    {t(activeStep.actionLabel)}
                  </button>
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            <div className="selector-row">
              {SOCIAL_STORIES.map((story, idx) => (
                <button
                  key={story.id}
                  type="button"
                  className={`selector-chip ${idx === storyIdx ? 'active' : ''}`}
                  onClick={() => {
                    playTap()
                    setStoryIdx(idx)
                    setStoryPageIdx(0)
                    setChoiceFeedback('none')
                    setPickedChoiceIdx(null)
                  }}
                >
                  {t(story.title)}
                </button>
              ))}
            </div>

            <section className="activity-card">
              <div
                className="activity-illustration-box"
                style={{
                  background: isStoryQuestionPage
                    ? '#eaf7f5'
                    : activeStoryPage?.bg || '#e5f5ff',
                }}
              >
                {isStoryQuestionPage ? (
                  <StickerArt
                    id="panda"
                    size={156}
                    mood={choiceFeedback === 'correct' ? 'happy' : 'normal'}
                  />
                ) : (
                  <SocialLineIllustration scene={activeStoryPage.scene} />
                )}
              </div>

              <div className="activity-info">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="step-badge">
                    {isStoryQuestionPage
                      ? t(UI_TEXT.socialQuestionPrompt)
                      : `${storyPageIdx + 1} / ${activeStory.pages.length}`}
                  </span>
                </div>

                {!isStoryQuestionPage ? (
                  <>
                    <h1 className="activity-heading">{t(activeStoryPage.text)}</h1>
                    <div>
                      <button type="button" className="pill-btn blue" onClick={handleStoryNext}>
                        {t(UI_TEXT.next)}
                        <ArrowRight size={20} />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h1 className="activity-heading">{t(activeStory.question)}</h1>
                    <div className="social-choice-list">
                      {activeStory.choices.map((c, idx) => {
                        const picked = pickedChoiceIdx === idx
                        return (
                          <button
                            key={idx}
                            type="button"
                            className={`social-choice-btn ${
                              picked && c.isBest
                                ? 'correct'
                                : picked && !c.isBest
                                  ? 'gentle-wrong'
                                  : ''
                            }`}
                            onClick={() => handleSocialChoice(idx, c.isBest)}
                          >
                            <span style={{ fontSize: '1.35rem' }}>{idx === 0 ? '🌟' : '🌈'}</span>
                            <span>{t(c.text)}</span>
                          </button>
                        )
                      })}
                    </div>
                    {choiceFeedback === 'gentle' && (
                      <p className="activity-text" style={{ color: '#b86c00' }}>
                        {t(UI_TEXT.socialGentleGuide)}
                      </p>
                    )}
                    {choiceFeedback === 'correct' && (
                      <p className="activity-text" style={{ color: 'var(--leaf-dark)' }}>
                        ✓ {t(UI_TEXT.socialCorrectPraise)}
                      </p>
                    )}
                  </>
                )}
              </div>
            </section>
          </>
        )}
      </main>

      {showCelebration && (
        <CelebrationModal onPlayAgain={handlePlayAgain} onGoHome={() => navigate('home')} />
      )}
    </div>
  )
}
