import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Volume2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { HALVES_THEMES, type HalvesItem } from '../data/gameData'
import { UI_TEXT } from '../i18n/translations'
import { StickerArt, type ArtId } from '../components/StickerArt'
import { CelebrationModal } from '../components/CelebrationModal'

function deterministicShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (i * 7 + seed * 3 + 1) % (i + 1)
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

interface DragState {
  itemId: ArtId
  part: 'top' | 'bottom'
  x: number
  y: number
}

export const MatchHalvesGame: React.FC = () => {
  const { settings, navigate, completeMission, t, speak, playTap, playMatch, playNudge } = useApp()

  const [themeIndex, setThemeIndex] = useState(0)
  const [roundIndex, setRoundIndex] = useState(0)
  const [matchedIds, setMatchedIds] = useState<ArtId[]>([])
  const [selectedPiece, setSelectedPiece] = useState<{ id: ArtId; part: 'top' | 'bottom' } | null>(null)
  const [dragState, setDragState] = useState<DragState | null>(null)
  const [showHintId, setShowHintId] = useState<ArtId | null>(null)
  const [completedAll, setCompletedAll] = useState(false)

  const targetRefs = useRef<Map<string, HTMLButtonElement>>(new Map())
  const idleTimerRef = useRef<number | null>(null)

  const activeTheme = HALVES_THEMES[themeIndex]
  const rawRoundItems = activeTheme.rounds[roundIndex] || activeTheme.rounds[0]
  const roundItems: HalvesItem[] = useMemo(() => {
    const count = settings.difficulty === 'easy' ? 3 : 4
    return rawRoundItems.slice(0, count)
  }, [rawRoundItems, settings.difficulty])

  const topPieces = useMemo(
    () => deterministicShuffle(roundItems, roundIndex + themeIndex * 2 + 1),
    [roundItems, roundIndex, themeIndex]
  )
  const bottomPieces = useMemo(
    () => deterministicShuffle(roundItems, roundIndex + themeIndex * 2 + 5),
    [roundItems, roundIndex, themeIndex]
  )

  // Speak round intro
  useEffect(() => {
    if (!completedAll) {
      const timer = window.setTimeout(() => {
        speak(UI_TEXT.halvesInstruction)
      }, 260)
      return () => window.clearTimeout(timer)
    }
  }, [roundIndex, themeIndex, completedAll, speak])

  // Gentle visual hint after 6 seconds of inactivity
  useEffect(() => {
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current)
    setShowHintId(null)
    if (!settings.hintsEnabled || completedAll) return

    const remaining = roundItems.find((item) => !matchedIds.includes(item.id))
    if (!remaining) return

    idleTimerRef.current = window.setTimeout(() => {
      setShowHintId(remaining.id)
    }, 6000)

    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current)
    }
  }, [matchedIds, roundItems, settings.hintsEnabled, completedAll])

  const handleMatchSuccess = (item: HalvesItem) => {
    if (matchedIds.includes(item.id)) return
    playMatch()
    speak(item.name)
    setSelectedPiece(null)
    setShowHintId(null)

    const nextMatched = [...matchedIds, item.id]
    setMatchedIds(nextMatched)

    if (nextMatched.length === roundItems.length) {
      window.setTimeout(() => {
        if (roundIndex + 1 < activeTheme.rounds.length) {
          setRoundIndex((r) => r + 1)
          setMatchedIds([])
        } else {
          completeMission('halves', 3)
          setCompletedAll(true)
        }
      }, 1500)
    }
  }

  const handlePieceTap = (item: HalvesItem, part: 'top' | 'bottom') => {
    if (matchedIds.includes(item.id)) return
    playTap()
    if (!selectedPiece) {
      setSelectedPiece({ id: item.id, part })
      return
    }
    if (selectedPiece.part === part) {
      setSelectedPiece(selectedPiece.id === item.id ? null : { id: item.id, part })
      return
    }
    if (selectedPiece.id === item.id) {
      handleMatchSuccess(item)
    } else {
      // Errorless: gentle soft nudge, no harsh red error
      playNudge()
      setSelectedPiece({ id: item.id, part })
    }
  }

  const handlePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    item: HalvesItem,
    part: 'top' | 'bottom'
  ) => {
    if (matchedIds.includes(item.id)) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const startX = e.clientX
    const startY = e.clientY
    let hasDragged = false

    const onMove = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY)
      if (dist > 10) {
        hasDragged = true
        setDragState({ itemId: item.id, part, x: ev.clientX, y: ev.clientY })
      }
    }

    const onUp = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)

      if (!hasDragged) {
        setDragState(null)
        handlePieceTap(item, part)
        return
      }

      // Check generous snap distance to matching opposite half
      const oppositePart = part === 'top' ? 'bottom' : 'top'
      const targetKey = `${oppositePart}-${item.id}`
      const targetEl = targetRefs.current.get(targetKey)
      setDragState(null)

      if (targetEl) {
        const rect = targetEl.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const snapDistance = Math.max(rect.width, rect.height) * 0.95
        if (Math.hypot(ev.clientX - cx, ev.clientY - cy) <= snapDistance) {
          handleMatchSuccess(item)
          return
        }
      }
      // Errorless: softly returns with no penalty
      playNudge()
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  const restartGame = () => {
    setCompletedAll(false)
    setRoundIndex(0)
    setMatchedIds([])
    setSelectedPiece(null)
  }

  const switchTheme = (idx: number) => {
    playTap()
    setThemeIndex(idx)
    setRoundIndex(0)
    setMatchedIds([])
    setSelectedPiece(null)
    setCompletedAll(false)
  }

  return (
    <div className="game-screen halves-screen">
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

          <div className="selector-row">
            {HALVES_THEMES.map((theme, idx) => (
              <button
                key={theme.id}
                type="button"
                className={`selector-chip ${idx === themeIndex ? 'active' : ''}`}
                onClick={() => switchTheme(idx)}
              >
                {t(theme.title)}
              </button>
            ))}
          </div>
        </div>

        <div className="topbar-right">
          <div className="progress-dots" aria-label={t(UI_TEXT.roundLabel)}>
            {activeTheme.rounds.map((_, idx) => (
              <span
                key={idx}
                className={`progress-dot ${
                  idx < roundIndex ? 'done' : idx === roundIndex ? 'current' : ''
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            className="circle-btn teal"
            onClick={() => speak(UI_TEXT.halvesInstruction)}
            aria-label={t(UI_TEXT.listenAgain)}
          >
            <Volume2 size={26} />
          </button>
        </div>
      </header>

      <main className="halves-board">
        {/* Top Row: Top Halves */}
        <div className="halves-row">
          {topPieces.map((item) => {
            const isMatched = matchedIds.includes(item.id)
            const isSelected = selectedPiece?.id === item.id && selectedPiece.part === 'top'
            const isDraggingThis = dragState?.itemId === item.id && dragState.part === 'top'
            const isHint = showHintId === item.id && !isMatched
            return (
              <button
                key={`top-${item.id}`}
                ref={(el) => {
                  if (el) targetRefs.current.set(`top-${item.id}`, el)
                }}
                type="button"
                className={`half-piece-btn ${isMatched ? 'matched-placeholder' : ''} ${
                  isSelected ? 'selected' : ''
                } ${isDraggingThis ? 'dragging-source' : ''} ${isHint ? 'hint-glow' : ''}`}
                onPointerDown={(e) => handlePointerDown(e, item, 'top')}
                aria-label={`${t(item.name)} (top)`}
              >
                <StickerArt id={item.id} part="top" size={114} />
              </button>
            )
          })}
        </div>

        {/* Center Showcase: Completed Vehicles/Animals */}
        <div className="halves-center-showcase">
          {matchedIds.length === 0 ? (
            <div className="pill-badge" style={{ opacity: 0.92 }}>
              {t(UI_TEXT.tapOrDragHint)}
            </div>
          ) : (
            matchedIds.map((id) => {
              const item = roundItems.find((r) => r.id === id)
              if (!item) return null
              return (
                <button
                  key={`done-${id}`}
                  type="button"
                  className="completed-item-card"
                  onClick={() => speak(item.name)}
                >
                  <StickerArt id={item.id} part="full" size={108} />
                  <span className="completed-item-name">{t(item.name)}</span>
                </button>
              )
            })
          )}
        </div>

        {/* Bottom Row: Bottom Halves */}
        <div className="halves-row">
          {bottomPieces.map((item) => {
            const isMatched = matchedIds.includes(item.id)
            const isSelected = selectedPiece?.id === item.id && selectedPiece.part === 'bottom'
            const isDraggingThis = dragState?.itemId === item.id && dragState.part === 'bottom'
            const isHint = showHintId === item.id && !isMatched
            return (
              <button
                key={`bottom-${item.id}`}
                ref={(el) => {
                  if (el) targetRefs.current.set(`bottom-${item.id}`, el)
                }}
                type="button"
                className={`half-piece-btn ${isMatched ? 'matched-placeholder' : ''} ${
                  isSelected ? 'selected' : ''
                } ${isDraggingThis ? 'dragging-source' : ''} ${isHint ? 'hint-glow' : ''}`}
                onPointerDown={(e) => handlePointerDown(e, item, 'bottom')}
                aria-label={`${t(item.name)} (bottom)`}
              >
                <StickerArt id={item.id} part="bottom" size={114} />
              </button>
            )
          })}
        </div>

        {/* Floating dragged sticker */}
        {dragState && (
          <div className="drag-floating-layer" style={{ left: dragState.x, top: dragState.y }}>
            <StickerArt id={dragState.itemId} part={dragState.part} size={126} />
          </div>
        )}
      </main>

      {completedAll && (
        <CelebrationModal onPlayAgain={restartGame} onGoHome={() => navigate('home')} />
      )}
    </div>
  )
}
