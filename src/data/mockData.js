export const formatIDR = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

export const products = [
  {
    id: 'nf-exec-pro',
    name: 'Aether Pro 16',
    tagline: 'Rekan kerja andal untuk rapat maraton dan koordinasi tim besar',
    basePrice: 14999000,
    category: 'management',
    priority: 'battery',
    budgetTier: 'high',
    matchScore: 98,
    rating: '4.9',
    reviews: 142,
    benefits: [
      '14 Jam Video Call Nonstop',
      'Isi Daya 80% dalam 20 Menit',
      'Layar Anti-Silau Outdoor',
      'Garansi Tukar Unit Baru',
    ],
    colors: [
      { name: 'Obsidian Black', hex: '#18181B' },
      { name: 'Titanium Silver', hex: '#D4D4D8' },
      { name: 'Warm Sand', hex: '#D6C7B8' },
    ],
    storageOptions: [
      { label: '256 GB', priceDelta: 0 },
      { label: '512 GB', priceDelta: 2000000 },
    ],
  },
  {
    id: 'nf-slim-air',
    name: 'Veloce Compact S',
    tagline: 'Nyaman digenggam satu tangan saat berpindah antar lokasi proyek',
    basePrice: 10999000,
    category: 'mobility',
    priority: 'compact',
    budgetTier: 'mid',
    matchScore: 95,
    rating: '4.8',
    reviews: 98,
    benefits: [
      'Ringan & Pas di Satu Tangan',
      'Baterai Tahan Seharian Penuh',
      'Sinyal Stabil di Dalam Gedung',
      'Garansi Tukar Unit Baru',
    ],
    colors: [
      { name: 'Graphite Slate', hex: '#27272A' },
      { name: 'Pearl White', hex: '#F4F4F5' },
      { name: 'Sage Mist', hex: '#CBD5CC' },
    ],
    storageOptions: [
      { label: '256 GB', priceDelta: 0 },
      { label: '512 GB', priceDelta: 2000000 },
    ],
  },
  {
    id: 'nf-ultra-fold',
    name: 'Apex Fold Executive',
    tagline: 'Layar lega setara tablet ringkas untuk review dokumen & presentasi',
    basePrice: 19499000,
    category: 'management',
    priority: 'display',
    budgetTier: 'flagship',
    matchScore: 96,
    rating: '4.9',
    reviews: 64,
    benefits: [
      'Buka 2 Dokumen Sekaligus',
      'Isi Daya 80% dalam 25 Menit',
      'Suara Jernih Tanpa Headset',
      'Garansi Tukar Unit Baru',
    ],
    colors: [
      { name: 'Midnight Ink', hex: '#18181B' },
      { name: 'Champagne Gold', hex: '#D4C2A8' },
    ],
    storageOptions: [
      { label: '256 GB', priceDelta: 0 },
      { label: '512 GB', priceDelta: 2000000 },
    ],
  },
  {
    id: 'nf-studio-max',
    name: 'Lumiere Studio Ultra',
    tagline: 'Hasil foto & video presentasi tajam tanpa perlu edit manual',
    basePrice: 13799000,
    category: 'photography',
    priority: 'display',
    budgetTier: 'high',
    matchScore: 93,
    rating: '4.8',
    reviews: 115,
    benefits: [
      'Foto Ruangan Minim Cahaya Jelas',
      'Layar Anti-Silau Outdoor',
      'Baterai Tahan Hingga 2 Hari',
      'Garansi Tukar Unit Baru',
    ],
    colors: [
      { name: 'Matte Charcoal', hex: '#202024' },
      { name: 'Glacier White', hex: '#FAFAFA' },
      { name: 'Rose Titanium', hex: '#DEC4BC' },
    ],
    storageOptions: [
      { label: '256 GB', priceDelta: 0 },
      { label: '512 GB', priceDelta: 2000000 },
    ],
  },
];

export const semarangDeliverySlots = [
  {
    id: 'slot-tonight',
    timeLabel: 'Hari Ini • 19.00 - 21.00 WIB',
    note: 'Tiba saat Anda sudah di rumah',
    badge: 'Tercepat',
  },
  {
    id: 'slot-tomorrow-morning',
    timeLabel: 'Besok • 08.00 - 09.30 WIB',
    note: 'Sebelum jam masuk kantor',
    badge: 'Populer',
  },
  {
    id: 'slot-tomorrow-noon',
    timeLabel: 'Besok • 12.00 - 13.00 WIB',
    note: 'Diantar ke kantor area Semarang Tengah',
    badge: 'Jam Istirahat',
  },
];

export const semarangDistricts = [
  {
    id: 'semarang-tengah',
    name: 'Semarang Tengah',
    sampleAddress: 'Jl. Pemuda No. 142, Sekayu, Semarang Tengah',
  },
  {
    id: 'banyumanik',
    name: 'Banyumanik',
    sampleAddress: 'Jl. Setiabudi No. 88, Srondol Wetan, Banyumanik',
  },
  {
    id: 'tembalang',
    name: 'Tembalang',
    sampleAddress: 'Jl. Prof. Soedarto No. 45, Pedalangan, Tembalang',
  },
];

export const finderSteps = [
  {
    step: 1,
    key: 'category',
    title: 'Apa fokus utama Anda menggunakan smartphone?',
    subtitle: 'Pilih satu aktivitas yang paling sering Anda lakukan setiap hari.',
    options: [
      {
        value: 'management',
        title: 'Komunikasi & Manajemen Tim',
        desc: 'Rapat online, membalas pesan tim, dan cek jadwal padat.',
      },
      {
        value: 'mobility',
        title: 'Mobilitas Tinggi',
        desc: 'Sering berpindah lokasi dan butuh perangkat praktis.',
      },
      {
        value: 'photography',
        title: 'Fotografi & Presentasi',
        desc: 'Dokumentasi kerja, materi presentasi, dan layar tajam.',
      },
    ],
  },
  {
    step: 2,
    key: 'priority',
    title: 'Prioritas kenyamanan harian Anda?',
    subtitle: 'Kami sesuaikan perangkat agar tidak merepotkan aktivitas Anda.',
    options: [
      {
        value: 'battery',
        title: 'Baterai 2 Hari',
        desc: 'Tidak perlu sering mencari colokan atau bawa power bank.',
      },
      {
        value: 'compact',
        title: 'Bodi Ringkas Satu Tangan',
        desc: 'Nyaman digenggam dan mudah masuk saku jas atau celana.',
      },
      {
        value: 'display',
        title: 'Layar Luas Multitasking',
        desc: 'Lega untuk baca laporan, email panjang, dan split screen.',
      },
    ],
  },
  {
    step: 3,
    key: 'budgetTier',
    title: 'Kisaran anggaran yang Anda siapkan?',
    subtitle: 'Semua pilihan sudah termasuk garansi resmi & antar VIP Semarang.',
    options: [
      {
        value: 'mid',
        title: 'Rp 8–12 Juta',
        desc: 'Seimbang, cepat, dan andal untuk kebutuhan kerja harian.',
      },
      {
        value: 'high',
        title: 'Rp 12–16 Juta',
        desc: 'Performa kelas eksekutif dengan daya tahan baterai ekstra.',
      },
      {
        value: 'flagship',
        title: 'Flagship Tanpa Batas',
        desc: 'Teknologi terbaik dengan pengalaman layar & layanan prioritas.',
      },
    ],
  },
];
