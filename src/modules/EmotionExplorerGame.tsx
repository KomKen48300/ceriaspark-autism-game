import React, { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Volume2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { EMOTIONS, EMOTION_QUESTIONS, type EmotionId } from '../data/newGamesData'
import { UI_TEXT } from '../i18n/translations'
import { EmotionFace } from '../components/EmotionFace'
import { CelebrationModal } from '../components/CelebrationModal'

export const EmotionExplorerGame: React.FC = () => {
  const { settings, navigate, completeMission, t, speak, playTap, playMatch, playNudge } = useApp()

  const [mode, setMode] = useState<'face' | 'story'>('face')
  const [qIndex, setQIndex] = useState(0)
  const [solved, setSolved] = useState(false)
  const [wobbleEmotion, setWobbleEmotion] = useState<EmotionId | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [completedAll, setCompletedAll] = useState(false)

  const questions = useMemo(() => {
    const filtered = EMOTION_QUESTIONS.filter((q) => q.mode === mode)
    const count = settings.difficulty === 'easy' ? 4 : filtered.length
    return filtered.slice(0, count)
  }, [mode, settings.difficulty])

  const currentQ = questions[qIndex] || questions[0]
  const answerInfo = EMOTIONS[currentQ.answer]

  useEffect(() => {
    if (completedAll) return
    setSolved(false)
    setWobbleEmotion(null)
    setShowHint(false)

    const speakTimer = window.setTimeout(() => {
      speak(currentQ.prompt)
    }, 260)

    let hintTimer: number | null = null
    if (settings.hintsEnabled) {
      hintTimer = window.setTimeout(() => setShowHint(true), 6500)
    }

    return () => {
      window.clearTimeout(speakTimer)
      if (hintTimer) window.clearTimeout(hintTimer)
    }
  }, [qIndex, mode, currentQ, completedAll, settings.hintsEnabled, speak])

  const handlePick = (emotion: EmotionId) => {
    if (solved) return
    if (emotion === currentQ.answer) {
      setSolved(true)
      setShowHint(false)
      playMatch()
      const info = EMOTIONS[emotion]
      speak(`${t(info.label)}! ${t(info.tip)}`)

      window.setTimeout(() => {
        if (qIndex + 1 < questions.length) {
          setQIndex((i) => i + 1)
        } else {
          completeMission('emotions', 3)
          setCompletedAll(true)
        }
      }, 2400)
    } else {
      playNudge()
      setWobbleEmotion(emotion)
      speak(UI_TEXT.tryAgainGentle)
      window.setTimeout(() => setWobbleEmotion(null), 500)
    }
  }

  const switchMode = (nextMode: 'face' | 'story') => {
    playTap()
    setMode(nextMode)
    setQIndex(0)
    setSolved(false)
    setCompletedAll(false)
  }

  return (
    <div className="game-screen emotions-screen">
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
              aria-selected={mode === 'face'}
              className={`module-tab ${mode === 'face' ? 'active' : ''}`}
              onClick={() => switchMode('face')}
            >
              {t(UI_TEXT.emotionsModeFace)}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'story'}
              className={`module-tab ${mode === 'story' ? 'active' : ''}`}
              onClick={() => switchMode('story')}
            >
              {t(UI_TEXT.emotionsModeStory)}
            </button>
          </div>
        </div>

        <div className="topbar-right">
          <div className="progress-dots">
            {questions.map((q, idx) => (
              <span
                key={q.id}
                className={`progress-dot ${
                  idx < qIndex ? 'done' : idx === qIndex ? 'current' : ''
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            className="circle-btn teal"
            onClick={() => speak(currentQ.prompt)}
            aria-label={t(UI_TEXT.listenAgain)}
          >
            <Volume2 size={26} />
          </button>
        </div>
      </header>

      <main className="wh-stage">
        <section className="wh-question-banner">
          <div>
            <span className="wh-tag" style={{ background: '#e5f5ff', color: '#266ca8' }}>
              {mode === 'face' ? t(UI_TEXT.emotionsModeFace) : t(UI_TEXT.emotionsModeStory)}
            </span>
            <h1 className="wh-question-text">{t(currentQ.prompt)}</h1>
          </div>
          <button
            type="button"
            className="circle-btn amber"
            onClick={() => speak(currentQ.prompt)}
            aria-label={t(UI_TEXT.listenAgain)}
          >
            <Volume2 size={26} />
          </button>
        </section>

        <section className="wh-choices-grid" style={{ flex: 1, alignItems: 'center' }}>
          {currentQ.choices.map((emId) => {
            const info = EMOTIONS[emId]
            const isCorrect = solved && emId === currentQ.answer
            const isWobble = wobbleEmotion === emId
            const isHint = showHint && !solved && emId === currentQ.answer
            return (
              <button
                key={emId}
                type="button"
                className={`wh-choice-card ${isCorrect ? 'correct' : ''} ${
                  isWobble ? 'gentle-wobble' : ''
                } ${isHint ? 'hint-glow' : ''}`}
                style={{ background: isCorrect ? '#e8f9e4' : info.bg }}
                onClick={() => handlePick(emId)}
              >
                <EmotionFace emotion={emId} size={116} />
                <span className="wh-choice-label">{t(info.label)}</span>
                {isHint && <span className="hand-cue" aria-hidden="true">👆</span>}
              </button>
            )
          })}
        </section>

        {solved && (
          <div className="emotion-tip-bar" role="status">
            💛 {t(answerInfo.tip)}
          </div>
        )}
      </main>

      {completedAll && (
        <CelebrationModal
          onPlayAgain={() => switchMode(mode === 'face' ? 'story' : 'face')}
          onGoHome={() => navigate('home')}
        />
      )}
    </div>
  )
}
