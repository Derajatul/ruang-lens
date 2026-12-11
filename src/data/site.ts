export type Category = 'Brand & Produk' | 'Arsitektur & Interior' | 'Potret Editorial';

export interface PortfolioItem {
  slug: string;
  title: string;
  client: string;
  category: Category;
  year: string;
  src: string;
  alt: string;
  author: string;
  authorUrl: string;
  aspect: 'landscape' | 'portrait' | 'wide';
  optics: {
    lens: string;
    aperture: string;
    shutter: string;
    iso: string;
  };
  brief: string;
  deliverables: string[];
  placeholder: true;
}

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  subtitle: string;
  duration: string;
  highlight?: boolean;
  outputs: string[];
  presetType: string;
}

export const site = {
  name: 'Ruang Lens',
  role: 'Studio Fotografi & Visual Komersial',
  tagline: 'Setiap objek dan ruang punya bahasa cahayanya sendiri.',
  description:
    'Studio fotografi & visual komersial independen untuk kampanye Brand & Produk, Arsitektur & Interior, dan Potret Editorial.',
  url: 'https://ruang-lens.vercel.app',
  city: 'Jakarta Selatan',
  studioHours: 'Senin - Sabtu, 09.00 - 18.00 WIB',
  whatsappNumber: '6285178238004',
  email: 'halo@ruanglens.studio',
  instagram: 'https://instagram.com',
  demoBadge: {
    label: 'Concept Demo by Andla Studio',
    href: 'https://andla-studio-eta.vercel.app/',
  },
  hero: {
    eyebrow: 'Studio Fotografi & Visual Komersial · Jakarta',
    headline: 'Cahaya yang terukur. Visual yang berbicara.',
    statement:
      'Kami memotret produk, arsitektur, dan potret editorial dengan presisi ruang gelap dan kepekaan komersial, mengubah karakter brand menjadi gambar yang tahan lama.',
    ctaLabel: 'Konsultasi Proyek',
    primaryImage: {
      src: '/photos/91.jpg',
      alt: 'Fotografer studio memegang kamera medium format dalam pencahayaan kontras tinggi monokrom',
      caption: 'Unit Produksi 01 · Medium Format / Cahaya Terarah',
      author: 'Jennifer Trovato',
    },
    secondaryImage: {
      src: '/photos/531.jpg',
      alt: 'Rangkaian kamera analog dan lensa studio tertata di atas meja kayu kerja',
      caption: 'Kalibrasi Lensa · Meja Persiapan Studio',
      author: 'Jeff Sheldon',
    },
  },
};

export const categories: ('Semua' | Category)[] = [
  'Semua',
  'Brand & Produk',
  'Arsitektur & Interior',
  'Potret Editorial',
];

export const portfolio: PortfolioItem[] = [
  {
    slug: 'katalog-monolith-edc',
    title: 'Monolith Everyday Carry',
    client: 'Karsa Goods (Fiktif)',
    category: 'Brand & Produk',
    year: '2026',
    src: '/photos/26.jpg',
    alt: 'Flatlay produk teknologi dan aksesori matte black tertata presisi di atas permukaan batu gelap',
    author: 'Vadim Sherbakov',
    authorUrl: 'https://unsplash.com/photos/tCICLJ5ktBE',
    aspect: 'landscape',
    optics: { lens: '90mm Macro', aperture: 'f/8.0', shutter: '1/160s', iso: '100' },
    brief:
      'Produksi katalog e-commerce dan kampanye peluncuran untuk lini aksesori harian berbahan aluminium anodized dan kulit matte.',
    deliverables: ['18 foto flatlay terkalibrasi', 'Crop rasio 4:5 & 16:9', 'Retouching tekstur logam'],
    placeholder: true,
  },
  {
    slug: 'serambi-kayu-pavilion',
    title: 'Paviliun Lengkungan Cahaya',
    client: 'Studio Arsitektur Svara (Fiktif)',
    category: 'Arsitektur & Interior',
    year: '2026',
    src: '/photos/508.jpg',
    alt: 'Lorong arsitektur lengkung dengan pencahayaan hangat terarah dan bayangan simetris',
    author: 'Jeff Sheldon',
    authorUrl: 'https://unsplash.com/photos/u3gES0SUsnI',
    aspect: 'wide',
    optics: { lens: '24mm Tilt-Shift', aperture: 'f/11', shutter: '1/15s', iso: '64' },
    brief:
      'Dokumentasi pencahayaan alami dan garis struktur lengkung pada proyek galeri privat di Kemang untuk publikasi arsitektur.',
    deliverables: ['12 foto arsitektur tilt-shift', 'Studi transisi cahaya pagi hingga sore', 'File cetak resolusi 300 DPI'],
    placeholder: true,
  },
  {
    slug: 'potret-senyap-hanggar',
    title: 'Siluet di Balik Baja',
    client: 'Jurnal Rupa (Fiktif)',
    category: 'Potret Editorial',
    year: '2026',
    src: '/photos/331.jpg',
    alt: 'Potret siluet editorial seseorang berdiri di tengah rangka kaca dan baja berlatar cahaya terang',
    author: 'Thong Vo',
    authorUrl: 'https://unsplash.com/photos/g28MgVK85bQ',
    aspect: 'landscape',
    optics: { lens: '50mm Prime', aperture: 'f/2.8', shutter: '1/500s', iso: '200' },
    brief:
      'Seri potret editorial untuk profil pendiri studio kreatif dengan pendekatan pencahayaan kontras tinggi dan ruang negatif tegas.',
    deliverables: ['8 potret editorial terpilih', 'Color grading monokrom & netral', 'Materi sampul digital'],
    placeholder: true,
  },
  {
    slug: 'seduh-kala-kopi',
    title: 'Ritual Seduh Kala',
    client: 'Kala Roastery (Fiktif)',
    category: 'Brand & Produk',
    year: '2025',
    src: '/photos/431.jpg',
    alt: 'Cangkir espresso keramik di atas meja kayu gelap dengan pencahayaan lembut samping',
    author: 'Carli Jean',
    authorUrl: 'https://unsplash.com/photos/UWRqlJcDCXA',
    aspect: 'landscape',
    optics: { lens: '85mm Prime', aperture: 'f/2.0', shutter: '1/125s', iso: '160' },
    brief:
      'Visual kampanye musiman untuk rumah sangrai kopi independen yang menonjolkan tekstur crema, keramik artisan, dan suasana kedai.',
    deliverables: ['20 foto menu & atmosfer', 'Set foto kemasan biji kopi', 'Aset media sosial vertikal'],
    placeholder: true,
  },
  {
    slug: 'menara-kaca-vertikal',
    title: 'Geometri Fasad Vertikal',
    client: 'Graha Niskala (Fiktif)',
    category: 'Arsitektur & Interior',
    year: '2025',
    src: '/photos/444.jpg',
    alt: 'Tampak mendongak fasad bangunan kaca dan baja melengkung berpola geometris',
    author: 'Patrik Göthe',
    authorUrl: 'https://unsplash.com/photos/xiTFENI0dMY',
    aspect: 'landscape',
    optics: { lens: '16-35mm', aperture: 'f/9.0', shutter: '1/250s', iso: '100' },
    brief:
      'Pemotretan eksterior fasad gedung perkantoran kontemporer untuk laporan tahunan dan portofolio pengembang.',
    deliverables: ['10 foto eksterior perspektif terkoreksi', 'Detail material kaca & baja', 'Lisensi komersial penuh'],
    placeholder: true,
  },
  {
    slug: 'potret-kabut-senja',
    title: 'Figur dalam Kabut Pagi',
    client: 'Label Pakaian Hening (Fiktif)',
    category: 'Potret Editorial',
    year: '2025',
    src: '/photos/473.jpg',
    alt: 'Potret editorial figur manusia membelakangi kamera di tepi perairan berkabut',
    author: 'Todd Quackenbush',
    authorUrl: 'https://unsplash.com/photos/Nk5rSNq13sM',
    aspect: 'landscape',
    optics: { lens: '50mm Prime', aperture: 'f/2.2', shutter: '1/320s', iso: '100' },
    brief:
      'Lookbook luar ruang koleksi musim hujan yang memadukan tone dingin alami dan komposisi minimal berjarak.',
    deliverables: ['16 foto lookbook editorial', 'Color profile film emulation', 'Layout katalog cetak'],
    placeholder: true,
  },
];

export const packages: ServicePackage[] = [
  {
    id: 'katalog',
    name: 'Paket Katalog Produk',
    price: 'Rp 1.200.000',
    subtitle: 'Untuk brand F&B, skincare, atau aksesori yang butuh visual bersih dan konsisten.',
    duration: 'Half-day studio (4 jam)',
    outputs: [
      '15 foto produk final (high-res JPEG + PNG transparan bila perlu)',
      'Setup pencahayaan studio 2 mood (clean white & dark obsidian)',
      'Basic color grading & dust/scratch cleanup presisi',
      'Pengiriman galeri online dalam 3 hari kerja',
    ],
    presetType: 'Paket Katalog Produk (Rp 1.200.000)',
  },
  {
    id: 'editorial',
    name: 'Paket Editorial / Brand',
    price: 'Rp 2.800.000',
    subtitle: 'Produksi kampanye penuh dengan art direction, properti set, dan storytelling visual.',
    duration: 'Full-day studio / on-location (8 jam)',
    highlight: true,
    outputs: [
      '30 foto editorial & campaign hero (rasio 16:9, 4:5, dan 1:1)',
      'Pre-production moodboard, lighting plot & art direction',
      'Retouching mendalam (kulit, material, tekstur & tone matching)',
      'Lisensi penggunaan komersial digital & cetak 1 tahun',
    ],
    presetType: 'Paket Editorial / Brand (Rp 2.800.000)',
  },
  {
    id: 'custom',
    name: 'Custom Production',
    price: 'Sesuai Skala',
    subtitle: 'Untuk dokumentasi arsitektur multi-hari, lookbook luar kota, atau proyek agensi.',
    duration: 'Fleksibel (1-5 hari produksi)',
    outputs: [
      'Jumlah foto & format deliverables disesuaikan dengan brief',
      'Dukungan kru tambahan (stylist, MUA, asisten pencahayaan)',
      'Sewa lokasi, talent casting & perizinan produksi',
      'Opsi file RAW arsip & lisensi global permanen',
    ],
    presetType: 'Custom Production',
  },
];

export const shootingTypes = [
  'Paket Katalog Produk (Rp 1.200.000)',
  'Paket Editorial / Brand (Rp 2.800.000)',
  'Custom Production: Brand & Produk',
  'Custom Production: Arsitektur & Interior',
  'Custom Production: Potret Editorial',
];
