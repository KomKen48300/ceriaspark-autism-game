import type { BilingualText, Language } from '../types'

export function pickText(text: BilingualText, lang: Language): string {
  return text[lang]
}

export const UI_TEXT = {
  appName: { ms: 'CeriaSpark', en: 'CeriaSpark' },
  appSubtitle: {
    ms: 'Belajar & Bermain Dengan Tenang',
    en: 'Learn & Play Calmly',
  },
  todaysGames: { ms: 'Misi Hari Ini', en: "Today's Games" },
  todaysHint: {
    ms: 'Selesaikan 5 misi kecil hari ini mengikut urutan!',
    en: 'Finish 5 fun missions in order today!',
  },
  startNextMission: { ms: 'Mula Misi', en: 'Play Next' },
  allMissionsDone: {
    ms: 'Hebat! Semua misi hari ini selesai!',
    en: "Awesome! Today's missions are all done!",
  },
  starsLabel: { ms: 'Bintang', en: 'Stars' },
  exploreGames: { ms: 'Pilih Permainan', en: 'Explore Games' },

  // Modules
  modHalvesTitle: { ms: 'Cantum Separuh', en: 'Match the Halves' },
  modHalvesDesc: {
    ms: 'Seret & cantum gambar kenderaan dan haiwan',
    en: 'Drag & join vehicles and animals',
  },
  modShadowTitle: { ms: 'Padanan Bayang', en: 'Shadow Match' },
  modShadowDesc: {
    ms: 'Letak objek pada bayang yang betul',
    en: 'Place objects onto matching shadows',
  },
  modWhTitle: { ms: 'Soalan WH', en: 'WH Questions' },
  modWhDesc: {
    ms: 'Jawab soalan Apa, Di mana & Siapa',
    en: 'Answer What, Where & Who questions',
  },
  modDailyTitle: { ms: 'Aktiviti Harian', en: 'Daily Activities' },
  modDailyDesc: {
    ms: 'Belajar rutin harian langkah demi langkah',
    en: 'Learn everyday routines step by step',
  },
  modSocialTitle: { ms: 'Cerita Sosial', en: 'Social Stories' },
  modSocialDesc: {
    ms: 'Belajar cara berbual & bermain dengan sopan',
    en: 'Learn kind ways to greet, share & ask',
  },
  modRoutineSocialTitle: {
    ms: 'Rutin & Sosial',
    en: 'Daily & Social',
  },
  modRoutineSocialDesc: {
    ms: 'Langkah harian & cerita sosial interaktif',
    en: 'Daily steps & interactive social stories',
  },
  modSortingTitle: { ms: 'Asing & Susun', en: 'Sort & Group' },
  modSortingDesc: {
    ms: 'Asingkan objek ke bakul kategori yang betul',
    en: 'Sort objects into the right category basket',
  },
  modEmotionsTitle: { ms: 'Kenal Emosi', en: 'Emotion Explorer' },
  modEmotionsDesc: {
    ms: 'Kenali mimik muka & perasaan harian',
    en: 'Recognize facial expressions & feelings',
  },
  modPatternsTitle: { ms: 'Corak & Nombor', en: 'Patterns & Numbers' },
  modPatternsDesc: {
    ms: 'Lengkapkan kereta api corak & urutan nombor',
    en: 'Complete the pattern & number train',
  },
  sortingInstruction: {
    ms: 'Seret atau ketik objek untuk masuk ke bakul yang betul!',
    en: 'Drag or tap each item to put it in the right basket!',
  },
  emotionsModeFace: { ms: 'Kenal Muka', en: 'Find the Face' },
  emotionsModeStory: { ms: 'Situasi Harian', en: 'Daily Feelings' },
  patternsModeVisual: { ms: 'Corak Gambar', en: 'Picture Patterns' },
  patternsModeNumbers: { ms: 'Urutan Nombor', en: 'Number Train' },
  patternsQuestion: {
    ms: 'Apakah yang sepatutnya diletakkan pada gerabak tanda soal (?)?',
    en: 'What comes next in the question mark (?) train car?',
  },

  // Common Game Controls
  back: { ms: 'Kembali', en: 'Back' },
  listenAgain: { ms: 'Dengar Semula', en: 'Listen Again' },
  roundLabel: { ms: 'Pusingan', en: 'Round' },
  stepLabel: { ms: 'Langkah', en: 'Step' },
  next: { ms: 'Seterusnya', en: 'Next' },
  playAgain: { ms: 'Main Lagi', en: 'Play Again' },
  backHome: { ms: 'Menu Utama', en: 'Home Menu' },
  chooseTheme: { ms: 'Pilih Tema', en: 'Choose Theme' },
  chooseScene: { ms: 'Pilih Suasana', en: 'Choose Scene' },
  chooseRoutine: { ms: 'Pilih Rutin', en: 'Choose Routine' },
  chooseStory: { ms: 'Pilih Cerita', en: 'Choose Story' },
  tapOrDragHint: {
    ms: 'Seret gambar atau ketik dua pasangan untuk cantum',
    en: 'Drag a piece or tap two matching halves',
  },
  shadowInstruction: {
    ms: 'Seret objek di bawah ke bayang yang sepadan!',
    en: 'Drag each object below to its matching shadow!',
  },
  halvesInstruction: {
    ms: 'Padankan bahagian atas dan bawah!',
    en: 'Match the halves!',
  },
  tryAgainGentle: {
    ms: 'Cuba lagi ya, kamu boleh!',
    en: 'Try again, you can do it!',
  },
  praiseList: {
    ms: ['Hebat!', 'Bagus sekali!', 'Pandai!', 'Syabas!'],
    en: ['Marvelous!', 'Great job!', 'Well done!', 'Awesome!'],
  },
  celebrationTitle: {
    ms: 'Tahniah! Hebat Sekali!',
    en: 'Marvelous! Great Job!',
  },
  celebrationSubtitle: {
    ms: 'Ketik belon untuk letupkan atau pilih langkah seterusnya.',
    en: 'Tap the balloons to pop them or continue below.',
  },
  socialQuestionPrompt: {
    ms: 'Giliran kamu memilih! Apakah tindakan terbaik?',
    en: 'Your turn to choose! What is the best action?',
  },
  socialCorrectPraise: {
    ms: 'Tepat sekali! Tindakan itu sangat sopan dan tenang.',
    en: 'That is right! That is a very kind and calm choice.',
  },
  socialGentleGuide: {
    ms: 'Hmm, cuba fikir pilihan yang lebih tenang dan mesra ya.',
    en: 'Hmm, let us try the calmer and friendlier choice.',
  },

  // Parent Gate & Settings
  parentZone: { ms: 'Tetapan Ibu Bapa', en: 'Parent Settings' },
  parentGateTitle: { ms: 'Zon Ibu Bapa', en: 'Parent Gate' },
  parentGateDesc: {
    ms: 'Tekan dan tahan butang di bawah selama 2 saat untuk membuka tetapan.',
    en: 'Press and hold the button below for 2 seconds to open settings.',
  },
  holdToUnlock: { ms: 'Tahan 2 Saat', en: 'Hold 2 Seconds' },
  unlocking: { ms: 'Membuka...', en: 'Unlocking...' },
  cancel: { ms: 'Batal', en: 'Cancel' },
  close: { ms: 'Tutup', en: 'Close' },

  languageLabel: { ms: 'Bahasa / Language', en: 'Language / Bahasa' },
  sensorySection: { ms: 'Kawalan Sensori', en: 'Sensory Controls' },
  voiceToggle: { ms: 'Suara Panduan (Narasi)', en: 'Voice Narration' },
  speechSpeed: { ms: 'Kelajuan Suara', en: 'Speech Speed' },
  speedSlow: { ms: 'Perlahan (Disyorkan)', en: 'Slow (Recommended)' },
  speedNormal: { ms: 'Biasa', en: 'Normal' },
  musicToggle: { ms: 'Muzik Latar Tenang', en: 'Calm Background Music' },
  sfxToggle: { ms: 'Kesan Bunyi Lembut', en: 'Gentle Sound Effects' },
  calmModeToggle: {
    ms: 'Mod Tenang (Warna Pastel & Kurang Animasi)',
    en: 'Calm Mode (Soft Pastels & Reduced Motion)',
  },
  hintsToggle: {
    ms: 'Panduan Visual (Bantuan Selepas 6 Saat)',
    en: 'Visual Hint (Gentle Cue After 6s)',
  },
  difficultySection: { ms: 'Tahap Kesukaran (5–7 Tahun)', en: 'Difficulty (Ages 5–7)' },
  diffEasy: { ms: 'Mudah (3 pasangan / lebih ringkas)', en: 'Easy (3 pairs / simpler)' },
  diffStandard: {
    ms: 'Standard (4 pasangan — Umur 5–7)',
    en: 'Standard (4 pairs — Ages 5–7)',
  },

  // Progress & PWA / Auto-Update
  progressSection: { ms: 'Kemajuan & Aplikasi', en: 'Progress & App' },
  missionsCompletedToday: {
    ms: 'Misi selesai hari ini',
    en: 'Missions completed today',
  },
  totalStarsEarned: {
    ms: 'Jumlah bintang terkumpul',
    en: 'Total stars earned',
  },
  resetToday: { ms: 'Set Semula Misi Hari Ini', en: "Reset Today's Missions" },
  appVersion: { ms: 'Versi Aplikasi', en: 'App Version' },
  checkUpdates: { ms: 'Semak Kemas Kini', en: 'Check for Updates' },
  checkingUpdates: { ms: 'Menyemak...', en: 'Checking...' },
  upToDate: { ms: 'Aplikasi sudah versi terkini!', en: 'App is already up to date!' },
  updateAvailableTitle: {
    ms: 'Versi baharu tersedia!',
    en: 'New version available!',
  },
  updateNow: { ms: 'Kemas Kini Sekarang', en: 'Update Now' },
  installApp: { ms: 'Pasang Aplikasi', en: 'Install App' },
  installSuccess: {
    ms: 'Aplikasi sedia digunakan di skrin utama Android!',
    en: 'App installed on your home screen!',
  },
  offlineReady: {
    ms: 'Sedia dimainkan tanpa internet (Offline)',
    en: 'Ready to play offline',
  },
} as const
