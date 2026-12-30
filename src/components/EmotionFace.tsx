import React from 'react'
import type { EmotionId } from '../data/newGamesData'

interface EmotionFaceProps {
  emotion: EmotionId
  size?: number
}

const FACE_COLORS: Record<EmotionId, { skin: string; cheek: string }> = {
  happy: { skin: '#ffe07d', cheek: '#f99aa8' },
  sad: { skin: '#bfe0ff', cheek: '#95c7f2' },
  angry: { skin: '#ffb4aa', cheek: '#f07167' },
  scared: { skin: '#dfd0ff', cheek: '#c3abfa' },
  surprised: { skin: '#ffd4a3', cheek: '#f7a572' },
  calm: { skin: '#b7efd6', cheek: '#8bdcb8' },
}

export const EmotionFace: React.FC<EmotionFaceProps> = ({ emotion, size = 112 }) => {
  const palette = FACE_COLORS[emotion]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className="sticker-svg"
      aria-hidden="true"
    >
      {/* Head */}
      <circle cx="60" cy="60" r="46" fill={palette.skin} stroke="#25364a" strokeWidth="4" />

      {/* Cheeks */}
      <ellipse cx="34" cy="69" rx="7" ry="4.5" fill={palette.cheek} opacity="0.7" />
      <ellipse cx="86" cy="69" rx="7" ry="4.5" fill={palette.cheek} opacity="0.7" />

      {emotion === 'happy' && (
        <g stroke="#25364a" strokeWidth="4" strokeLinecap="round" fill="none">
          {/* Smiling eyes */}
          <path d="M35 50 Q43 40 51 50" />
          <path d="M69 50 Q77 40 85 50" />
          {/* Big warm smile */}
          <path d="M38 72 Q60 94 82 72" fill="#ffffff" />
          <path d="M38 72 Q60 94 82 72 Z" fill="#ff8f99" stroke="#25364a" strokeWidth="3.5" />
        </g>
      )}

      {emotion === 'sad' && (
        <g stroke="#25364a" strokeWidth="4" strokeLinecap="round" fill="none">
          {/* Drooping eyebrows */}
          <path d="M33 41 Q42 38 49 44" strokeWidth="3.5" />
          <path d="M87 41 Q78 38 71 44" strokeWidth="3.5" />
          {/* Eyes */}
          <circle cx="43" cy="54" r="4.5" fill="#25364a" stroke="none" />
          <circle cx="77" cy="54" r="4.5" fill="#25364a" stroke="none" />
          {/* Gentle teardrop */}
          <path d="M84 62 Q89 72 84 76 Q79 72 84 62 Z" fill="#5db4f0" stroke="#2c7ec2" strokeWidth="2" />
          {/* Frown */}
          <path d="M44 82 Q60 70 76 82" />
        </g>
      )}

      {emotion === 'angry' && (
        <g stroke="#25364a" strokeWidth="4" strokeLinecap="round" fill="none">
          {/* Furrowed eyebrows */}
          <path d="M32 40 L51 48" strokeWidth="4.5" />
          <path d="M88 40 L69 48" strokeWidth="4.5" />
          {/* Eyes */}
          <circle cx="43" cy="55" r="4.5" fill="#25364a" stroke="none" />
          <circle cx="77" cy="55" r="4.5" fill="#25364a" stroke="none" />
          {/* Firm frown */}
          <path d="M42 82 Q60 71 78 82" />
        </g>
      )}

      {emotion === 'scared' && (
        <g stroke="#25364a" strokeWidth="4" strokeLinecap="round" fill="none">
          {/* Raised worried brows */}
          <path d="M33 42 Q43 34 51 40" strokeWidth="3.5" />
          <path d="M87 42 Q77 34 69 40" strokeWidth="3.5" />
          {/* Wide eyes */}
          <circle cx="43" cy="55" r="8" fill="#ffffff" strokeWidth="3" />
          <circle cx="43" cy="55" r="3.5" fill="#25364a" stroke="none" />
          <circle cx="77" cy="55" r="8" fill="#ffffff" strokeWidth="3" />
          <circle cx="77" cy="55" r="3.5" fill="#25364a" stroke="none" />
          {/* Wavy worried mouth */}
          <path d="M44 80 Q52 74 60 80 Q68 86 76 80" />
        </g>
      )}

      {emotion === 'surprised' && (
        <g stroke="#25364a" strokeWidth="4" strokeLinecap="round" fill="none">
          {/* High arched eyebrows */}
          <path d="M34 38 Q43 30 52 38" strokeWidth="3.5" />
          <path d="M68 38 Q77 30 86 38" strokeWidth="3.5" />
          {/* Bright wide eyes */}
          <circle cx="43" cy="53" r="6.5" fill="#ffffff" strokeWidth="3" />
          <circle cx="43" cy="53" r="3" fill="#25364a" stroke="none" />
          <circle cx="77" cy="53" r="6.5" fill="#ffffff" strokeWidth="3" />
          <circle cx="77" cy="53" r="3" fill="#25364a" stroke="none" />
          {/* Round 'O' mouth */}
          <ellipse cx="60" cy="79" rx="10" ry="12" fill="#ff8f99" strokeWidth="3.5" />
        </g>
      )}

      {emotion === 'calm' && (
        <g stroke="#25364a" strokeWidth="4" strokeLinecap="round" fill="none">
          {/* Soft peaceful closed eyes */}
          <path d="M35 53 Q43 60 51 53" />
          <path d="M69 53 Q77 60 85 53" />
          {/* Gentle relaxed smile */}
          <path d="M45 76 Q60 85 75 76" />
        </g>
      )}
    </svg>
  )
}
