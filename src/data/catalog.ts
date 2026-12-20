import type { ImageKey } from '../config/images';
import type { LocalizedText } from '../i18n/types';

// DUMMY data

export type ProductCategory = 'plant' | 'seaweed';

export interface ProductItem {
  id: string;
  category: ProductCategory;
  featured: boolean;
  imageKey: ImageKey;
  name: LocalizedText;
  scientificName: string;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  price: number; // DUMMY (IDR)
  unitLabel: LocalizedText;
  stage: LocalizedText;
  acclimation: LocalizedText;
  minimumOrder: LocalizedText;
  leadTime: LocalizedText;
  origin: LocalizedText;
}

export interface TrainingItem {
  id: string;
  imageKey: ImageKey;
  title: LocalizedText;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  duration: LocalizedText;
  level: LocalizedText;
  capacity: LocalizedText;
  syllabus: {
    id: string[];
    en: string[];
  };
}

export interface PartnershipScheme {
  id: string;
  index: string;
  title: LocalizedText;
  audience: LocalizedText;
  summary: LocalizedText;
  deliverables: {
    id: string[];
    en: string[];
  };
}

export interface StatItem {
  id: string;
  value: number; // DUMMY
  suffix: string;
  label: LocalizedText;
  context: LocalizedText;
}

export interface LocationInfo {
  id: 'laboratory' | 'nursery';
  name: LocalizedText;
  address: LocalizedText;
  coordinatesLabel: string;
  hours: LocalizedText;
  focus: LocalizedText;
}

export interface PartnerItem {
  id: string;
  name: string;
  sector: LocalizedText;
}

export const STATS_DATA: StatItem[] = [
  {
    id: 'experience',
    value: 9,
    suffix: '+',
    label: { id: 'Tahun Berpengalaman', en: 'Years of Experience' },
    context: {
      id: 'Riset & pengembangan kultur jaringan',
      en: 'In tissue culture R&D and guidance',
    },
  },
  {
    id: 'seedlings',
    value: 185000,
    suffix: '+',
    label: { id: 'Bibit Terdistribusi', en: 'Seedlings Distributed' },
    context: {
      id: 'Planlet tanaman & eksplan rumput laut',
      en: 'Plantlets and seaweed propagules',
    },
  },
  {
    id: 'participants',
    value: 640,
    suffix: '+',
    label: { id: 'Peserta Pelatihan', en: 'Training Participants' },
    context: {
      id: 'Mahasiswa, penyuluh, dan pembudidaya',
      en: 'Students, advisors, and growers',
    },
  },
  {
    id: 'partners',
    value: 48,
    suffix: '+',
    label: { id: 'Mitra Aktif', en: 'Active Partners' },
    context: {
      id: 'Koperasi, kampus, dan pelaku agribisnis',
      en: 'Cooperatives, campuses, and agribusiness',
    },
  },
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'pisang-cavendish',
    category: 'plant',
    featured: true,
    imageKey: 'productBananaCavendish',
    name: {
      id: 'Bibit Pisang Cavendish Kultur Jaringan',
      en: 'Cavendish Banana Tissue Culture',
    },
    scientificName: 'Musa acuminata',
    shortDesc: {
      id: 'Planlet seragam dengan perakaran kuat dan bebas layu untuk kebun komersial.',
      en: 'Uniform plantlets with vigorous roots prepared for commercial orchards.',
    },
    fullDesc: {
      id: 'Diperbanyak dari eksplan terpilih pada ruang inkubasi terkontrol untuk menghasilkan pertumbuhan batang seragam, daya adaptasi lapangan baik, serta kemudahan penjadwalan panen skala kebun.',
      en: 'Multiplied from selected explants inside a controlled incubation room for uniform stem vigor, reliable field adaptation, and predictable harvest scheduling.',
    },
    price: 18500, // DUMMY
    unitLabel: { id: 'per planlet polibag', en: 'per polybag plantlet' },
    stage: { id: 'Siap Aklimatisasi Akhir', en: 'Late Acclimation' },
    acclimation: { id: 'Tinggi 18–25 cm', en: 'Height 18–25 cm' },
    minimumOrder: { id: '50 bibit', en: '50 seedlings' },
    leadTime: { id: '7–14 hari kerja', en: '7–14 business days' },
    origin: { id: 'Kultur Laboratorium Bogor (Demo)', en: 'Bogor Lab Culture (Demo)' },
  },
  {
    id: 'rumput-laut-cottonii',
    category: 'seaweed',
    featured: true,
    imageKey: 'productSeaweedCottonii',
    name: {
      id: 'Bibit Rumput Laut Cottonii Unggul',
      en: 'Elite Cottonii Seaweed Propagules',
    },
    scientificName: 'Eucheuma cottonii',
    shortDesc: {
      id: 'Talus segar hasil seleksi kultur jaringan dengan percabangan rapat dan laju tumbuh stabil.',
      en: 'Tissue-cultured thalli selected for dense branching and steady ocean growth.',
    },
    fullDesc: {
      id: 'Bibit kultur jaringan rumput laut yang dikembangkan untuk membantu pembudidaya pesisir memperbarui stok bibit secara sehat, mengurangi risiko patah dini, dan menjaga kualitas karaginan.',
      en: 'Seaweed tissue culture propagules designed to help coastal growers refresh healthy seed stock, reduce early breakage, and maintain consistent carrageenan quality.',
    },
    price: 45000, // DUMMY
    unitLabel: { id: 'per paket 500 gram', en: 'per 500g starter pack' },
    stage: { id: 'Siap Tebar Kebun Bibit', en: 'Ready for Sea Nursery' },
    acclimation: { id: 'Salinitas 28–33 ppt', en: 'Salinity 28–33 ppt' },
    minimumOrder: { id: '10 paket', en: '10 packs' },
    leadTime: { id: '10–18 hari kerja', en: '10–18 business days' },
    origin: { id: 'Unit Kultur Laut (Demo)', en: 'Marine Culture Unit (Demo)' },
  },
  {
    id: 'anggrek-phalaenopsis',
    category: 'plant',
    featured: true,
    imageKey: 'productOrchidPhalaenopsis',
    name: {
      id: 'Botol Kompot Anggrek Phalaenopsis',
      en: 'Phalaenopsis Orchid Culture Flask',
    },
    scientificName: 'Phalaenopsis amabilis',
    shortDesc: {
      id: 'Planlet anggrek bulan seragam dalam media agar steril siap dikeluarkan dari botol.',
      en: 'Uniform moth orchid plantlets in sterile agar flask ready for deflasking.',
    },
    fullDesc: {
      id: 'Setiap botol berisi sekitar 20–25 planlet sehat (ilustratif) dengan daun hijau segar dan akar aktif. Cocok untuk nursery hias, kolektor skala usaha, maupun pelatihan aklimatisasi.',
      en: 'Each flask holds roughly 20–25 healthy plantlets (illustrative) with active roots and vibrant foliage, suited for ornamental nurseries and acclimation workshops.',
    },
    price: 125000, // DUMMY
    unitLabel: { id: 'per botol kultur', en: 'per culture flask' },
    stage: { id: 'Siap Deflasking', en: 'Ready to Deflask' },
    acclimation: { id: '20–25 planlet / botol', en: '20–25 plantlets / flask' },
    minimumOrder: { id: '5 botol', en: '5 flasks' },
    leadTime: { id: '5–10 hari kerja', en: '5–10 business days' },
    origin: { id: 'Kultur In-Vitro (Demo)', en: 'In-Vitro Culture (Demo)' },
  },
  {
    id: 'kentang-granola',
    category: 'plant',
    featured: true,
    imageKey: 'productPotatoGranola',
    name: {
      id: 'Planlet & Stek Kentang Granola G0',
      en: 'Granola Potato G0 Plantlets',
    },
    scientificName: 'Solanum tuberosum',
    shortDesc: {
      id: 'Sumber bibit awal kentang dataran tinggi untuk produksi umbi mini berkualitas.',
      en: 'Clean starter material for highland mini-tuber seed production.',
    },
    fullDesc: {
      id: 'Dirancang untuk penangkar benih yang membutuhkan bahan tanam awal bebas kontaminan sehingga produktivitas per rumpun tetap optimal pada generasi berikutnya.',
      en: 'Tailored for seed growers seeking clean foundational stock to maintain strong yield consistency across subsequent multiplication generations.',
    },
    price: 8500, // DUMMY
    unitLabel: { id: 'per stek berakar', en: 'per rooted cutting' },
    stage: { id: 'Planlet / Stek Muda', en: 'Young Rooted Cutting' },
    acclimation: { id: 'Optimal 1.000–1.500 mdpl', en: 'Optimal 1,000–1,500 masl' },
    minimumOrder: { id: '100 stek', en: '100 cuttings' },
    leadTime: { id: '14–21 hari kerja', en: '14–21 business days' },
    origin: { id: 'Rumah Kasa Dataran Tinggi (Demo)', en: 'Highland Screenhouse (Demo)' },
  },
  {
    id: 'rumput-laut-gracilaria',
    category: 'seaweed',
    featured: false,
    imageKey: 'productSeaweedGracilaria',
    name: {
      id: 'Bibit Rumput Laut Gracilaria Tambak',
      en: 'Gracilaria Pond Seaweed Seed',
    },
    scientificName: 'Gracilaria sp.',
    shortDesc: {
      id: 'Kultur adaptif salinitas payau untuk budidaya tambak polikultur bersama ikan dan udang.',
      en: 'Brackish-water tolerant culture suited for polyculture aquaculture ponds.',
    },
    fullDesc: {
      id: 'Membantu pembudidaya tambak memanfaatkan ekosistem air payau secara lebih produktif sekaligus menjaga keseimbangan kualitas air melalui biomassa alga yang sehat.',
      en: 'Supports brackish pond farmers in diversifying harvests while promoting healthier pond water balance through vigorous algal biomass.',
    },
    price: 38000, // DUMMY
    unitLabel: { id: 'per paket 500 gram', en: 'per 500g starter pack' },
    stage: { id: 'Siap Adaptasi Tambak', en: 'Ready for Pond Acclimation' },
    acclimation: { id: 'Salinitas 15–28 ppt', en: 'Salinity 15–28 ppt' },
    minimumOrder: { id: '10 paket', en: '10 packs' },
    leadTime: { id: '10–14 hari kerja', en: '10–14 business days' },
    origin: { id: 'Unit Kultur Pesisir (Demo)', en: 'Coastal Culture Unit (Demo)' },
  },
  {
    id: 'porang-kultur',
    category: 'plant',
    featured: false,
    imageKey: 'productPorang',
    name: {
      id: 'Bibit Porang Hasil Kultur Jaringan',
      en: 'Porang Tissue Culture Seedlings',
    },
    scientificName: 'Amorphophallus muelleri',
    shortDesc: {
      id: 'Alternatif bibit porang seragam untuk pengisian lahan skala kebun dan kemitraan.',
      en: 'Uniform porang planting material suited for estate and partner plots.',
    },
    fullDesc: {
      id: 'Memudahkan penanaman massal di luar musim katak dengan pertumbuhan awal seragam serta dokumentasi batch yang rapi untuk evaluasi lahan mitra.',
      en: 'Enables large-scale planting beyond seasonal bulbil cycles with consistent early vigor and clear batch tracking for partner evaluation.',
    },
    price: 22000, // DUMMY
    unitLabel: { id: 'per planlet siap tanam', en: 'per field-ready plantlet' },
    stage: { id: 'Siap Tanam Lahan', en: 'Field Ready' },
    acclimation: { id: 'Naungan awal 50%', en: 'Initial shade 50%' },
    minimumOrder: { id: '50 bibit', en: '50 seedlings' },
    leadTime: { id: '14 hari kerja', en: '14 business days' },
    origin: { id: 'Persemaian Demo ERSAM', en: 'ERSAM Demo Nursery' },
  },
];

export const TRAININGS_DATA: TrainingItem[] = [
  {
    id: 'dasar-kultur-jaringan',
    imageKey: 'trainingBasicTissue',
    title: {
      id: 'Dasar Kultur Jaringan Tanaman',
      en: 'Fundamentals of Plant Tissue Culture',
    },
    shortDesc: {
      id: 'Praktik intensif teknik aseptik, pembuatan media MS, dan inokulasi eksplan.',
      en: 'Intensive practice on aseptic technique, MS media prep, and explant inoculation.',
    },
    fullDesc: {
      id: 'Program 3 hari yang dirancang untuk pemula, mahasiswa, guru SMK, dan staf teknis agar mampu menjalankan alur dasar kultur jaringan secara mandiri dan higienis.',
      en: 'A 3-day hands-on workshop tailored for beginners, students, and technical staff to master foundational sterile plant propagation safely.',
    },
    duration: { id: '3 Hari (Praktik 75%)', en: '3 Days (75% Hands-on)' },
    level: { id: 'Pemula – Menengah', en: 'Beginner – Intermediate' },
    capacity: { id: 'Maks. 12 peserta', en: 'Max 12 participants' },
    syllabus: {
      id: [
        'Pengenalan ruang steril, laminar air flow, dan autoklaf',
        'Formulasi stok hara dan pembuatan media agar MS',
        'Teknik sterilisasi eksplan dan pencegahan kontaminasi',
        'Inokulasi serta pencatatan jadwal subkultur',
      ],
      en: [
        'Cleanroom workflow, laminar air flow, and autoclave operation',
        'Nutrient stock calculation and MS agar media preparation',
        'Explant sterilization and contamination control methods',
        'Inoculation practice and subculture batch logging',
      ],
    },
  },
  {
    id: 'kultur-rumput-laut',
    imageKey: 'trainingSeaweedSeed',
    title: {
      id: 'Kultur Jaringan & Bibit Rumput Laut',
      en: 'Seaweed Tissue Culture & Seed Care',
    },
    shortDesc: {
      id: 'Pemilihan talus induk, sterilisasi eksplan laut, dan pemeliharaan bibit botol.',
      en: 'Mother thallus selection, marine explant sterilization, and flask maintenance.',
    },
    fullDesc: {
      id: 'Kelas tematik bagi penyuluh perikanan, koperasi pesisir, dan peneliti yang fokus pada peremajaan stok bibit Eucheuma cottonii maupun Gracilaria secara terkontrol.',
      en: 'Specialized course for aquaculture advisors, coastal cooperatives, and researchers revitalizing Eucheuma cottonii and Gracilaria seed lines.',
    },
    duration: { id: '3 Hari', en: '3 Days' },
    level: { id: 'Menengah', en: 'Intermediate' },
    capacity: { id: 'Maks. 10 peserta', en: 'Max 10 participants' },
    syllabus: {
      id: [
        'Seleksi talus induk sehat dan parameter kualitas air laut',
        'Pembersihan bertahap serta pemotongan eksplan steril',
        'Pengelolaan fotoperiode, aerasi, dan nutrisi kultur cair',
        'Adaptasi bertahap menuju kebun bibit pesisir',
      ],
      en: [
        'Healthy mother thallus selection and seawater parameter checks',
        'Stepwise cleaning and sterile explant cutting protocols',
        'Photoperiod, aeration, and liquid culture nutrition management',
        'Gradual transfer workflow to coastal sea nurseries',
      ],
    },
  },
  {
    id: 'aklimatisasi-bibit',
    imageKey: 'trainingAcclimatization',
    title: {
      id: 'Aklimatisasi & Manajemen Persemaian',
      en: 'Acclimation & Nursery Management',
    },
    shortDesc: {
      id: 'Strategi menekan kematian saat perpindahan planlet dari botol agar ke media tanam.',
      en: 'Practical methods to improve survival when moving plantlets from flask to substrate.',
    },
    fullDesc: {
      id: 'Berfokus pada fase paling kritis setelah keluar dari laboratorium: pengaturan naungan, kelembapan, pemilihan media steril, dan pemeliharaan bibit hingga siap dikirim.',
      en: 'Focused on the critical post-lab transition: shading balance, humidity control, substrate selection, and preparing vigorous stock for dispatch.',
    },
    duration: { id: '2 Hari', en: '2 Days' },
    level: { id: 'Semua Tingkat', en: 'All Levels' },
    capacity: { id: 'Maks. 15 peserta', en: 'Max 15 participants' },
    syllabus: {
      id: [
        'Pencucian agar dan pemilahan grade planlet',
        'Racikan media tanam porous dan sterilisasi dasar',
        'Pengaturan sungkup, kelembapan, dan intensitas cahaya',
        'Pengemasan aman untuk pengiriman jarak jauh',
      ],
      en: [
        'Agar washing and plantlet grading workflow',
        'Porous substrate blending and baseline sanitation',
        'Humidity dome, misting, and light intensity tuning',
        'Protective packing methods for long-distance shipping',
      ],
    },
  },
  {
    id: 'manajemen-lab',
    imageKey: 'trainingLabManagement',
    title: {
      id: 'Tata Kelola Laboratorium Skala Usaha',
      en: 'Commercial Micropropagation Lab Setup',
    },
    shortDesc: {
      id: 'Perancangan alur ruang bersih, SOP mutu, dan perhitungan kapasitas produksi.',
      en: 'Cleanroom layout design, quality SOPs, and production capacity planning.',
    },
    fullDesc: {
      id: 'Cocok bagi pengelola unit usaha bibit, BUMDes, atau institusi pendidikan yang sedang menyiapkan laboratorium kultur jaringan agar rapi, efisien, dan terukur.',
      en: 'Built for seed entrepreneurs, rural enterprises, and schools planning efficient, traceable tissue culture laboratories.',
    },
    duration: { id: '2 Hari (Workshop + Konsultasi)', en: '2 Days (Workshop + Review)' },
    level: { id: 'Pengelola & Mitra', en: 'Managers & Partners' },
    capacity: { id: 'Maks. 10 peserta', en: 'Max 10 participants' },
    syllabus: {
      id: [
        'Zonasi ruang cuci, media, transfer, dan inkubasi',
        'Penyusunan SOP higienitas dan pelacakan batch',
        'Estimasi kebutuhan alat dan bahan habis pakai',
        'Simulasi jadwal subkultur dan proyeksi output bulanan',
      ],
      en: [
        'Zoning for wash, media prep, transfer, and incubation rooms',
        'Authoring hygiene SOPs and batch traceability sheets',
        'Equipment budgeting and consumable planning',
        'Subculture scheduling and monthly output forecasting',
      ],
    },
  },
];

export const PARTNERSHIP_SCHEMES: PartnershipScheme[] = [
  {
    id: 'kemitraan-bibit',
    index: '01',
    title: {
      id: 'Kontrak Produksi Bibit',
      en: 'Contract Seed Production',
    },
    audience: {
      id: 'Perkebunan, koperasi & dinas terkait',
      en: 'Estates, cooperatives & agencies',
    },
    summary: {
      id: 'Produksi bibit kultur jaringan sesuai jadwal tanam dan standar mutu seragam dengan pengiriman bertahap.',
      en: 'Scheduled tissue culture propagation aligned with planting timelines and phased delivery milestones.',
    },
    deliverables: {
      id: [
        'Penguncian jadwal produksi & alokasi kuota',
        'Laporan berkala perkembangan batch',
        'Panduan aklimatisasi & penanaman awal',
      ],
      en: [
        'Reserved production schedule and quota allocation',
        'Periodic batch progress updates',
        'Acclimation and early field planting guide',
      ],
    },
  },
  {
    id: 'pendampingan-lab',
    index: '02',
    title: {
      id: 'Pendirian & Pendampingan Lab',
      en: 'Lab Setup & Advisory',
    },
    audience: {
      id: 'Kampus, balai riset & BUMDes',
      en: 'Universities, research hubs & enterprises',
    },
    summary: {
      id: 'Bantuan menyeluruh mulai dari tata letak ruangan, penyusunan SOP, pelatihan tim, hingga uji produksi perdana.',
      en: 'End-to-end advisory from room layout and SOP authoring through staff training and pilot runs.',
    },
    deliverables: {
      id: [
        'Rekomendasi zonasi & daftar peralatan inti',
        'Pelatihan langsung tim operator lokal',
        'Pendampingan evaluasi 3 bulan pertama',
      ],
      en: [
        'Room zoning recommendations and core equipment list',
        'On-site training for local lab operators',
        'First 3-month operational evaluation support',
      ],
    },
  },
  {
    id: 'riset-kolaborasi',
    index: '03',
    title: {
      id: 'Riset & Uji Multi-Lokasi',
      en: 'Research & Multi-Site Trials',
    },
    audience: {
      id: 'Akademisi, NGO & industri pangan',
      en: 'Academics, NGOs & food industry',
    },
    summary: {
      id: 'Kolaborasi pengujian varietas lokal tanaman maupun rumput laut untuk memperkuat ketahanan produksi mitra.',
      en: 'Joint propagation trials for local plant cultivars and seaweed strains to strengthen yield resilience.',
    },
    deliverables: {
      id: [
        'Rancangan uji adaptasi dan dokumentasi data',
        'Perbanyakan awal aksesi pilihan',
        'Sesi berbagi hasil bersama pemangku kepentingan',
      ],
      en: [
        'Adaptation trial framework and structured data logs',
        'Initial multiplication of selected accessions',
        'Stakeholder review and knowledge-sharing session',
      ],
    },
  },
];

export const LOCATIONS_DATA: Record<'laboratory' | 'nursery', LocationInfo> = {
  laboratory: {
    id: 'laboratory',
    name: {
      id: 'Laboratorium Kultur Jaringan (Demo)',
      en: 'Tissue Culture Laboratory (Demo)',
    },
    address: {
      id: 'Jl. Bioteknologi Nusantara No. 14, Bogor Tengah, Jawa Barat 16128',
      en: '14 Bioteknologi Nusantara Street, Central Bogor, West Java 16128',
    },
    coordinatesLabel: '-6.597147, 106.806039',
    hours: {
      id: 'Senin – Jumat · 08.00 – 16.30 WIB',
      en: 'Monday – Friday · 08:00 – 16:30 WIB',
    },
    focus: {
      id: 'Sterilisasi eksplan, pembuatan media, inkubasi in-vitro, kelas pelatihan, dan konsultasi teknis.',
      en: 'Explant sterilization, media prep, in-vitro incubation, training classes, and technical consultation.',
    },
  },
  nursery: {
    id: 'nursery',
    name: {
      id: 'Persemaian & Aklimatisasi (Demo)',
      en: 'Nursery & Acclimation Hub (Demo)',
    },
    address: {
      id: 'Kawasan Agro Pesisir Blok B-08, Subang, Jawa Barat 41256',
      en: 'Coastal Agro Zone Block B-08, Subang, West Java 41256',
    },
    coordinatesLabel: '-6.256418, 107.752312',
    hours: {
      id: 'Senin – Sabtu · 07.30 – 16.00 WIB',
      en: 'Monday – Saturday · 07:30 – 16:00 WIB',
    },
    focus: {
      id: 'Aklimatisasi planlet hortikultura, penyiapan paket pengiriman, dan adaptasi bibit rumput laut.',
      en: 'Horticultural plantlet acclimation, dispatch packing, and coastal seaweed seed adaptation.',
    },
  },
};

export const PARTNERS_MARQUEE: PartnerItem[] = [
  { id: 'p1', name: 'Nusantara AgriLab', sector: { id: 'Riset Pangan', en: 'Agri Research' } },
  { id: 'p2', name: 'Koperasi Pesisir Biru', sector: { id: 'Rumput Laut', en: 'Seaweed Co-op' } },
  { id: 'p3', name: 'Hijau Lestari Farm', sector: { id: 'Hortikultura', en: 'Horticulture' } },
  { id: 'p4', name: 'Fakultas Agrotek Demo', sector: { id: 'Akademisi', en: 'Academia' } },
  { id: 'p5', name: 'Samudra Mandiri', sector: { id: 'Akuakultur', en: 'Aquaculture' } },
  { id: 'p6', name: 'Sentra Bibit Tropika', sector: { id: 'Persemaian', en: 'Nursery Hub' } },
];
