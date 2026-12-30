import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Volume2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SORTING_THEMES, type SortItem } from '../data/newGamesData'
import { UI_TEXT } from '../i18n/translations'
import { StickerArt, type ArtId } from '../components/StickerArt'
import { CelebrationModal } from '../components/CelebrationModal'

interface DragState {
  item: SortItem
  x: number
  y: number
}

export const SortingGame: React.FC = () => {
  const { settings, navigate, completeMission, t, speak, playTap, playMatch, playNudge } = useApp()

  const [themeIdx, setThemeIdx] = useState(0)
  const [sortedMap, setSortedMap] = useState<Record<string, ArtId[]>>({})
  const [selectedItem, setSelectedItem] = useState<SortItem | null>(null)
  const [dragState, setDragState] = useState<DragState | null>(null)
  const [hintItemId, setHintItemId] = useState<ArtId | null>(null)
  const [completedAll, setCompletedAll] = useState(false)

  const bucketRefs = useRef<Map<string, HTMLButtonElement>>(new Map())

  const activeTheme = SORTING_THEMES[themeIdx]
  const activeItems = useMemo(() => {
    const count = settings.difficulty === 'easy' ? 6 : activeTheme.items.length
    return activeTheme.items.slice(0, count)
  }, [activeTheme, settings.difficulty])

  const placedIds = useMemo(() => Object.values(sortedMap).flat(), [sortedMap])
  const remainingItems = useMemo(
    () => activeItems.filter((item) => !placedIds.includes(item.id)),
    [activeItems, placedIds]
  )

  useEffect(() => {
    if (!completedAll) {
      const timer = window.setTimeout(() => {
        speak(UI_TEXT.sortingInstruction)
      }, 260)
      return () => window.clearTimeout(timer)
    }
  }, [themeIdx, completedAll, speak])

  useEffect(() => {
    setHintItemId(null)
    if (!settings.hintsEnabled || completedAll || remainingItems.length === 0) return
    const timer = window.setTimeout(() => {
      setHintItemId(remainingItems[0].id)
    }, 6500)
    return () => window.clearTimeout(timer)
  }, [remainingItems, settings.hintsEnabled, completedAll])

  const placeInBucket = (item: SortItem, bucketId: string) => {
    if (placedIds.includes(item.id)) return
    if (item.bucketId === bucketId) {
      playMatch()
      const bucket = activeTheme.buckets.find((b) => b.id === bucketId)
      speak(`${t(item.name)} — ${bucket ? t(bucket.label) : ''}`)
      setSelectedItem(null)
      setHintItemId(null)

      const nextMap = {
        ...sortedMap,
        [bucketId]: [...(sortedMap[bucketId] || []), item.id],
      }
      setSortedMap(nextMap)

      const totalNow = Object.values(nextMap).flat().length
      if (totalNow >= activeItems.length) {
        window.setTimeout(() => {
          completeMission('sorting', 3)
          setCompletedAll(true)
        }, 1000)
      }
    } else {
      playNudge()
      speak(UI_TEXT.tryAgainGentle)
    }
  }

  const handleItemPointerDown = (e: React.PointerEvent<HTMLButtonElement>, item: SortItem) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const startX = e.clientX
    const startY = e.clientY
    let dragged = false

    const onMove = (ev: PointerEvent) => {
      if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 10) {
        dragged = true
        setDragState({ item, x: ev.clientX, y: ev.clientY })
      }
    }

    const onUp = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)

      if (!dragged) {
        setDragState(null)
        playTap()
        speak(item.name)
        setSelectedItem((prev) => (prev?.id === item.id ? null : item))
        return
      }

      setDragState(null)
      for (const bucket of activeTheme.buckets) {
        const el = bucketRefs.current.get(bucket.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (
          ev.clientX >= rect.left - 24 &&
          ev.clientX <= rect.right + 24 &&
          ev.clientY >= rect.top - 24 &&
          ev.clientY <= rect.bottom + 24
        ) {
          placeInBucket(item, bucket.id)
          return
        }
      }
      playNudge()
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  const switchTheme = (idx: number) => {
    playTap()
    setThemeIdx(idx)
    setSortedMap({})
    setSelectedItem(null)
    setCompletedAll(false)
  }

  const handlePlayAgain = () => {
    switchTheme((themeIdx + 1) % SORTING_THEMES.length)
  }

  return (
    <div className="game-screen sorting-screen">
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
            {SORTING_THEMES.map((theme, idx) => (
              <button
                key={theme.id}
                type="button"
                className={`selector-chip ${idx === themeIdx ? 'active' : ''}`}
                onClick={() => switchTheme(idx)}
              >
                {t(theme.title)}
              </button>
            ))}
          </div>
        </div>

        <div className="topbar-right">
          <div className="pill-badge">
            {placedIds.length} / {activeItems.length}
          </div>
          <button
            type="button"
            className="circle-btn teal"
            onClick={() => speak(UI_TEXT.sortingInstruction)}
            aria-label={t(UI_TEXT.listenAgain)}
          >
            <Volume2 size={26} />
          </button>
        </div>
      </header>

      <main className="sorting-stage">
        {/* Two Large Category Baskets */}
        <section className="sorting-buckets">
          {activeTheme.buckets.map((bucket) => {
            const itemsInside = sortedMap[bucket.id] || []
            const isHintTarget =
              (selectedItem && selectedItem.bucketId === bucket.id) ||
              (hintItemId && activeItems.find((i) => i.id === hintItemId)?.bucketId === bucket.id)
            return (
              <button
                key={bucket.id}
                ref={(el) => {
                  if (el) bucketRefs.current.set(bucket.id, el)
                }}
                type="button"
                className={`sort-bucket-card ${isHintTarget ? 'bucket-ready' : ''}`}
                style={{ background: bucket.color, borderColor: bucket.border }}
                onClick={() => {
                  if (selectedItem) {
                    placeInBucket(selectedItem, bucket.id)
                  } else {
                    playTap()
                    speak(bucket.label)
                  }
                }}
              >
                <div className="sort-bucket-header">
                  <StickerArt id={bucket.icon} size={52} />
                  <span className="sort-bucket-title">{t(bucket.label)}</span>
                </div>

                <div className="sort-bucket-items">
                  {itemsInside.map((artId) => (
                    <div key={artId} className="sort-mini-chip">
                      <StickerArt id={artId} size={54} />
                    </div>
                  ))}
                </div>
              </button>
            )
          })}
        </section>

        {/* Bottom Tray of Items to Sort */}
        <section className="shadow-tray" aria-label={t(UI_TEXT.sortingInstruction)}>
          {remainingItems.map((item) => {
            const isSelected = selectedItem?.id === item.id
            const isHint = hintItemId === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`tray-item-btn ${isSelected ? 'selected' : ''} ${
                  isHint ? 'hint-glow' : ''
                }`}
                onPointerDown={(e) => handleItemPointerDown(e, item)}
                aria-label={t(item.name)}
              >
                <StickerArt id={item.id} size={74} />
              </button>
            )
          })}
        </section>

        {dragState && (
          <div className="drag-floating-layer" style={{ left: dragState.x, top: dragState.y }}>
            <StickerArt id={dragState.item.id} size={96} />
          </div>
        )}
      </main>

      {completedAll && (
        <CelebrationModal onPlayAgain={handlePlayAgain} onGoHome={() => navigate('home')} />
      )}
    </div>
  )
}
