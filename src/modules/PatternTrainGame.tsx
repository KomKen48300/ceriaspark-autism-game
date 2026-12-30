import React, { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Volume2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { NUMBER_PATTERNS, VISUAL_PATTERNS } from '../data/newGamesData'
import { UI_TEXT } from '../i18n/translations'
import { StickerArt, type ArtId } from '../components/StickerArt'
import { CelebrationModal } from '../components/CelebrationModal'

const CAR_COLORS = ['#ffd6db', '#cdefff', '#d7f4d2', '#ffe9bd', '#e5dbff']

export const PatternTrainGame: React.FC = () => {
  const { settings, navigate, completeMission, t, speak, playTap, playMatch, playNudge } = useApp()

  const [mode, setMode] = useState<'visual' | 'numbers'>('visual')
  const [roundIdx, setRoundIdx] = useState(0)
  const [solved, setSolved] = useState(false)
  const [wobbleKey, setWobbleKey] = useState<string | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [completedAll, setCompletedAll] = useState(false)

  const visualRounds = useMemo(
    () => VISUAL_PATTERNS.slice(0, settings.difficulty === 'easy' ? 4 : VISUAL_PATTERNS.length),
    [settings.difficulty]
  )
  const numberRounds = useMemo(
    () => NUMBER_PATTERNS.slice(0, settings.difficulty === 'easy' ? 3 : NUMBER_PATTERNS.length),
    [settings.difficulty]
  )

  const totalRounds = mode === 'visual' ? visualRounds.length : numberRounds.length
  const currentVisual = visualRounds[roundIdx] || visualRounds[0]
  const currentNumber = numberRounds[roundIdx] || numberRounds[0]

  useEffect(() => {
    if (completedAll) return
    setSolved(false)
    setWobbleKey(null)
    setShowHint(false)

    const speakTimer = window.setTimeout(() => {
      if (mode === 'visual') {
        speak(UI_TEXT.patternsQuestion)
      } else {
        speak(`${currentNumber.sequence.join(', ')}... ${t(currentNumber.hint)}`)
      }
    }, 260)

    let hintTimer: number | null = null
    if (settings.hintsEnabled) {
      hintTimer = window.setTimeout(() => setShowHint(true), 6500)
    }

    return () => {
      window.clearTimeout(speakTimer)
      if (hintTimer) window.clearTimeout(hintTimer)
    }
  }, [mode, roundIdx, completedAll, currentNumber, settings.hintsEnabled, speak, t])

  const advanceRound = () => {
    window.setTimeout(() => {
      if (roundIdx + 1 < totalRounds) {
        setRoundIdx((r) => r + 1)
      } else {
        completeMission('patterns', 3)
        setCompletedAll(true)
      }
    }, 1500)
  }

  const handleVisualPick = (id: ArtId) => {
    if (solved) return
    if (id === currentVisual.answer) {
      setSolved(true)
      setShowHint(false)
      playMatch()
      speak(currentVisual.answerName)
      advanceRound()
    } else {
      playNudge()
      setWobbleKey(id)
      speak(UI_TEXT.tryAgainGentle)
      window.setTimeout(() => setWobbleKey(null), 500)
    }
  }

  const handleNumberPick = (val: number) => {
    if (solved) return
    if (val === currentNumber.answer) {
      setSolved(true)
      setShowHint(false)
      playMatch()
      speak(String(val))
      advanceRound()
    } else {
      playNudge()
      setWobbleKey(String(val))
      speak(UI_TEXT.tryAgainGentle)
      window.setTimeout(() => setWobbleKey(null), 500)
    }
  }

  const switchMode = (nextMode: 'visual' | 'numbers') => {
    playTap()
    setMode(nextMode)
    setRoundIdx(0)
    setSolved(false)
    setCompletedAll(false)
  }

  return (
    <div className="game-screen pattern-screen">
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
              aria-selected={mode === 'visual'}
              className={`module-tab ${mode === 'visual' ? 'active' : ''}`}
              onClick={() => switchMode('visual')}
            >
              {t(UI_TEXT.patternsModeVisual)}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'numbers'}
              className={`module-tab ${mode === 'numbers' ? 'active' : ''}`}
              onClick={() => switchMode('numbers')}
            >
              {t(UI_TEXT.patternsModeNumbers)}
            </button>
          </div>
        </div>

        <div className="topbar-right">
          <div className="progress-dots">
            {Array.from({ length: totalRounds }).map((_, idx) => (
              <span
                key={idx}
                className={`progress-dot ${
                  idx < roundIdx ? 'done' : idx === roundIdx ? 'current' : ''
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            className="circle-btn teal"
            onClick={() =>
              mode === 'visual'
                ? speak(UI_TEXT.patternsQuestion)
                : speak(`${currentNumber.sequence.join(', ')}... ${t(currentNumber.hint)}`)
            }
            aria-label={t(UI_TEXT.listenAgain)}
          >
            <Volume2 size={26} />
          </button>
        </div>
      </header>

      <main className="pattern-stage">
        <div className="pill-badge" style={{ alignSelf: 'center', fontSize: '1.08rem' }}>
          {mode === 'visual' ? t(UI_TEXT.patternsQuestion) : t(currentNumber.hint)}
        </div>

        {/* Train Track & Carriages */}
        <section className="train-track-wrap">
          <div className="train-cars-row">
            {/* Cute Locomotive Engine */}
            <div className="train-engine" aria-hidden="true">
              <div className="train-chimney" />
              <div className="train-cab">🚂</div>
              <div className="train-wheels">
                <span />
                <span />
              </div>
            </div>

            {mode === 'visual'
              ? currentVisual.sequence.map((artId, idx) => (
                  <div
                    key={`${artId}-${idx}`}
                    className="train-car"
                    style={{ background: CAR_COLORS[idx % CAR_COLORS.length] }}
                  >
                    <StickerArt id={artId} size={64} />
                    <div className="train-wheels">
                      <span />
                      <span />
                    </div>
                  </div>
                ))
              : currentNumber.sequence.map((num, idx) => (
                  <div
                    key={`${num}-${idx}`}
                    className="train-car"
                    style={{ background: CAR_COLORS[idx % CAR_COLORS.length] }}
                  >
                    <span className="train-number">{num}</span>
                    <div className="train-wheels">
                      <span />
                      <span />
                    </div>
                  </div>
                ))}

            {/* Mystery Answer Carriage */}
            <div className={`train-car mystery ${solved ? 'solved' : ''}`}>
              {solved ? (
                mode === 'visual' ? (
                  <StickerArt id={currentVisual.answer} size={68} />
                ) : (
                  <span className="train-number">{currentNumber.answer}</span>
                )
              ) : (
                <span className="train-question-mark">?</span>
              )}
              <div className="train-wheels">
                <span />
                <span />
              </div>
            </div>
          </div>
          <div className="train-rail" />
        </section>

        {/* 3 Large Choices */}
        <section className="wh-choices-grid" style={{ maxWidth: 760, width: '100%', margin: '0 auto' }}>
          {mode === 'visual'
            ? currentVisual.choices.map((choice) => {
                const isCorrect = solved && choice.id === currentVisual.answer
                const isWobble = wobbleKey === choice.id
                const isHint = showHint && !solved && choice.id === currentVisual.answer
                return (
                  <button
                    key={choice.id}
                    type="button"
                    className={`wh-choice-card ${isCorrect ? 'correct' : ''} ${
                      isWobble ? 'gentle-wobble' : ''
                    } ${isHint ? 'hint-glow' : ''}`}
                    style={{ minHeight: 156 }}
                    onClick={() => handleVisualPick(choice.id)}
                  >
                    <StickerArt id={choice.id} size={92} />
                    <span className="wh-choice-label">{t(choice.name)}</span>
                    {isHint && <span className="hand-cue" aria-hidden="true">👆</span>}
                  </button>
                )
              })
            : currentNumber.choices.map((num) => {
                const isCorrect = solved && num === currentNumber.answer
                const isWobble = wobbleKey === String(num)
                const isHint = showHint && !solved && num === currentNumber.answer
                return (
                  <button
                    key={num}
                    type="button"
                    className={`wh-choice-card ${isCorrect ? 'correct' : ''} ${
                      isWobble ? 'gentle-wobble' : ''
                    } ${isHint ? 'hint-glow' : ''}`}
                    style={{ minHeight: 146 }}
                    onClick={() => handleNumberPick(num)}
                  >
                    <span className="number-choice-big">{num}</span>
                    {isHint && <span className="hand-cue" aria-hidden="true">👆</span>}
                  </button>
                )
              })}
        </section>
      </main>

      {completedAll && (
        <CelebrationModal
          onPlayAgain={() => switchMode(mode === 'visual' ? 'numbers' : 'visual')}
          onGoHome={() => navigate('home')}
        />
      )}
    </div>
  )
}
