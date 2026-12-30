import type { ArtId } from '../components/StickerArt'
import type { BilingualText } from '../types'

// ============================================================================
// Module 5: Sorting / Asing & Susun
// ============================================================================

export interface SortBucket {
  id: string
  label: BilingualText
  icon: ArtId
  color: string
  border: string
}

export interface SortItem {
  id: ArtId
  name: BilingualText
  bucketId: string
}

export interface SortTheme {
  id: string
  title: BilingualText
  buckets: [SortBucket, SortBucket]
  items: SortItem[]
}

export const SORTING_THEMES: SortTheme[] = [
  {
    id: 'land-sky',
    title: { ms: 'Darat & Udara', en: 'Land & Sky' },
    buckets: [
      {
        id: 'land',
        label: { ms: 'Di Darat', en: 'On Land' },
        icon: 'car',
        color: '#e5f5d8',
        border: '#6ec46b',
      },
      {
        id: 'sky',
        label: { ms: 'Di Udara', en: 'In the Sky' },
        icon: 'cloud',
        color: '#dcf2ff',
        border: '#55acee',
      },
    ],
    items: [
      { id: 'car', name: { ms: 'Kereta', en: 'Car' }, bucketId: 'land' },
      { id: 'plane', name: { ms: 'Kapal Terbang', en: 'Plane' }, bucketId: 'sky' },
      { id: 'bus', name: { ms: 'Bas', en: 'Bus' }, bucketId: 'land' },
      { id: 'helicopter', name: { ms: 'Helikopter', en: 'Helicopter' }, bucketId: 'sky' },
      { id: 'bicycle', name: { ms: 'Basikal', en: 'Bicycle' }, bucketId: 'land' },
      { id: 'rocket', name: { ms: 'Roket', en: 'Rocket' }, bucketId: 'sky' },
      { id: 'truck', name: { ms: 'Lori', en: 'Truck' }, bucketId: 'land' },
      { id: 'owl', name: { ms: 'Burung Hantu', en: 'Owl' }, bucketId: 'sky' },
    ],
  },
  {
    id: 'animals-food',
    title: { ms: 'Haiwan & Makanan', en: 'Animals & Food' },
    buckets: [
      {
        id: 'animals',
        label: { ms: 'Haiwan', en: 'Animals' },
        icon: 'panda',
        color: '#fff0d6',
        border: '#f0a83c',
      },
      {
        id: 'food',
        label: { ms: 'Makanan', en: 'Food' },
        icon: 'apple',
        color: '#ffe4e6',
        border: '#eb737b',
      },
    ],
    items: [
      { id: 'cat', name: { ms: 'Kucing', en: 'Cat' }, bucketId: 'animals' },
      { id: 'apple', name: { ms: 'Epal', en: 'Apple' }, bucketId: 'food' },
      { id: 'dog', name: { ms: 'Anjing', en: 'Dog' }, bucketId: 'animals' },
      { id: 'banana', name: { ms: 'Pisang', en: 'Banana' }, bucketId: 'food' },
      { id: 'elephant', name: { ms: 'Gajah', en: 'Elephant' }, bucketId: 'animals' },
      { id: 'carrot', name: { ms: 'Lobak Merah', en: 'Carrot' }, bucketId: 'food' },
      { id: 'fish', name: { ms: 'Ikan', en: 'Fish' }, bucketId: 'animals' },
      { id: 'panda', name: { ms: 'Panda', en: 'Panda' }, bucketId: 'animals' },
    ],
  },
  {
    id: 'school-home',
    title: { ms: 'Sekolah & Rumah', en: 'School & Home' },
    buckets: [
      {
        id: 'school',
        label: { ms: 'Ke Sekolah', en: 'For School' },
        icon: 'backpack',
        color: '#e7e2ff',
        border: '#8f7ae6',
      },
      {
        id: 'home',
        label: { ms: 'Di Rumah', en: 'At Home' },
        icon: 'house',
        color: '#dff6f2',
        border: '#3fb8aa',
      },
    ],
    items: [
      { id: 'backpack', name: { ms: 'Beg Sekolah', en: 'Backpack' }, bucketId: 'school' },
      { id: 'bed', name: { ms: 'Katil', en: 'Bed' }, bucketId: 'home' },
      { id: 'book', name: { ms: 'Buku', en: 'Book' }, bucketId: 'school' },
      { id: 'teapot', name: { ms: 'Teko', en: 'Teapot' }, bucketId: 'home' },
      { id: 'crayon', name: { ms: 'Krayon', en: 'Crayon' }, bucketId: 'school' },
      { id: 'toothbrush', name: { ms: 'Berus Gigi', en: 'Toothbrush' }, bucketId: 'home' },
      { id: 'teacher', name: { ms: 'Cikgu', en: 'Teacher' }, bucketId: 'school' },
      { id: 'soap', name: { ms: 'Sabun', en: 'Soap' }, bucketId: 'home' },
    ],
  },
]

// ============================================================================
// Module 6: Emotion Explorer / Kenal Emosi (Ages 5-7 Mild Autism)
// ============================================================================

export type EmotionId = 'happy' | 'sad' | 'angry' | 'scared' | 'surprised' | 'calm'

export interface EmotionInfo {
  id: EmotionId
  label: BilingualText
  bg: string
  tip: BilingualText
}

export const EMOTIONS: Record<EmotionId, EmotionInfo> = {
  happy: {
    id: 'happy',
    label: { ms: 'Gembira', en: 'Happy' },
    bg: '#fff4c7',
    tip: {
      ms: 'Bila gembira, kita boleh senyum dan berkongsi cerita dengan keluarga!',
      en: 'When we feel happy, we can smile and share the joy with family!',
    },
  },
  sad: {
    id: 'sad',
    label: { ms: 'Sedih', en: 'Sad' },
    bg: '#dbeeff',
    tip: {
      ms: 'Tidak apa rasa sedih. Kita boleh peluk ibu ayah atau cerita apa yang berlaku.',
      en: 'It is okay to feel sad. We can get a hug or talk to Mom and Dad.',
    },
  },
  angry: {
    id: 'angry',
    label: { ms: 'Marah', en: 'Angry' },
    bg: '#ffe0de',
    tip: {
      ms: 'Bila marah, berhenti sekejap, kira 1 sampai 5, dan tarik nafas perlahan.',
      en: 'When angry, pause, count 1 to 5, and take a slow deep breath.',
    },
  },
  scared: {
    id: 'scared',
    label: { ms: 'Takut', en: 'Scared' },
    bg: '#ece2ff',
    tip: {
      ms: 'Bila rasa takut, kita boleh pegang tangan orang dewasa dan cakap "Saya takut".',
      en: 'When scared, we can hold a grown-up hand and say "I feel scared".',
    },
  },
  surprised: {
    id: 'surprised',
    label: { ms: 'Terkejut', en: 'Surprised' },
    bg: '#ffe9d2',
    tip: {
      ms: 'Rasa terkejut berlaku bila sesuatu datang tiba-tiba. Tarik nafas dan perhatikan.',
      en: 'Surprise happens when something unexpected pops up. Take a breath and look.',
    },
  },
  calm: {
    id: 'calm',
    label: { ms: 'Tenang', en: 'Calm' },
    bg: '#dcf7ec',
    tip: {
      ms: 'Hati yang tenang membantu kita berfikir, belajar, dan bermain dengan selesa!',
      en: 'A calm mind helps us think, learn, and play comfortably!',
    },
  },
}

export interface EmotionQuestion {
  id: string
  mode: 'face' | 'story'
  prompt: BilingualText
  answer: EmotionId
  choices: [EmotionId, EmotionId, EmotionId]
}

export const EMOTION_QUESTIONS: EmotionQuestion[] = [
  // Mode 1: Direct expression recognition
  {
    id: 'ef-happy',
    mode: 'face',
    prompt: {
      ms: 'Tunjukkan muka yang GEMBIRA!',
      en: 'Tap the HAPPY face!',
    },
    answer: 'happy',
    choices: ['happy', 'sad', 'angry'],
  },
  {
    id: 'ef-sad',
    mode: 'face',
    prompt: {
      ms: 'Tunjukkan muka yang SEDIH!',
      en: 'Tap the SAD face!',
    },
    answer: 'sad',
    choices: ['calm', 'sad', 'surprised'],
  },
  {
    id: 'ef-angry',
    mode: 'face',
    prompt: {
      ms: 'Tunjukkan muka yang MARAH!',
      en: 'Tap the ANGRY face!',
    },
    answer: 'angry',
    choices: ['happy', 'scared', 'angry'],
  },
  {
    id: 'ef-scared',
    mode: 'face',
    prompt: {
      ms: 'Tunjukkan muka yang TAKUT!',
      en: 'Tap the SCARED face!',
    },
    answer: 'scared',
    choices: ['scared', 'calm', 'happy'],
  },
  {
    id: 'ef-surprised',
    mode: 'face',
    prompt: {
      ms: 'Tunjukkan muka yang TERKEJUT!',
      en: 'Tap the SURPRISED face!',
    },
    answer: 'surprised',
    choices: ['sad', 'surprised', 'calm'],
  },
  {
    id: 'ef-calm',
    mode: 'face',
    prompt: {
      ms: 'Tunjukkan muka yang TENANG!',
      en: 'Tap the CALM face!',
    },
    answer: 'calm',
    choices: ['angry', 'scared', 'calm'],
  },

  // Mode 2: Age 5-7 everyday emotion scenarios
  {
    id: 'es-gift',
    mode: 'story',
    prompt: {
      ms: 'Aiman mendapat hadiah hari jadi daripada ibu! Apakah perasaannya?',
      en: 'Aiman received a birthday present from Mom! How does he feel?',
    },
    answer: 'happy',
    choices: ['happy', 'angry', 'scared'],
  },
  {
    id: 'es-drop',
    mode: 'story',
    prompt: {
      ms: 'Mainan kegemaran Maya terjatuh dan pecah. Apakah perasaannya?',
      en: "Maya's favorite toy fell and broke. How does she feel?",
    },
    answer: 'sad',
    choices: ['surprised', 'sad', 'happy'],
  },
  {
    id: 'es-thunder',
    mode: 'story',
    prompt: {
      ms: 'Bunyi guruh sangat kuat di luar tingkap malam ini. Apakah perasaan Adam?',
      en: 'Thunder is very loud outside the window tonight. How does Adam feel?',
    },
    answer: 'scared',
    choices: ['calm', 'happy', 'scared'],
  },
  {
    id: 'es-grab',
    mode: 'story',
    prompt: {
      ms: 'Seorang kawan merampas krayon Ali tanpa meminta izin. Apakah perasaan Ali?',
      en: "A friend grabbed Ali's crayon without asking. How does Ali feel?",
    },
    answer: 'angry',
    choices: ['angry', 'calm', 'surprised'],
  },
  {
    id: 'es-party',
    mode: 'story',
    prompt: {
      ms: 'Kawan-kawan melompat keluar sambil menjerit "Kejutan!" di bilik. Apakah perasaan Sara?',
      en: 'Friends popped out shouting "Surprise!" in the room. How does Sara feel?',
    },
    answer: 'surprised',
    choices: ['sad', 'surprised', 'angry'],
  },
  {
    id: 'es-breathe',
    mode: 'story',
    prompt: {
      ms: 'Zarif duduk di sudut senyap dan menarik nafas perlahan-lahan. Apakah perasaannya?',
      en: 'Zarif sits in a quiet corner and breathes slowly. How does he feel?',
    },
    answer: 'calm',
    choices: ['angry', 'scared', 'calm'],
  },
]

// ============================================================================
// Module 7: Pattern & Number Train / Kereta Api Corak & Nombor
// ============================================================================

export interface VisualPatternRound {
  id: string
  sequence: ArtId[]
  answer: ArtId
  answerName: BilingualText
  choices: { id: ArtId; name: BilingualText }[]
}

export interface NumberPatternRound {
  id: string
  sequence: number[]
  answer: number
  choices: number[]
  hint: BilingualText
}

export const VISUAL_PATTERNS: VisualPatternRound[] = [
  {
    id: 'vp-1',
    sequence: ['apple', 'banana', 'apple', 'banana', 'apple'],
    answer: 'banana',
    answerName: { ms: 'Pisang', en: 'Banana' },
    choices: [
      { id: 'banana', name: { ms: 'Pisang', en: 'Banana' } },
      { id: 'apple', name: { ms: 'Epal', en: 'Apple' } },
      { id: 'carrot', name: { ms: 'Lobak', en: 'Carrot' } },
    ],
  },
  {
    id: 'vp-2',
    sequence: ['car', 'bus', 'car', 'bus', 'car'],
    answer: 'bus',
    answerName: { ms: 'Bas', en: 'Bus' },
    choices: [
      { id: 'truck', name: { ms: 'Lori', en: 'Truck' } },
      { id: 'bus', name: { ms: 'Bas', en: 'Bus' } },
      { id: 'car', name: { ms: 'Kereta', en: 'Car' } },
    ],
  },
  {
    id: 'vp-3',
    sequence: ['sun', 'cloud', 'sun', 'cloud', 'sun'],
    answer: 'cloud',
    answerName: { ms: 'Awan', en: 'Cloud' },
    choices: [
      { id: 'sun', name: { ms: 'Matahari', en: 'Sun' } },
      { id: 'star', name: { ms: 'Bintang', en: 'Star' } },
      { id: 'cloud', name: { ms: 'Awan', en: 'Cloud' } },
    ],
  },
  {
    id: 'vp-4',
    sequence: ['cat', 'cat', 'dog', 'cat', 'cat'],
    answer: 'dog',
    answerName: { ms: 'Anjing', en: 'Dog' },
    choices: [
      { id: 'dog', name: { ms: 'Anjing', en: 'Dog' } },
      { id: 'cat', name: { ms: 'Kucing', en: 'Cat' } },
      { id: 'fish', name: { ms: 'Ikan', en: 'Fish' } },
    ],
  },
  {
    id: 'vp-5',
    sequence: ['rocket', 'star', 'plane', 'rocket', 'star'],
    answer: 'plane',
    answerName: { ms: 'Kapal Terbang', en: 'Plane' },
    choices: [
      { id: 'rocket', name: { ms: 'Roket', en: 'Rocket' } },
      { id: 'plane', name: { ms: 'Kapal Terbang', en: 'Plane' } },
      { id: 'star', name: { ms: 'Bintang', en: 'Star' } },
    ],
  },
]

export const NUMBER_PATTERNS: NumberPatternRound[] = [
  {
    id: 'np-1',
    sequence: [1, 2, 3, 4],
    answer: 5,
    choices: [5, 7, 3],
    hint: { ms: 'Tambah 1 setiap gerabak!', en: 'Add 1 each train car!' },
  },
  {
    id: 'np-2',
    sequence: [3, 4, 5, 6],
    answer: 7,
    choices: [6, 7, 9],
    hint: { ms: 'Nombor selepas 6 ialah...', en: 'The number after 6 is...' },
  },
  {
    id: 'np-3',
    sequence: [6, 7, 8, 9],
    answer: 10,
    choices: [8, 12, 10],
    hint: { ms: 'Nombor selepas 9 ialah...', en: 'The number after 9 is...' },
  },
  {
    id: 'np-4',
    sequence: [2, 4, 6, 8],
    answer: 10,
    choices: [10, 9, 7],
    hint: { ms: 'Lompat dua-dua: 2, 4, 6, 8...', en: 'Count by twos: 2, 4, 6, 8...' },
  },
  {
    id: 'np-5',
    sequence: [10, 9, 8, 7],
    answer: 6,
    choices: [5, 6, 8],
    hint: { ms: 'Kira undur: 10, 9, 8, 7...', en: 'Count backward: 10, 9, 8, 7...' },
  },
]
