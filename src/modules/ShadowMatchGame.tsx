import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Volume2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SHADOW_SCENES, type ShadowSlotItem } from '../data/gameData'
import { UI_TEXT } from '../i18n/translations'
import { StickerArt, type ArtId } from '../components/StickerArt'
import { CelebrationModal } from '../components/CelebrationModal'

interface DragItem {
  id: ArtId
  x: number
  y: number
}

export const ShadowMatchGame: React.FC = () => {
  const { settings, navigate, completeMission, t, speak, playTap, playMatch, playNudge } = useApp()

  const [sceneIdx, setSceneIdx] = useState(0)
  const [placedIds, setPlacedIds] = useState<ArtId[]>([])
  const [selectedId, setSelectedId] = useState<ArtId | null>(null)
  const [dragItem, setDragItem] = useState<DragItem | null>(null)
  const [hintId, setHintId] = useState<ArtId | null>(null)
  const [completedAll, setCompletedAll] = useState(false)

  const slotRefs = useRef<Map<ArtId, HTMLButtonElement>>(new Map())
  const activeScene = SHADOW_SCENES[sceneIdx]

  const sceneItems: ShadowSlotItem[] = useMemo(() => {
    const maxItems = settings.difficulty === 'easy' ? 4 : activeScene.items.length
    return activeScene.items.slice(0, maxItems)
  }, [activeScene, settings.difficulty])

  // Speak instruction on scene start
  useEffect(() => {
    if (!completedAll) {
      const timer = window.setTimeout(() => {
        speak(UI_TEXT.shadowInstruction)
      }, 260)
      return () => window.clearTimeout(timer)
    }
  }, [sceneIdx, completedAll, speak])

  // Gentle visual hint after 6s
  useEffect(() => {
    setHintId(null)
    if (!settings.hintsEnabled || completedAll) return
    const nextUnplaced = sceneItems.find((i) => !placedIds.includes(i.id))
    if (!nextUnplaced) return
    const timer = window.setTimeout(() => setHintId(nextUnplaced.id), 6000)
    return () => window.clearTimeout(timer)
  }, [placedIds, sceneItems, settings.hintsEnabled, completedAll])

  const markPlaced = (item: ShadowSlotItem) => {
    if (placedIds.includes(item.id)) return
    playMatch()
    speak(item.name)
    setSelectedId(null)
    setHintId(null)

    const updated = [...placedIds, item.id]
    setPlacedIds(updated)

    if (updated.length === sceneItems.length) {
      window.setTimeout(() => {
        completeMission('shadow', 3)
        setCompletedAll(true)
      }, 1100)
    }
  }

  const handleTrayPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    item: ShadowSlotItem
  ) => {
    if (placedIds.includes(item.id)) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const startX = e.clientX
    const startY = e.clientY
    let dragged = false

    const onMove = (ev: PointerEvent) => {
      if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 10) {
        dragged = true
        setDragItem({ id: item.id, x: ev.clientX, y: ev.clientY })
      }
    }

    const onUp = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)

      if (!dragged) {
        setDragItem(null)
        playTap()
        setSelectedId((prev) => (prev === item.id ? null : item.id))
        return
      }

      setDragItem(null)
      const slotEl = slotRefs.current.get(item.id)
      if (slotEl) {
        const rect = slotEl.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        if (Math.hypot(ev.clientX - cx, ev.clientY - cy) <= Math.max(rect.width, rect.height) * 0.9) {
          markPlaced(item)
          return
        }
      }
      playNudge()
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  const handleSlotTap = (item: ShadowSlotItem) => {
    if (placedIds.includes(item.id)) {
      speak(item.name)
      return
    }
    if (!selectedId) return
    if (selectedId === item.id) {
      markPlaced(item)
    } else {
      playNudge()
    }
  }

  const switchScene = (idx: number) => {
    playTap()
    setSceneIdx(idx)
    setPlacedIds([])
    setSelectedId(null)
    setCompletedAll(false)
  }

  const handlePlayAgain = () => {
    const nextIdx = (sceneIdx + 1) % SHADOW_SCENES.length
    switchScene(nextIdx)
  }

  return (
    <div className="game-screen shadow-screen">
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
            {SHADOW_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                className={`selector-chip ${idx === sceneIdx ? 'active' : ''}`}
                onClick={() => switchScene(idx)}
              >
                {t(scene.title)}
              </button>
            ))}
          </div>
        </div>

        <div className="topbar-right">
          <div className="pill-badge">
            {placedIds.length} / {sceneItems.length}
          </div>
          <button
            type="button"
            className="circle-btn teal"
            onClick={() => speak(UI_TEXT.shadowInstruction)}
            aria-label={t(UI_TEXT.listenAgain)}
          >
            <Volume2 size={26} />
          </button>
        </div>
      </header>

      <main className="shadow-stage">
        <div className={`shadow-scene-box ${activeScene.cssClass}`}>
          {sceneItems.map((item) => {
            const isPlaced = placedIds.includes(item.id)
            const isHint = hintId === item.id && !isPlaced
            const isTargetSelected = selectedId === item.id && !isPlaced
            return (
              <button
                key={item.id}
                ref={(el) => {
                  if (el) slotRefs.current.set(item.id, el)
                }}
                type="button"
                className={`shadow-slot ${isHint ? 'hint-glow' : ''} ${
                  isTargetSelected ? 'target-highlight' : ''
                }`}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                onClick={() => handleSlotTap(item)}
                aria-label={t(item.name)}
              >
                <StickerArt id={item.id} size={item.size || 94} silhouette={!isPlaced} />
              </button>
            )
          })}
        </div>

        <div className="shadow-tray" aria-label={t(UI_TEXT.shadowInstruction)}>
          {sceneItems.map((item) => {
            const isPlaced = placedIds.includes(item.id)
            const isSelected = selectedId === item.id
            const isHint = hintId === item.id && !isPlaced
            return (
              <button
                key={`tray-${item.id}`}
                type="button"
                className={`tray-item-btn ${isPlaced ? 'placed' : ''} ${
                  isSelected ? 'selected' : ''
                } ${isHint ? 'hint-glow' : ''}`}
                onPointerDown={(e) => handleTrayPointerDown(e, item)}
                aria-label={t(item.name)}
              >
                <StickerArt id={item.id} size={76} />
              </button>
            )
          })}
        </div>

        {dragItem && (
          <div className="drag-floating-layer" style={{ left: dragItem.x, top: dragItem.y }}>
            <StickerArt id={dragItem.id} size={102} />
          </div>
        )}
      </main>

      {completedAll && (
        <CelebrationModal onPlayAgain={handlePlayAgain} onGoHome={() => navigate('home')} />
      )}
    </div>
  )
}
