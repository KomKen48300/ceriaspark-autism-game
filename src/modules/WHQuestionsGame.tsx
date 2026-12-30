import React, { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Volume2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { WH_QUESTIONS } from '../data/gameData'
import { UI_TEXT } from '../i18n/translations'
import { StickerArt, type ArtId } from '../components/StickerArt'
import { CelebrationModal } from '../components/CelebrationModal'

export const WHQuestionsGame: React.FC = () => {
  const { settings, navigate, completeMission, t, speak, playTap, playMatch, playNudge } = useApp()

  const questions = useMemo(() => {
    const count = settings.difficulty === 'easy' ? 5 : 6
    return WH_QUESTIONS.slice(0, count)
  }, [settings.difficulty])

  const [qIndex, setQIndex] = useState(0)
  const [correctPicked, setCorrectPicked] = useState(false)
  const [wobbleId, setWobbleId] = useState<ArtId | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [pandaMessage, setPandaMessage] = useState<string>('')
  const [completedAll, setCompletedAll] = useState(false)

  const currentQ = questions[qIndex] || questions[0]

  useEffect(() => {
    if (completedAll) return
    setCorrectPicked(false)
    setWobbleId(null)
    setShowHint(false)
    setPandaMessage('')

    const speakTimer = window.setTimeout(() => {
      speak(currentQ.question)
    }, 260)

    let hintTimer: number | null = null
    if (settings.hintsEnabled) {
      hintTimer = window.setTimeout(() => {
        setShowHint(true)
      }, 6500)
    }

    return () => {
      window.clearTimeout(speakTimer)
      if (hintTimer) window.clearTimeout(hintTimer)
    }
  }, [qIndex, currentQ, completedAll, settings.hintsEnabled, speak])

  const handleChoice = (choiceId: ArtId, label: { ms: string; en: string }) => {
    if (correctPicked) return

    if (choiceId === currentQ.answerId) {
      setCorrectPicked(true)
      setShowHint(false)
      playMatch()
      const praises = UI_TEXT.praiseList[settings.language]
      const praise = praises[qIndex % praises.length]
      setPandaMessage(`${praise} ${t(label)}!`)
      speak(`${praise} ${t(label)}`)

      window.setTimeout(() => {
        if (qIndex + 1 < questions.length) {
          setQIndex((i) => i + 1)
        } else {
          completeMission('wh', 3)
          setCompletedAll(true)
        }
      }, 1500)
    } else {
      playNudge()
      setWobbleId(choiceId)
      const gentle = t(UI_TEXT.tryAgainGentle)
      setPandaMessage(gentle)
      speak(gentle)
      window.setTimeout(() => setWobbleId(null), 500)
    }
  }

  const restart = () => {
    setCompletedAll(false)
    setQIndex(0)
    setCorrectPicked(false)
  }

  return (
    <div className="game-screen wh-screen">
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
          <span className="pill-badge">{t(UI_TEXT.modWhTitle)}</span>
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
            onClick={() => speak(currentQ.question)}
            aria-label={t(UI_TEXT.listenAgain)}
          >
            <Volume2 size={26} />
          </button>
        </div>
      </header>

      <main className="wh-stage">
        <section className="wh-question-banner">
          <div>
            <span className="wh-tag">{t(currentQ.category)}</span>
            <h1 className="wh-question-text">{t(currentQ.question)}</h1>
          </div>
          <button
            type="button"
            className="circle-btn amber"
            onClick={() => speak(currentQ.question)}
            aria-label={t(UI_TEXT.listenAgain)}
          >
            <Volume2 size={26} />
          </button>
        </section>

        <section className="wh-body">
          <div className="panda-companion">
            <div className="panda-bubble">
              {pandaMessage ||
                (settings.language === 'ms' ? 'Pilih jawapan yang betul!' : 'Tap the right picture!')}
            </div>
            <StickerArt id="panda" size={140} mood={correctPicked ? 'happy' : 'normal'} />
          </div>

          <div className="wh-choices-grid">
            {currentQ.choices.map((choice) => {
              const isCorrect = correctPicked && choice.id === currentQ.answerId
              const isWobble = wobbleId === choice.id
              const isHint = showHint && !correctPicked && choice.id === currentQ.answerId
              return (
                <button
                  key={choice.id}
                  type="button"
                  className={`wh-choice-card ${isCorrect ? 'correct' : ''} ${
                    isWobble ? 'gentle-wobble' : ''
                  } ${isHint ? 'hint-glow' : ''}`}
                  onClick={() => handleChoice(choice.id, choice.label)}
                >
                  <StickerArt id={choice.id} size={112} />
                  <span className="wh-choice-label">{t(choice.label)}</span>
                  {isHint && <span className="hand-cue" aria-hidden="true">👆</span>}
                </button>
              )
            })}
          </div>
        </section>
      </main>

      {completedAll && <CelebrationModal onPlayAgain={restart} onGoHome={() => navigate('home')} />}
    </div>
  )
}
