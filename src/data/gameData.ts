import type { ArtId } from '../components/StickerArt'
import type { BilingualText } from '../types'

export interface HalvesItem {
  id: ArtId
  name: BilingualText
}

export interface HalvesTheme {
  id: string
  title: BilingualText
  rounds: HalvesItem[][]
}

export const HALVES_THEMES: HalvesTheme[] = [
  {
    id: 'vehicles',
    title: { ms: 'Kenderaan', en: 'Vehicles' },
    rounds: [
      [
        { id: 'truck', name: { ms: 'Lori', en: 'Truck' } },
        { id: 'rocket', name: { ms: 'Roket', en: 'Rocket' } },
        { id: 'bus', name: { ms: 'Bas', en: 'Bus' } },
        { id: 'car', name: { ms: 'Kereta', en: 'Car' } },
      ],
      [
        { id: 'helicopter', name: { ms: 'Helikopter', en: 'Helicopter' } },
        { id: 'plane', name: { ms: 'Kapal Terbang', en: 'Plane' } },
        { id: 'bicycle', name: { ms: 'Basikal', en: 'Bicycle' } },
        { id: 'ship', name: { ms: 'Kapal', en: 'Ship' } },
      ],
    ],
  },
  {
    id: 'animals',
    title: { ms: 'Haiwan & Benda', en: 'Animals & Things' },
    rounds: [
      [
        { id: 'panda', name: { ms: 'Panda', en: 'Panda' } },
        { id: 'cat', name: { ms: 'Kucing', en: 'Cat' } },
        { id: 'elephant', name: { ms: 'Gajah', en: 'Elephant' } },
        { id: 'owl', name: { ms: 'Burung Hantu', en: 'Owl' } },
      ],
      [
        { id: 'house', name: { ms: 'Rumah', en: 'House' } },
        { id: 'clock', name: { ms: 'Jam', en: 'Clock' } },
        { id: 'teapot', name: { ms: 'Teko', en: 'Teapot' } },
        { id: 'backpack', name: { ms: 'Beg Sekolah', en: 'Backpack' } },
      ],
    ],
  },
]

export interface ShadowSlotItem {
  id: ArtId
  name: BilingualText
  x: number // percentage 0..100
  y: number // percentage 0..100
  size?: number
}

export interface ShadowScene {
  id: 'town' | 'park' | 'classroom'
  title: BilingualText
  cssClass: string
  items: ShadowSlotItem[]
}

export const SHADOW_SCENES: ShadowScene[] = [
  {
    id: 'town',
    title: { ms: 'Bandar Ceria', en: 'Happy Town' },
    cssClass: 'scene-town',
    items: [
      { id: 'cloud', name: { ms: 'Awan', en: 'Cloud' }, x: 24, y: 22, size: 86 },
      { id: 'house', name: { ms: 'Rumah', en: 'House' }, x: 18, y: 58, size: 102 },
      { id: 'tree', name: { ms: 'Pokok', en: 'Tree' }, x: 46, y: 54, size: 102 },
      { id: 'streetlamp', name: { ms: 'Lampu Jalan', en: 'Street Lamp' }, x: 70, y: 55, size: 96 },
      { id: 'stopsign', name: { ms: 'Tanda Berhenti', en: 'Stop Sign' }, x: 86, y: 58, size: 88 },
      { id: 'taxi', name: { ms: 'Teksi', en: 'Taxi' }, x: 54, y: 80, size: 102 },
    ],
  },
  {
    id: 'park',
    title: { ms: 'Taman Permainan', en: 'Sunny Park' },
    cssClass: 'scene-park',
    items: [
      { id: 'cloud', name: { ms: 'Awan', en: 'Cloud' }, x: 74, y: 20, size: 88 },
      { id: 'tree', name: { ms: 'Pokok', en: 'Tree' }, x: 20, y: 52, size: 104 },
      { id: 'bicycle', name: { ms: 'Basikal', en: 'Bicycle' }, x: 46, y: 68, size: 98 },
      { id: 'ball', name: { ms: 'Bola', en: 'Ball' }, x: 68, y: 74, size: 82 },
      { id: 'cat', name: { ms: 'Kucing', en: 'Cat' }, x: 85, y: 68, size: 92 },
    ],
  },
  {
    id: 'classroom',
    title: { ms: 'Bilik Belajar', en: 'Study Room' },
    cssClass: 'scene-classroom',
    items: [
      { id: 'clock', name: { ms: 'Jam Dinding', en: 'Clock' }, x: 22, y: 28, size: 86 },
      { id: 'backpack', name: { ms: 'Beg Sekolah', en: 'Backpack' }, x: 18, y: 72, size: 96 },
      { id: 'book', name: { ms: 'Buku', en: 'Book' }, x: 46, y: 70, size: 96 },
      { id: 'crayon', name: { ms: 'Krayon', en: 'Crayon' }, x: 68, y: 72, size: 86 },
      { id: 'apple', name: { ms: 'Epal', en: 'Apple' }, x: 86, y: 70, size: 82 },
    ],
  },
]

export interface WHChoice {
  id: ArtId
  label: BilingualText
}

export interface WHQuestion {
  id: string
  category: BilingualText
  question: BilingualText
  answerId: ArtId
  choices: WHChoice[]
}

export const WH_QUESTIONS: WHQuestion[] = [
  {
    id: 'wh-tea',
    category: { ms: 'Soalan APA', en: 'WHAT Question' },
    question: {
      ms: 'Apakah yang kita guna untuk membancuh teh?',
      en: 'What do we use to make tea?',
    },
    answerId: 'teapot',
    choices: [
      { id: 'teapot', label: { ms: 'Teko', en: 'Teapot' } },
      { id: 'clock', label: { ms: 'Jam', en: 'Clock' } },
      { id: 'bed', label: { ms: 'Katil', en: 'Bed' } },
    ],
  },
  {
    id: 'wh-soap',
    category: { ms: 'Soalan APA', en: 'WHAT Question' },
    question: {
      ms: 'Apakah yang kita guna untuk membasuh tangan?',
      en: 'What do you wash hands with?',
    },
    answerId: 'soap',
    choices: [
      { id: 'book', label: { ms: 'Buku', en: 'Book' } },
      { id: 'soap', label: { ms: 'Sabun', en: 'Soap' } },
      { id: 'bed', label: { ms: 'Katil', en: 'Bed' } },
    ],
  },
  {
    id: 'wh-clock',
    category: { ms: 'Soalan APA', en: 'WHAT Question' },
    question: {
      ms: 'Apakah yang kita lihat untuk tahu waktu?',
      en: 'What do we see the time on?',
    },
    answerId: 'clock',
    choices: [
      { id: 'toothbrush', label: { ms: 'Berus Gigi', en: 'Toothbrush' } },
      { id: 'apple', label: { ms: 'Epal', en: 'Apple' } },
      { id: 'clock', label: { ms: 'Jam', en: 'Clock' } },
    ],
  },
  {
    id: 'wh-brush',
    category: { ms: 'Soalan APA', en: 'WHAT Question' },
    question: {
      ms: 'Apakah yang kita guna untuk menggosok gigi?',
      en: 'What do we use to brush our teeth?',
    },
    answerId: 'toothbrush',
    choices: [
      { id: 'toothbrush', label: { ms: 'Berus Gigi', en: 'Toothbrush' } },
      { id: 'crayon', label: { ms: 'Krayon', en: 'Crayon' } },
      { id: 'ball', label: { ms: 'Bola', en: 'Ball' } },
    ],
  },
  {
    id: 'wh-draw',
    category: { ms: 'Soalan APA', en: 'WHAT Question' },
    question: {
      ms: 'Apakah yang kita guna untuk mewarna gambar?',
      en: 'What do we use to color a picture?',
    },
    answerId: 'crayon',
    choices: [
      { id: 'shoes', label: { ms: 'Kasut', en: 'Shoes' } },
      { id: 'crayon', label: { ms: 'Krayon', en: 'Crayon' } },
      { id: 'soap', label: { ms: 'Sabun', en: 'Soap' } },
    ],
  },
  {
    id: 'wh-sleep',
    category: { ms: 'Soalan DI MANA', en: 'WHERE Question' },
    question: {
      ms: 'Di manakah kita tidur pada waktu malam?',
      en: 'Where do we sleep at night?',
    },
    answerId: 'bed',
    choices: [
      { id: 'taxi', label: { ms: 'Teksi', en: 'Taxi' } },
      { id: 'tree', label: { ms: 'Pokok', en: 'Tree' } },
      { id: 'bed', label: { ms: 'Katil', en: 'Bed' } },
    ],
  },
  {
    id: 'wh-doctor',
    category: { ms: 'Soalan DI MANA', en: 'WHERE Question' },
    question: {
      ms: 'Di manakah doktor merawat orang sakit?',
      en: 'Where does a doctor help sick people?',
    },
    answerId: 'hospital',
    choices: [
      { id: 'hospital', label: { ms: 'Hospital', en: 'Hospital' } },
      { id: 'bus', label: { ms: 'Bas', en: 'Bus' } },
      { id: 'ball', label: { ms: 'Bola', en: 'Ball' } },
    ],
  },
  {
    id: 'wh-firefighter',
    category: { ms: 'Soalan SIAPA', en: 'WHO Question' },
    question: {
      ms: 'Siapakah yang memadamkan api kebakaran?',
      en: 'Who puts out fires?',
    },
    answerId: 'firefighter',
    choices: [
      { id: 'teacher', label: { ms: 'Cikgu', en: 'Teacher' } },
      { id: 'firefighter', label: { ms: 'Ahli Bomba', en: 'Firefighter' } },
      { id: 'cat', label: { ms: 'Kucing', en: 'Cat' } },
    ],
  },
  {
    id: 'wh-teacher',
    category: { ms: 'Soalan SIAPA', en: 'WHO Question' },
    question: {
      ms: 'Siapakah yang mengajar kita di sekolah?',
      en: 'Who teaches us at school?',
    },
    answerId: 'teacher',
    choices: [
      { id: 'teacher', label: { ms: 'Cikgu', en: 'Teacher' } },
      { id: 'firefighter', label: { ms: 'Ahli Bomba', en: 'Firefighter' } },
      { id: 'owl', label: { ms: 'Burung Hantu', en: 'Owl' } },
    ],
  },
]

export interface DailyStep {
  title: BilingualText
  instruction: BilingualText
  actionLabel: BilingualText
  art: ArtId
  bg: string
}

export interface DailyRoutine {
  id: string
  title: BilingualText
  steps: DailyStep[]
}

export const DAILY_ROUTINES: DailyRoutine[] = [
  {
    id: 'shoes',
    title: { ms: 'Memakai Kasut', en: 'Wearing Shoes' },
    steps: [
      {
        title: { ms: 'Ambil kasut di rak', en: 'Pick shoes from the rack' },
        instruction: {
          ms: 'Ketik kasut untuk mengambil sepasang kasut dari rak.',
          en: 'Tap the shoes to pick a matching pair from the rack.',
        },
        actionLabel: { ms: 'Ambil Kasut', en: 'Pick Shoes' },
        art: 'shoes',
        bg: '#fde9f0',
      },
      {
        title: { ms: 'Duduk dengan tenang', en: 'Sit down calmly' },
        instruction: {
          ms: 'Duduk di kerusi supaya mudah dan selamat memakai kasut.',
          en: 'Sit on the chair so putting on shoes is easy and safe.',
        },
        actionLabel: { ms: 'Duduk di Kerusi', en: 'Sit on Chair' },
        art: 'panda',
        bg: '#e5f5fd',
      },
      {
        title: { ms: 'Sarung kaki & kemaskan tali', en: 'Slip feet in & fasten laces' },
        instruction: {
          ms: 'Masukkan kaki kiri dan kanan, kemudian ikat tali atau lekatkan strap.',
          en: 'Put in left and right foot, then tie the laces or close the strap.',
        },
        actionLabel: { ms: 'Kemas Tali Kasut', en: 'Fasten Laces' },
        art: 'shoes',
        bg: '#fff3d6',
      },
      {
        title: { ms: 'Sedia berjalan!', en: 'Ready to walk!' },
        instruction: {
          ms: 'Syabas! Kasut sudah kemas dan kamu sedia keluar rumah.',
          en: 'Well done! Your shoes are neat and you are ready to go.',
        },
        actionLabel: { ms: 'Selesai!', en: 'All Done!' },
        art: 'house',
        bg: '#e2f7e4',
      },
    ],
  },
  {
    id: 'teeth',
    title: { ms: 'Menggosok Gigi', en: 'Brushing Teeth' },
    steps: [
      {
        title: { ms: 'Ambil berus gigi', en: 'Take your toothbrush' },
        instruction: {
          ms: 'Pegang berus gigi bersih di depan singki bilik air.',
          en: 'Hold your clean toothbrush by the bathroom sink.',
        },
        actionLabel: { ms: 'Pegang Berus Gigi', en: 'Hold Toothbrush' },
        art: 'toothbrush',
        bg: '#e0f6fb',
      },
      {
        title: { ms: 'Letak ubat gigi sedikit', en: 'Add a pea-sized toothpaste' },
        instruction: {
          ms: 'Picit sedikit ubat gigi sebesar kacang pis di atas berus.',
          en: 'Squeeze a small pea-sized dot of toothpaste onto the bristles.',
        },
        actionLabel: { ms: 'Letak Ubat Gigi', en: 'Add Toothpaste' },
        art: 'soap',
        bg: '#e6faf3',
      },
      {
        title: { ms: 'Berus lembut atas & bawah', en: 'Brush gently top & bottom' },
        instruction: {
          ms: 'Berus gigi perlahan-lahan dalam bulatan kecil selama 2 minit.',
          en: 'Brush gently in small circles all around for 2 minutes.',
        },
        actionLabel: { ms: 'Berus Gigi', en: 'Brush Gently' },
        art: 'clock',
        bg: '#fff4d9',
      },
      {
        title: { ms: 'Kumur & senyum bersih!', en: 'Rinse & big clean smile!' },
        instruction: {
          ms: 'Kumur mulut dengan air bersih dan bilas berus gigi kamu.',
          en: 'Rinse your mouth with clean water and wash your toothbrush.',
        },
        actionLabel: { ms: 'Kumur Bersih!', en: 'Rinse Clean!' },
        art: 'waterbottle',
        bg: '#e3f7e8',
      },
    ],
  },
  {
    id: 'school',
    title: { ms: 'Bersiap ke Sekolah', en: 'Ready for School' },
    steps: [
      {
        title: { ms: 'Masukkan buku ke dalam beg', en: 'Pack books into backpack' },
        instruction: {
          ms: 'Susun buku latihan dan kotak pensel ke dalam beg sekolah.',
          en: 'Put your exercise books and pencil case neatly into your bag.',
        },
        actionLabel: { ms: 'Susun Buku', en: 'Pack Books' },
        art: 'book',
        bg: '#e5f2ff',
      },
      {
        title: { ms: 'Bawa botol air', en: 'Bring your water bottle' },
        instruction: {
          ms: 'Letak botol air di poket tepi beg supaya mudah minum di sekolah.',
          en: 'Place your water bottle in the side pocket so you stay hydrated.',
        },
        actionLabel: { ms: 'Masukkan Botol Air', en: 'Add Water Bottle' },
        art: 'waterbottle',
        bg: '#e3f8f4',
      },
      {
        title: { ms: 'Galas beg & pakai kasut', en: 'Wear bag & put on shoes' },
        instruction: {
          ms: 'Galas beg di kedua-dua bahu dan pakai kasut sekolah dengan kemas.',
          en: 'Put both bag straps on your shoulders and wear your school shoes.',
        },
        actionLabel: { ms: 'Galas Beg', en: 'Wear Backpack' },
        art: 'backpack',
        bg: '#fff1d9',
      },
      {
        title: { ms: 'Salam ibu bapa sebelum pergi', en: 'Say goodbye kindly' },
        instruction: {
          ms: 'Senyum, salam ibu dan ayah, lalu ucapkan "Selamat pagi!"',
          en: 'Smile, wave goodbye to Mom and Dad, and have a happy day!',
        },
        actionLabel: { ms: 'Salam & Pergi!', en: 'Wave Goodbye!' },
        art: 'bus',
        bg: '#e5f8e2',
      },
    ],
  },
]

export interface SocialPage {
  text: BilingualText
  bg: string
  scene: 'door' | 'family' | 'greet' | 'smile' | 'toys' | 'wait' | 'share' | 'hard' | 'breathe' | 'ask'
}

export interface SocialChoice {
  text: BilingualText
  isBest: boolean
}

export interface SocialStory {
  id: string
  title: BilingualText
  pages: SocialPage[]
  question: BilingualText
  choices: SocialChoice[]
}

export const SOCIAL_STORIES: SocialStory[] = [
  {
    id: 'guests',
    title: { ms: 'Menyambut Tetamu', en: 'Welcoming Guests' },
    pages: [
      {
        text: {
          ms: 'Kadang-kadang, tetamu datang melawat rumah kami.',
          en: 'Sometimes guests come to visit our home.',
        },
        bg: '#bfe8ff',
        scene: 'door',
      },
      {
        text: {
          ms: 'Mereka datang untuk berjumpa saya dan keluarga saya.',
          en: 'They come to see me and my family.',
        },
        bg: '#ffe2b8',
        scene: 'family',
      },
      {
        text: {
          ms: 'Tetamu memandang saya dengan mesra dan berkata "Hai!".',
          en: 'The guests look at me kindly and say "Hi!".',
        },
        bg: '#c7f2eb',
        scene: 'greet',
      },
      {
        text: {
          ms: 'Saya senyum, pandang tetamu, dan jawab "Hai" atau "Assalamualaikum".',
          en: 'I look at my guests, smile, and say "Hi!".',
        },
        bg: '#d7f7d4',
        scene: 'smile',
      },
    ],
    question: {
      ms: 'Apabila tetamu datang dan menyapa "Hai", apa yang patut saya buat?',
      en: 'When guests arrive and say "Hi", what is the best thing to do?',
    },
    choices: [
      {
        text: {
          ms: 'Senyum dan jawab "Hai!" dengan tenang',
          en: 'Smile and say "Hi!" calmly',
        },
        isBest: true,
      },
      {
        text: {
          ms: 'Menjerit kuat dan lari tanpa berkata apa-apa',
          en: 'Shout loudly and run away without saying anything',
        },
        isBest: false,
      },
    ],
  },
  {
    id: 'turns',
    title: { ms: 'Bergilir Bermain', en: 'Taking Turns' },
    pages: [
      {
        text: {
          ms: 'Saya suka bermain mainan bersama kawan di sekolah atau taman.',
          en: 'I enjoy playing with toys together with my friends.',
        },
        bg: '#ffe6cc',
        scene: 'toys',
      },
      {
        text: {
          ms: 'Kadang-kadang kawan sedang bermain lori yang saya juga mahu main.',
          en: 'Sometimes my friend is playing with the truck I want to use.',
        },
        bg: '#d9ecff',
        scene: 'wait',
      },
      {
        text: {
          ms: 'Saya boleh tunggu giliran dengan tenang dan berkata: "Boleh saya main lepas ini?"',
          en: 'I can wait calmly and ask: "Can I have a turn next?"',
        },
        bg: '#d7f6dd',
        scene: 'share',
      },
    ],
    question: {
      ms: 'Kawan sedang main mainan kegemaran saya. Apakah tindakan terbaik?',
      en: 'My friend is playing with my favorite toy. What should I do?',
    },
    choices: [
      {
        text: {
          ms: 'Merampas terus mainan dari tangan kawan',
          en: 'Grab the toy away from my friend',
        },
        isBest: false,
      },
      {
        text: {
          ms: 'Tunggu giliran dan tanya dengan sopan',
          en: 'Wait my turn and ask politely',
        },
        isBest: true,
      },
    ],
  },
  {
    id: 'help',
    title: { ms: 'Meminta Tolong', en: 'Asking for Help' },
    pages: [
      {
        text: {
          ms: 'Kadang-kadang ada kerja sekolah atau bunyi bising yang buat saya rasa susah.',
          en: 'Sometimes a school task or loud noise makes me feel overwhelmed.',
        },
        bg: '#fde2ea',
        scene: 'hard',
      },
      {
        text: {
          ms: 'Saya berhenti sekejap dan tarik nafas perlahan-lahan: masuk... keluar...',
          en: 'I pause and take a slow calm breath: breathe in... breathe out...',
        },
        bg: '#d6f2f8',
        scene: 'breathe',
      },
      {
        text: {
          ms: 'Kemudian saya angkat tangan dan cakap: "Cikgu / Ibu, tolong bantu saya."',
          en: 'Then I raise my hand and say: "Teacher / Mom, please help me."',
        },
        bg: '#dcf6d8',
        scene: 'ask',
      },
    ],
    question: {
      ms: 'Jika latihan terasa susah dan saya mula rasa penat, apa patut saya buat?',
      en: 'If a task feels hard and I feel tired, what should I do?',
    },
    choices: [
      {
        text: {
          ms: 'Tarik nafas tenang dan minta tolong cikgu atau ibu bapa',
          en: 'Take a calm breath and ask my teacher or parent for help',
        },
        isBest: true,
      },
      {
        text: {
          ms: 'Membaling buku dan menangis tanpa memberitahu sebabnya',
          en: 'Throw my book without telling anyone why',
        },
        isBest: false,
      },
    ],
  },
]
