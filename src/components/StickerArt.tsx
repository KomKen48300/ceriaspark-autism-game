import React from 'react'

export type ArtId =
  | 'truck'
  | 'rocket'
  | 'bus'
  | 'car'
  | 'helicopter'
  | 'plane'
  | 'bicycle'
  | 'ship'
  | 'panda'
  | 'cat'
  | 'elephant'
  | 'owl'
  | 'house'
  | 'tree'
  | 'taxi'
  | 'stopsign'
  | 'streetlamp'
  | 'cloud'
  | 'teapot'
  | 'soap'
  | 'clock'
  | 'toothbrush'
  | 'bed'
  | 'crayon'
  | 'backpack'
  | 'book'
  | 'apple'
  | 'ball'
  | 'firefighter'
  | 'teacher'
  | 'hospital'
  | 'shoes'
  | 'waterbottle'
  | 'banana'
  | 'carrot'
  | 'fish'
  | 'dog'
  | 'star'
  | 'sun'

interface StickerArtProps {
  id: ArtId
  part?: 'full' | 'top' | 'bottom'
  size?: number
  silhouette?: boolean
  className?: string
  mood?: 'normal' | 'happy'
}

function renderArtwork(id: ArtId, mood: 'normal' | 'happy' = 'normal') {
  switch (id) {
    case 'truck':
      return (
        <g>
          {/* Dump bed */}
          <path d="M14 34 L66 34 L64 74 L18 74 Z" fill="#f7c948" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="28" y1="34" x2="28" y2="74" stroke="#d9a120" strokeWidth="3" />
          <line x1="48" y1="34" x2="48" y2="74" stroke="#d9a120" strokeWidth="3" />
          {/* Cab */}
          <path d="M66 42 L94 42 L106 60 L106 78 L66 78 Z" fill="#52b768" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M72 48 L90 48 L98 60 L72 60 Z" fill="#c7eefc" stroke="#2c3e50" strokeWidth="3" strokeLinejoin="round" />
          {/* Chassis */}
          <rect x="14" y="72" width="92" height="12" rx="5" fill="#4f6d8a" stroke="#2c3e50" strokeWidth="3.5" />
          {/* Wheels */}
          <circle cx="34" cy="88" r="13" fill="#2c3e50" />
          <circle cx="34" cy="88" r="6" fill="#e2ecf2" />
          <circle cx="86" cy="88" r="13" fill="#2c3e50" />
          <circle cx="86" cy="88" r="6" fill="#e2ecf2" />
        </g>
      )

    case 'rocket':
      return (
        <g>
          {/* Fins */}
          <path d="M40 66 L20 90 L42 84 Z" fill="#f07167" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M80 66 L100 90 L78 84 Z" fill="#f07167" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Flame */}
          <path d="M48 88 Q60 114 72 88 Q60 98 48 88 Z" fill="#f7b83c" stroke="#e07a22" strokeWidth="2.5" />
          {/* Body */}
          <path d="M60 12 C78 26 82 54 78 86 L42 86 C38 54 42 26 60 12 Z" fill="#4ca1e6" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Nose cone */}
          <path d="M60 12 C69 20 74 30 76 38 L44 38 C46 30 51 20 60 12 Z" fill="#f07167" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Window */}
          <circle cx="60" cy="56" r="12" fill="#e0f7ff" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="56" cy="52" r="3" fill="#ffffff" />
        </g>
      )

    case 'bus':
      return (
        <g>
          <rect x="14" y="24" width="92" height="62" rx="12" fill="#ec5f59" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="14" y="54" width="92" height="7" fill="#ffd166" />
          {/* Upper windows */}
          <rect x="22" y="32" width="16" height="16" rx="4" fill="#d4f1fc" stroke="#2c3e50" strokeWidth="2.8" />
          <rect x="44" y="32" width="16" height="16" rx="4" fill="#d4f1fc" stroke="#2c3e50" strokeWidth="2.8" />
          <rect x="66" y="32" width="16" height="16" rx="4" fill="#d4f1fc" stroke="#2c3e50" strokeWidth="2.8" />
          <rect x="88" y="32" width="12" height="16" rx="4" fill="#d4f1fc" stroke="#2c3e50" strokeWidth="2.8" />
          {/* Lower windows */}
          <rect x="22" y="65" width="18" height="14" rx="3" fill="#d4f1fc" stroke="#2c3e50" strokeWidth="2.8" />
          <rect x="48" y="65" width="22" height="14" rx="3" fill="#d4f1fc" stroke="#2c3e50" strokeWidth="2.8" />
          <rect x="78" y="65" width="20" height="14" rx="3" fill="#d4f1fc" stroke="#2c3e50" strokeWidth="2.8" />
          {/* Wheels */}
          <circle cx="34" cy="90" r="12" fill="#2c3e50" />
          <circle cx="34" cy="90" r="5.5" fill="#e2ecf2" />
          <circle cx="86" cy="90" r="12" fill="#2c3e50" />
          <circle cx="86" cy="90" r="5.5" fill="#e2ecf2" />
        </g>
      )

    case 'car':
      return (
        <g>
          {/* Roof */}
          <path d="M32 54 L44 30 L80 30 L94 54 Z" fill="#f7943c" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M48 36 L60 36 L60 52 L39 52 Z" fill="#d4f1fc" stroke="#2c3e50" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M66 36 L78 36 L86 52 L66 52 Z" fill="#d4f1fc" stroke="#2c3e50" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Body */}
          <rect x="14" y="52" width="92" height="32" rx="12" fill="#f7943c" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="98" cy="64" r="5" fill="#fff2a6" stroke="#2c3e50" strokeWidth="2" />
          {/* Wheels */}
          <circle cx="34" cy="86" r="13" fill="#2c3e50" />
          <circle cx="34" cy="86" r="6" fill="#e2ecf2" />
          <circle cx="86" cy="86" r="13" fill="#2c3e50" />
          <circle cx="86" cy="86" r="6" fill="#e2ecf2" />
        </g>
      )

    case 'helicopter':
      return (
        <g>
          {/* Top rotor */}
          <line x1="22" y1="24" x2="98" y2="24" stroke="#2c3e50" strokeWidth="5" strokeLinecap="round" />
          <rect x="56" y="24" width="8" height="14" fill="#4f6d8a" stroke="#2c3e50" strokeWidth="2.5" />
          {/* Tail */}
          <path d="M40 54 L14 48 L12 36 L22 46 L42 64 Z" fill="#4cb5e6" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Cabin */}
          <ellipse cx="68" cy="58" rx="34" ry="22" fill="#4cb5e6" stroke="#2c3e50" strokeWidth="3.5" />
          <path d="M68 40 C86 40 98 48 99 58 L68 58 Z" fill="#d9f4ff" stroke="#2c3e50" strokeWidth="3" />
          {/* Skids */}
          <line x1="54" y1="80" x2="50" y2="94" stroke="#2c3e50" strokeWidth="4" />
          <line x1="82" y1="80" x2="86" y2="94" stroke="#2c3e50" strokeWidth="4" />
          <path d="M36 94 L100 94 Q106 94 106 88" fill="none" stroke="#2c3e50" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )

    case 'plane':
      return (
        <g>
          {/* Upper Wing */}
          <path d="M44 46 L68 18 L82 22 L68 50 Z" fill="#3a8ad9" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Tail */}
          <path d="M16 56 L12 34 L28 38 L34 56 Z" fill="#f07167" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Fuselage */}
          <ellipse cx="62" cy="60" rx="46" ry="15" fill="#5db4f0" stroke="#2c3e50" strokeWidth="3.5" />
          {/* Windows */}
          <circle cx="52" cy="57" r="4.5" fill="#e6f8ff" stroke="#2c3e50" strokeWidth="2" />
          <circle cx="66" cy="57" r="4.5" fill="#e6f8ff" stroke="#2c3e50" strokeWidth="2" />
          <circle cx="80" cy="57" r="4.5" fill="#e6f8ff" stroke="#2c3e50" strokeWidth="2" />
          {/* Lower Wing */}
          <path d="M48 68 L64 98 L78 94 L68 68 Z" fill="#3a8ad9" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
        </g>
      )

    case 'bicycle':
      return (
        <g>
          {/* Wheels */}
          <circle cx="30" cy="82" r="20" fill="none" stroke="#2c3e50" strokeWidth="5" />
          <circle cx="30" cy="82" r="5" fill="#f07167" />
          <circle cx="90" cy="82" r="20" fill="none" stroke="#2c3e50" strokeWidth="5" />
          <circle cx="90" cy="82" r="5" fill="#f07167" />
          {/* Frame */}
          <path d="M30 82 L56 82 L76 48 L44 48 Z" fill="none" stroke="#ec5f59" strokeWidth="5" strokeLinejoin="round" />
          <line x1="56" y1="82" x2="44" y2="38" stroke="#ec5f59" strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="82" x2="74" y2="34" stroke="#ec5f59" strokeWidth="5" strokeLinecap="round" />
          {/* Seat & Handlebar */}
          <path d="M34 36 L54 36" stroke="#2c3e50" strokeWidth="6" strokeLinecap="round" />
          <path d="M68 32 L84 32 Q90 32 90 38" fill="none" stroke="#2c3e50" strokeWidth="5" strokeLinecap="round" />
        </g>
      )

    case 'ship':
      return (
        <g>
          {/* Funnel */}
          <rect x="44" y="20" width="16" height="24" rx="3" fill="#ec5f59" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="44" y="26" width="16" height="6" fill="#ffd166" />
          {/* Cabin */}
          <rect x="30" y="40" width="58" height="22" rx="6" fill="#ffffff" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="44" cy="51" r="4.5" fill="#6cc8f5" stroke="#2c3e50" strokeWidth="2" />
          <circle cx="59" cy="51" r="4.5" fill="#6cc8f5" stroke="#2c3e50" strokeWidth="2" />
          <circle cx="74" cy="51" r="4.5" fill="#6cc8f5" stroke="#2c3e50" strokeWidth="2" />
          {/* Hull */}
          <path d="M14 62 L106 62 L94 90 L26 90 Z" fill="#3a8ad9" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Water wave */}
          <path d="M12 96 Q28 88 44 96 T76 96 T108 96" fill="none" stroke="#62c6f2" strokeWidth="5" strokeLinecap="round" />
        </g>
      )

    case 'panda':
      return (
        <g>
          {/* Ears */}
          <circle cx="34" cy="30" r="13" fill="#2b3440" />
          <circle cx="86" cy="30" r="13" fill="#2b3440" />
          {/* Body */}
          <ellipse cx="60" cy="88" rx="28" ry="22" fill="#ffffff" stroke="#2b3440" strokeWidth="3.5" />
          <path d="M34 80 Q60 92 86 80 L84 94 Q60 100 36 94 Z" fill="#2b3440" />
          {/* Arms */}
          <ellipse cx="32" cy="82" rx="10" ry="15" transform="rotate(24 32 82)" fill="#2b3440" />
          <ellipse cx="88" cy="82" rx="10" ry="15" transform="rotate(-24 88 82)" fill="#2b3440" />
          {/* Head */}
          <ellipse cx="60" cy="52" rx="34" ry="28" fill="#ffffff" stroke="#2b3440" strokeWidth="3.5" />
          {/* Eye patches */}
          <ellipse cx="46" cy="50" rx="10" ry="12" transform="rotate(14 46 50)" fill="#2b3440" />
          <ellipse cx="74" cy="50" rx="10" ry="12" transform="rotate(-14 74 50)" fill="#2b3440" />
          {/* Eyes */}
          {mood === 'happy' ? (
            <>
              <path d="M41 49 Q46 43 51 49" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              <path d="M69 49 Q74 43 79 49" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="47" cy="49" r="3.5" fill="#ffffff" />
              <circle cx="73" cy="49" r="3.5" fill="#ffffff" />
            </>
          )}
          {/* Cheeks & Smile */}
          <ellipse cx="36" cy="60" rx="5.5" ry="3.5" fill="#f9a7b5" />
          <ellipse cx="84" cy="60" rx="5.5" ry="3.5" fill="#f9a7b5" />
          <ellipse cx="60" cy="58" rx="5" ry="3.5" fill="#2b3440" />
          <path d="M52 64 Q60 72 68 64" fill="none" stroke="#2b3440" strokeWidth="3" strokeLinecap="round" />
        </g>
      )

    case 'cat':
      return (
        <g>
          {/* Tail */}
          <path d="M84 90 Q108 82 102 62" fill="none" stroke="#f59e4b" strokeWidth="9" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="60" cy="86" rx="26" ry="22" fill="#f59e4b" stroke="#2c3e50" strokeWidth="3.5" />
          <ellipse cx="60" cy="88" rx="14" ry="14" fill="#ffe7c2" />
          {/* Ears */}
          <path d="M32 42 L28 16 L50 30 Z" fill="#f59e4b" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M88 42 L92 16 L70 30 Z" fill="#f59e4b" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Head */}
          <ellipse cx="60" cy="48" rx="30" ry="24" fill="#f59e4b" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="48" cy="46" r="4" fill="#2c3e50" />
          <circle cx="72" cy="46" r="4" fill="#2c3e50" />
          <polygon points="56,52 64,52 60,57" fill="#ec6f78" />
          <path d="M52 60 Q60 66 68 60" fill="none" stroke="#2c3e50" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="22" y1="50" x2="36" y2="52" stroke="#2c3e50" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="22" y1="58" x2="36" y2="57" stroke="#2c3e50" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="98" y1="50" x2="84" y2="52" stroke="#2c3e50" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="98" y1="58" x2="84" y2="57" stroke="#2c3e50" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )

    case 'elephant':
      return (
        <g>
          {/* Ears */}
          <ellipse cx="26" cy="50" rx="18" ry="24" fill="#8cbde3" stroke="#2c3e50" strokeWidth="3.5" />
          <ellipse cx="94" cy="50" rx="18" ry="24" fill="#8cbde3" stroke="#2c3e50" strokeWidth="3.5" />
          {/* Body & Legs */}
          <rect x="34" y="68" width="52" height="36" rx="16" fill="#9bc9eb" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="38" y="88" width="14" height="18" rx="6" fill="#9bc9eb" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="68" y="88" width="14" height="18" rx="6" fill="#9bc9eb" stroke="#2c3e50" strokeWidth="3.5" />
          {/* Head */}
          <circle cx="60" cy="48" r="26" fill="#9bc9eb" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="49" cy="44" r="3.8" fill="#2c3e50" />
          <circle cx="71" cy="44" r="3.8" fill="#2c3e50" />
          {/* Trunk */}
          <path d="M54 54 Q56 80 70 76" fill="none" stroke="#8cbde3" strokeWidth="11" strokeLinecap="round" />
          <path d="M54 54 Q56 80 70 76" fill="none" stroke="#2c3e50" strokeWidth="3" strokeLinecap="round" />
        </g>
      )

    case 'owl':
      return (
        <g>
          <ellipse cx="60" cy="64" rx="32" ry="38" fill="#b3825c" stroke="#2c3e50" strokeWidth="3.5" />
          {/* Ear tufts */}
          <polygon points="34,34 26,18 46,26" fill="#946542" stroke="#2c3e50" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="86,34 94,18 74,26" fill="#946542" stroke="#2c3e50" strokeWidth="3" strokeLinejoin="round" />
          {/* Belly */}
          <ellipse cx="60" cy="78" rx="20" ry="20" fill="#f7e7cf" />
          {/* Big eyes */}
          <circle cx="46" cy="48" r="13" fill="#ffffff" stroke="#2c3e50" strokeWidth="3" />
          <circle cx="74" cy="48" r="13" fill="#ffffff" stroke="#2c3e50" strokeWidth="3" />
          <circle cx="46" cy="48" r="5" fill="#2c3e50" />
          <circle cx="74" cy="48" r="5" fill="#2c3e50" />
          {/* Beak */}
          <polygon points="54,54 66,54 60,64" fill="#f7b83c" stroke="#2c3e50" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Feet */}
          <path d="M44 102 L44 108 M50 102 L50 108 M70 102 L70 108 M76 102 L76 108" stroke="#f7b83c" strokeWidth="4" strokeLinecap="round" />
        </g>
      )

    case 'house':
      return (
        <g>
          <polygon points="14,56 60,18 106,56" fill="#ec685e" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="24" y="54" width="72" height="50" rx="4" fill="#ffe082" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="50" y="72" width="20" height="32" rx="4" fill="#a86d46" stroke="#2c3e50" strokeWidth="3" />
          <rect x="31" y="64" width="14" height="14" rx="3" fill="#c7eefc" stroke="#2c3e50" strokeWidth="2.8" />
          <rect x="75" y="64" width="14" height="14" rx="3" fill="#c7eefc" stroke="#2c3e50" strokeWidth="2.8" />
        </g>
      )

    case 'tree':
      return (
        <g>
          <rect x="51" y="66" width="18" height="40" rx="4" fill="#9c6b45" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="60" cy="42" r="24" fill="#5ec269" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="38" cy="54" r="18" fill="#5ec269" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="82" cy="54" r="18" fill="#5ec269" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="60" cy="50" r="20" fill="#70d17b" />
        </g>
      )

    case 'taxi':
      return (
        <g>
          <rect x="50" y="22" width="20" height="10" rx="3" fill="#2c3e50" />
          <path d="M30 54 L42 32 L78 32 L92 54 Z" fill="#ffd23f" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="14" y="52" width="92" height="32" rx="12" fill="#ffd23f" stroke="#2c3e50" strokeWidth="3.5" />
          <path d="M46 38 L74 38 L82 52 L38 52 Z" fill="#d9f4ff" stroke="#2c3e50" strokeWidth="2.8" />
          <rect x="26" y="65" width="10" height="6" fill="#2c3e50" />
          <rect x="46" y="65" width="10" height="6" fill="#2c3e50" />
          <rect x="66" y="65" width="10" height="6" fill="#2c3e50" />
          <rect x="86" y="65" width="10" height="6" fill="#2c3e50" />
          <circle cx="34" cy="86" r="13" fill="#2c3e50" />
          <circle cx="34" cy="86" r="5.5" fill="#e2ecf2" />
          <circle cx="86" cy="86" r="13" fill="#2c3e50" />
          <circle cx="86" cy="86" r="5.5" fill="#e2ecf2" />
        </g>
      )

    case 'stopsign':
      return (
        <g>
          <rect x="56" y="64" width="8" height="44" rx="3" fill="#8b9aa8" stroke="#2c3e50" strokeWidth="3" />
          <polygon
            points="44,18 76,18 96,38 96,60 76,80 44,80 24,60 24,38"
            fill="#e84c4c"
            stroke="#2c3e50"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <text
            x="60"
            y="55"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Fredoka, sans-serif"
            fontWeight="700"
            fontSize="19"
          >
            STOP
          </text>
        </g>
      )

    case 'streetlamp':
      return (
        <g>
          <rect x="55" y="42" width="10" height="64" rx="4" fill="#4f6173" stroke="#2c3e50" strokeWidth="3" />
          <rect x="42" y="98" width="36" height="10" rx="4" fill="#4f6173" stroke="#2c3e50" strokeWidth="3" />
          <path d="M40 42 L80 42 L72 22 L48 22 Z" fill="#fff099" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M36 22 L84 22 L60 10 Z" fill="#3a4c5e" stroke="#2c3e50" strokeWidth="3" strokeLinejoin="round" />
        </g>
      )

    case 'cloud':
      return (
        <g>
          <path
            d="M28 80 H92 C102 80 108 72 108 62 C108 53 101 46 92 46 C90 32 78 22 64 22 C52 22 42 30 38 41 C26 42 16 51 16 63 C16 73 21 80 28 80 Z"
            fill="#ffffff"
            stroke="#5998c5"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="58" r="3" fill="#2c3e50" />
          <circle cx="70" cy="58" r="3" fill="#2c3e50" />
          <path d="M54 66 Q60 72 66 66" fill="none" stroke="#2c3e50" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )

    case 'teapot':
      return (
        <g>
          {/* Spout */}
          <path d="M30 62 Q12 52 16 38 L26 44 Q24 52 34 54 Z" fill="#a26ce0" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Handle */}
          <path d="M84 50 C106 50 106 82 82 82" fill="none" stroke="#a26ce0" strokeWidth="8" strokeLinecap="round" />
          <path d="M84 50 C106 50 106 82 82 82" fill="none" stroke="#2c3e50" strokeWidth="3" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="58" cy="68" rx="30" ry="26" fill="#a26ce0" stroke="#2c3e50" strokeWidth="3.5" />
          {/* Lid */}
          <ellipse cx="58" cy="42" rx="18" ry="7" fill="#c39bf2" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="58" cy="32" r="6" fill="#ffd166" stroke="#2c3e50" strokeWidth="3" />
        </g>
      )

    case 'soap':
      return (
        <g>
          <rect x="20" y="44" width="76" height="46" rx="20" fill="#f7a063" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="32" y="54" width="52" height="26" rx="12" fill="#ffc294" stroke="#d97b3b" strokeWidth="2.5" />
          {/* Bubbles */}
          <circle cx="30" cy="34" r="10" fill="#dff7ff" stroke="#5bb4e5" strokeWidth="3" />
          <circle cx="88" cy="38" r="12" fill="#dff7ff" stroke="#5bb4e5" strokeWidth="3" />
          <circle cx="98" cy="58" r="7" fill="#dff7ff" stroke="#5bb4e5" strokeWidth="2.5" />
          <circle cx="48" cy="24" r="6" fill="#dff7ff" stroke="#5bb4e5" strokeWidth="2.5" />
        </g>
      )

    case 'clock':
      return (
        <g>
          {/* Bells */}
          <circle cx="32" cy="28" r="12" fill="#f7b83c" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="88" cy="28" r="12" fill="#f7b83c" stroke="#2c3e50" strokeWidth="3.5" />
          {/* Feet */}
          <line x1="36" y1="92" x2="28" y2="104" stroke="#2c3e50" strokeWidth="6" strokeLinecap="round" />
          <line x1="84" y1="92" x2="92" y2="104" stroke="#2c3e50" strokeWidth="6" strokeLinecap="round" />
          {/* Face */}
          <circle cx="60" cy="64" r="36" fill="#63d1b7" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="60" cy="64" r="28" fill="#ffffff" stroke="#2c3e50" strokeWidth="3" />
          <line x1="60" y1="64" x2="60" y2="44" stroke="#2c3e50" strokeWidth="4" strokeLinecap="round" />
          <line x1="60" y1="64" x2="76" y2="64" stroke="#ec5f59" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="64" r="4" fill="#2c3e50" />
        </g>
      )

    case 'toothbrush':
      return (
        <g>
          <path d="M18 90 L86 32" stroke="#46a8e8" strokeWidth="12" strokeLinecap="round" />
          <path d="M18 90 L86 32" stroke="#2c3e50" strokeWidth="3" strokeLinecap="round" />
          {/* Bristles */}
          <rect x="74" y="20" width="24" height="14" rx="4" transform="rotate(-40 86 27)" fill="#ffffff" stroke="#2c3e50" strokeWidth="3" />
          {/* Toothpaste swirl */}
          <path d="M74 22 Q84 12 96 20" fill="none" stroke="#62d9b8" strokeWidth="7" strokeLinecap="round" />
        </g>
      )

    case 'bed':
      return (
        <g>
          {/* Headboard */}
          <rect x="14" y="34" width="14" height="62" rx="5" fill="#b3784a" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="94" y="54" width="12" height="42" rx="5" fill="#b3784a" stroke="#2c3e50" strokeWidth="3.5" />
          {/* Pillow */}
          <rect x="28" y="48" width="22" height="16" rx="7" fill="#ffffff" stroke="#2c3e50" strokeWidth="3" />
          {/* Blanket */}
          <rect x="28" y="58" width="66" height="24" rx="8" fill="#f2899e" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="24" y="76" width="76" height="12" rx="4" fill="#b3784a" stroke="#2c3e50" strokeWidth="3.5" />
        </g>
      )

    case 'crayon':
      return (
        <g>
          <g transform="rotate(-35 60 60)">
            <rect x="46" y="32" width="28" height="68" rx="4" fill="#ff7d6b" stroke="#2c3e50" strokeWidth="3.5" />
            <polygon points="46,32 74,32 60,10" fill="#ff7d6b" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
            <rect x="46" y="46" width="28" height="10" fill="#2c3e50" />
            <rect x="46" y="78" width="28" height="10" fill="#2c3e50" />
          </g>
        </g>
      )

    case 'backpack':
      return (
        <g>
          <path d="M46 26 C46 14 74 14 74 26" fill="none" stroke="#2c3e50" strokeWidth="6" strokeLinecap="round" />
          <rect x="26" y="28" width="68" height="74" rx="22" fill="#f06e63" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="36" y="58" width="48" height="32" rx="10" fill="#ffd166" stroke="#2c3e50" strokeWidth="3" />
          <line x1="44" y1="68" x2="76" y2="68" stroke="#2c3e50" strokeWidth="3" strokeLinecap="round" />
        </g>
      )

    case 'book':
      return (
        <g>
          <path d="M16 32 Q38 24 60 36 L60 92 Q38 82 16 90 Z" fill="#fffdf5" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M104 32 Q82 24 60 36 L60 92 Q82 82 104 90 Z" fill="#fffdf5" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M12 36 L16 36 L16 94 L60 96 L104 94 L104 36 L108 36 L108 98 L60 102 L12 98 Z" fill="#4696e5" stroke="#2c3e50" strokeWidth="2.5" />
          <line x1="26" y1="48" x2="50" y2="50" stroke="#7c98b3" strokeWidth="3" strokeLinecap="round" />
          <line x1="26" y1="62" x2="50" y2="64" stroke="#7c98b3" strokeWidth="3" strokeLinecap="round" />
          <line x1="70" y1="50" x2="94" y2="48" stroke="#7c98b3" strokeWidth="3" strokeLinecap="round" />
          <line x1="70" y1="64" x2="94" y2="62" stroke="#7c98b3" strokeWidth="3" strokeLinecap="round" />
        </g>
      )

    case 'apple':
      return (
        <g>
          <path d="M60 34 Q62 18 70 16" fill="none" stroke="#85583a" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="76" cy="24" rx="12" ry="6" transform="rotate(-24 76 24)" fill="#62be65" stroke="#2c3e50" strokeWidth="2.5" />
          <path
            d="M60 36 C44 26 22 40 24 66 C26 90 44 104 60 98 C76 104 94 90 96 66 C98 40 76 26 60 36 Z"
            fill="#ef5b5b"
            stroke="#2c3e50"
            strokeWidth="3.5"
          />
          <ellipse cx="42" cy="54" rx="5" ry="10" transform="rotate(18 42 54)" fill="rgba(255,255,255,0.45)" />
        </g>
      )

    case 'ball':
      return (
        <g>
          <circle cx="60" cy="60" r="40" fill="#ffd166" stroke="#2c3e50" strokeWidth="3.5" />
          <path d="M40 24 Q60 60 40 96" fill="none" stroke="#ec5f59" strokeWidth="14" />
          <path d="M80 24 Q60 60 80 96" fill="none" stroke="#4696e5" strokeWidth="14" />
          <circle cx="60" cy="60" r="40" fill="none" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="60" cy="60" r="10" fill="#ffffff" stroke="#2c3e50" strokeWidth="3" />
        </g>
      )

    case 'firefighter':
      return (
        <g>
          {/* Helmet */}
          <path d="M24 58 C24 28 96 28 96 58 Z" fill="#ec4f47" stroke="#2c3e50" strokeWidth="3.5" />
          <path d="M14 58 L106 58 L98 68 L22 68 Z" fill="#d43c35" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,34 68,48 52,48" fill="#ffd166" stroke="#2c3e50" strokeWidth="2.5" />
          {/* Friendly Face */}
          <circle cx="60" cy="80" r="18" fill="#ffdfc4" stroke="#2c3e50" strokeWidth="3" />
          <circle cx="53" cy="78" r="2.8" fill="#2c3e50" />
          <circle cx="67" cy="78" r="2.8" fill="#2c3e50" />
          <path d="M54 86 Q60 91 66 86" fill="none" stroke="#2c3e50" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )

    case 'teacher':
      return (
        <g>
          {/* Chalkboard behind */}
          <rect x="16" y="18" width="88" height="46" rx="6" fill="#3a8a63" stroke="#9e6d43" strokeWidth="5" />
          <text x="60" y="47" textAnchor="middle" fill="#ffffff" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="20">
            A B C
          </text>
          {/* Friendly Teacher */}
          <circle cx="60" cy="76" r="16" fill="#ffdfc4" stroke="#2c3e50" strokeWidth="3" />
          <path d="M44 74 C44 58 76 58 76 74" fill="#4f3b31" />
          <circle cx="54" cy="76" r="2.5" fill="#2c3e50" />
          <circle cx="66" cy="76" r="2.5" fill="#2c3e50" />
          <path d="M55 83 Q60 88 65 83" fill="none" stroke="#2c3e50" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M36 104 C38 92 82 92 84 104 Z" fill="#5da9e9" stroke="#2c3e50" strokeWidth="3" />
        </g>
      )

    case 'hospital':
      return (
        <g>
          <rect x="20" y="28" width="80" height="76" rx="8" fill="#ffffff" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="44" y="16" width="32" height="16" rx="4" fill="#e8f5ff" stroke="#2c3e50" strokeWidth="3" />
          {/* Red Cross */}
          <rect x="55" y="38" width="10" height="26" rx="2" fill="#ec5353" />
          <rect x="47" y="46" width="26" height="10" rx="2" fill="#ec5353" />
          {/* Door */}
          <rect x="48" y="76" width="24" height="28" rx="4" fill="#82cdf2" stroke="#2c3e50" strokeWidth="3" />
        </g>
      )

    case 'shoes':
      return (
        <g>
          {/* Left Shoe */}
          <path d="M16 74 C16 54 34 46 46 56 L56 76 L56 84 L16 84 Z" fill="#f07298" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="16" y="80" width="40" height="8" rx="4" fill="#ffffff" stroke="#2c3e50" strokeWidth="3" />
          {/* Right Shoe */}
          <path d="M64 74 C64 54 82 46 94 56 L104 76 L104 84 L64 84 Z" fill="#f07298" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="64" y="80" width="40" height="8" rx="4" fill="#ffffff" stroke="#2c3e50" strokeWidth="3" />
          {/* Laces */}
          <line x1="36" y1="62" x2="46" y2="62" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="84" y1="62" x2="94" y2="62" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )

    case 'waterbottle':
      return (
        <g>
          <rect x="48" y="14" width="24" height="14" rx="4" fill="#f7b83c" stroke="#2c3e50" strokeWidth="3" />
          <rect x="38" y="28" width="44" height="74" rx="14" fill="#52b2e8" stroke="#2c3e50" strokeWidth="3.5" />
          <rect x="44" y="48" width="32" height="24" rx="6" fill="#d9f3ff" />
        </g>
      )

    case 'banana':
      return (
        <g>
          <path
            d="M28 84 C54 102 96 76 94 28 C88 22 82 24 80 30 C76 62 50 76 28 74 C22 74 22 80 28 84 Z"
            fill="#ffe05d"
            stroke="#2c3e50"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M84 26 L92 18" stroke="#85583a" strokeWidth="5" strokeLinecap="round" />
        </g>
      )

    case 'carrot':
      return (
        <g>
          <path d="M68 34 Q82 14 96 22" fill="none" stroke="#58b962" strokeWidth="7" strokeLinecap="round" />
          <path d="M64 36 Q66 12 78 14" fill="none" stroke="#459e4f" strokeWidth="7" strokeLinecap="round" />
          <path d="M72 40 Q94 34 100 44" fill="none" stroke="#58b962" strokeWidth="7" strokeLinecap="round" />
          <path
            d="M52 34 C66 26 84 44 76 58 L32 98 C24 104 16 96 22 88 Z"
            fill="#f78b36"
            stroke="#2c3e50"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <line x1="48" y1="52" x2="60" y2="62" stroke="#d46b1c" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="36" y1="68" x2="46" y2="76" stroke="#d46b1c" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )

    case 'fish':
      return (
        <g>
          <polygon points="84,60 108,36 108,84" fill="#46a8e8" stroke="#2c3e50" strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="56" cy="60" rx="36" ry="26" fill="#5cc2f2" stroke="#2c3e50" strokeWidth="3.5" />
          <path d="M46 35 Q60 18 72 36" fill="#ffd166" stroke="#2c3e50" strokeWidth="3" />
          <circle cx="38" cy="54" r="5" fill="#ffffff" stroke="#2c3e50" strokeWidth="2.5" />
          <circle cx="37" cy="54" r="2.2" fill="#2c3e50" />
          <path d="M24 66 Q32 72 40 66" fill="none" stroke="#2c3e50" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )

    case 'dog':
      return (
        <g>
          {/* Ears */}
          <ellipse cx="26" cy="54" rx="12" ry="22" transform="rotate(14 26 54)" fill="#a87046" stroke="#2c3e50" strokeWidth="3.5" />
          <ellipse cx="94" cy="54" rx="12" ry="22" transform="rotate(-14 94 54)" fill="#a87046" stroke="#2c3e50" strokeWidth="3.5" />
          {/* Body */}
          <ellipse cx="60" cy="88" rx="26" ry="20" fill="#d9a16c" stroke="#2c3e50" strokeWidth="3.5" />
          {/* Head */}
          <circle cx="60" cy="52" r="28" fill="#d9a16c" stroke="#2c3e50" strokeWidth="3.5" />
          <ellipse cx="60" cy="62" rx="15" ry="11" fill="#f7e2c6" />
          <circle cx="48" cy="48" r="4" fill="#2c3e50" />
          <circle cx="72" cy="48" r="4" fill="#2c3e50" />
          <ellipse cx="60" cy="58" rx="6" ry="4.5" fill="#2c3e50" />
          <path d="M52 66 Q60 72 68 66" fill="none" stroke="#2c3e50" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )

    case 'star':
      return (
        <g>
          <polygon
            points="60,14 73,42 104,46 81,67 87,98 60,83 33,98 39,67 16,46 47,42"
            fill="#ffd659"
            stroke="#2c3e50"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="51" cy="58" r="3.5" fill="#2c3e50" />
          <circle cx="69" cy="58" r="3.5" fill="#2c3e50" />
          <path d="M53 68 Q60 74 67 68" fill="none" stroke="#2c3e50" strokeWidth="3" strokeLinecap="round" />
        </g>
      )

    case 'sun':
      return (
        <g>
          <g stroke="#f7a828" strokeWidth="6" strokeLinecap="round">
            <line x1="60" y1="10" x2="60" y2="22" />
            <line x1="60" y1="98" x2="60" y2="110" />
            <line x1="10" y1="60" x2="22" y2="60" />
            <line x1="98" y1="60" x2="110" y2="60" />
            <line x1="25" y1="25" x2="34" y2="34" />
            <line x1="86" y1="86" x2="95" y2="95" />
            <line x1="95" y1="25" x2="86" y2="34" />
            <line x1="34" y1="86" x2="25" y2="95" />
          </g>
          <circle cx="60" cy="60" r="28" fill="#ffda59" stroke="#2c3e50" strokeWidth="3.5" />
          <circle cx="51" cy="57" r="3.2" fill="#2c3e50" />
          <circle cx="69" cy="57" r="3.2" fill="#2c3e50" />
          <path d="M52 67 Q60 74 68 67" fill="none" stroke="#2c3e50" strokeWidth="3" strokeLinecap="round" />
        </g>
      )
  }
}

export const StickerArt: React.FC<StickerArtProps> = ({
  id,
  part = 'full',
  size = 96,
  silhouette = false,
  className = '',
  mood = 'normal',
}) => {
  const viewBox =
    part === 'top' ? '0 0 120 60' : part === 'bottom' ? '0 60 120 60' : '0 0 120 120'
  const height = part === 'full' ? size : Math.round(size / 2)

  return (
    <svg
      width={size}
      height={height}
      viewBox={viewBox}
      className={`${silhouette ? 'silhouette-svg' : 'sticker-svg'} ${className}`}
      aria-hidden="true"
    >
      {renderArtwork(id, mood)}
    </svg>
  )
}
