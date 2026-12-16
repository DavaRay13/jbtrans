export const WHATSAPP_NUMBER = '6281399923755';
export const PHONE_DISPLAY = '0813 9992 3755';
export const PHONE_TEL = '+6281399923755';
export const OFFICE_ADDRESS = 'Pusat Pertokoan Jalur Sukabumi Kota';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Pusat+Pertokoan+Jalur+Sukabumi+Kota';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#pesan-travel', label: 'Pesan Travel' },
  { href: '#armada', label: 'Armada' },
  { href: '#rute', label: 'Rute Kami' },
  { href: '#cara-pesan', label: 'Cara Pesan' },
  { href: '#tentang-kami', label: 'Tentang Kami' },
  { href: '#kontak', label: 'Hubungi Kami' },
];

export const HERO_SLIDES = [
  {
    id: 'slide-armada',
    alt: 'Armada Eksekutif JBTRANS Travel',
    variant: 'armada',
    video: '/videos/hero-slide-1.webm', // Video landscape untuk desktop
    videoMobile: '/videos/hero-slide-1-mobile.mp4', // Video portrait untuk mobile (<= 600px)
    image: '', // Opsional: poster/gambar fallback jika dibutuhkan
  },
  {
    id: 'slide-bandara',
    alt: 'Antar Jemput Bandara Soekarno-Hatta 24 Jam',
    variant: 'bandara',
    image: '/images/hero-slide-2.jpg', // Isi URL/path foto asli nanti jika sudah siap
  },
  {
    id: 'slide-door-to-door',
    alt: 'Layanan Door-to-Door JBTRANS Travel',
    variant: 'rute',
    image: '/images/hero-slide-3.jpg', // Isi URL/path foto asli nanti jika sudah siap
  },
];

export const HERO_HIGHLIGHTS = [
  {
    id: 'armada',
    title: 'Armada Terawat',
    desc: 'AC dingin & kabin bersih',
  },
  {
    id: 'driver',
    title: 'Driver Profesional',
    desc: 'Ramah & berpengalaman',
  },
  {
    id: 'layanan-24',
    title: 'Layanan 24 Jam',
    desc: 'Respon cepat setiap hari',
  },
];

export const QUICK_ROUTES = [
  {
    id: 'quick-sukabumi-soeta',
    title: 'Sukabumi ⇄ Bandara Soeta',
    meta: 'Reguler Door-to-Door / Carter Drop',
    waMessage:
      'Halo Admin JBTRANS Travel, saya ingin pesan travel rute *Sukabumi - Bandara Soeta*. Mohon info jadwal & tarifnya.',
  },
  {
    id: 'quick-sukabumi-jakarta',
    title: 'Sukabumi ⇄ Jakarta',
    meta: 'Antar Jemput Langsung Alamat',
    waMessage:
      'Halo Admin JBTRANS Travel, saya ingin pesan travel rute *Sukabumi - Jakarta*. Mohon info jadwal & tarifnya.',
  },
  {
    id: 'quick-cianjur-soeta',
    title: 'Cianjur ⇄ Bandara Soeta',
    meta: 'Tepat Waktu Sesuai Jadwal Flight',
    waMessage:
      'Halo Admin JBTRANS Travel, saya ingin pesan travel rute *Cianjur - Bandara Soeta*. Mohon info jadwal & tarifnya.',
  },
  {
    id: 'quick-bandung-soeta',
    title: 'Bandung ⇄ Bandara Soeta',
    meta: 'Reguler Door-to-Door / Carter Drop',
    waMessage:
      'Halo Admin JBTRANS Travel, saya ingin pesan travel rute *Bandung - Bandara Soeta*. Mohon info jadwal & tarifnya.',
  },
];

export const FEATURES = [
  {
    num: '1',
    id: 'armada',
    title: 'Armada Terawat',
    desc: 'Seluruh unit armada (seperti HiAce & MPV nyaman) selalu menjalani pengecekan mesin berkala, kabin bersih wangi, kursi ergonomis, dan AC dingin sepanjang perjalanan.',
  },
  {
    num: '2',
    id: 'driver',
    title: 'Driver Profesional',
    desc: 'Didukung pengemudi berpengalaman, ramah, sopan, serta menguasai jalur tol dan rute alternatif Jawa Barat – Jabodetabek demi ketepatan waktu dan keselamatan Anda.',
  },
  {
    num: '3',
    id: 'layanan-24',
    title: 'Layanan 24 Jam',
    desc: 'Tim admin reservasi siaga 24 jam penuh setiap hari. Sangat ideal untuk kebutuhan penjemputan penerbangan dini hari, jadwal mendadak, maupun konsultasi rute kapan saja.',
  },
];

export const SERVICES = [
  {
    id: 'carter-bandara',
    title: 'Carter Drop Bandara',
    accent: true,
    desc: 'Layanan antar dan jemput privat langsung ke atau dari Bandara Soekarno-Hatta (Soeta) dengan jadwal fleksibel menyesuaikan jam penerbangan Anda.',
    waMessage:
      'Halo Admin JBTRANS Travel, saya tertarik dengan layanan *Carter Drop Bandara*. Mohon informasi tarif dan ketersediaan armadanya.',
  },
  {
    id: 'reguler',
    title: 'Reguler / Door to Door',
    accent: false,
    desc: 'Layanan travel reguler hemat per kursi dengan sistem antar jemput langsung dari depan rumah hingga sampai alamat tujuan tanpa oper kendaraan.',
    waMessage:
      'Halo Admin JBTRANS Travel, saya ingin pesan layanan *Reguler / Door to Door*. Mohon info jadwal keberangkatannya.',
  },
  {
    id: 'wisata',
    title: 'Perjalanan Wisata / Ziarah',
    accent: false,
    desc: 'Sewa armada beserta driver untuk rombongan keluarga, wisata luar kota, maupun agenda ziarah dengan kenyamanan kabin luas dan rute fleksibel.',
    waMessage:
      'Halo Admin JBTRANS Travel, saya ingin tanya paket *Perjalanan Wisata / Ziarah*. Mohon info armada dan harganya.',
  },
  {
    id: 'dinas',
    title: 'Perjalanan Dinas',
    accent: true,
    desc: 'Transportasi profesional, rapi, dan tepat waktu untuk kebutuhan kunjungan kerja, rapat kantor, maupun perjalanan instansi di Jawa Barat dan Jabodetabek.',
    waMessage:
      'Halo Admin JBTRANS Travel, saya ingin menanyakan layanan *Perjalanan Dinas*. Mohon informasi lebih lanjut.',
  },
];

export const ROUTE_CATEGORIES = [
  { id: 'all', label: 'Semua Rute' },
  { id: 'sukabumi', label: 'Sukabumi' },
  { id: 'cianjur', label: 'Cianjur' },
  { id: 'bandung', label: 'Bandung' },
];

export const ROUTES = [
  // Sukabumi (5 Rute)
  {
    id: 'sukabumi-soeta',
    city: 'sukabumi',
    origin: 'Sukabumi',
    destination: 'Bandara Soeta',
    tags: ['Jemput Depan Rumah', 'Reguler & Drop'],
  },
  {
    id: 'sukabumi-tangerang',
    city: 'sukabumi',
    origin: 'Sukabumi',
    destination: 'Tangerang',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },
  {
    id: 'sukabumi-jakarta',
    city: 'sukabumi',
    origin: 'Sukabumi',
    destination: 'Jakarta',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },
  {
    id: 'sukabumi-bekasi',
    city: 'sukabumi',
    origin: 'Sukabumi',
    destination: 'Bekasi',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },
  {
    id: 'sukabumi-depok',
    city: 'sukabumi',
    origin: 'Sukabumi',
    destination: 'Depok',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },

  // Cianjur (5 Rute)
  {
    id: 'cianjur-soeta',
    city: 'cianjur',
    origin: 'Cianjur',
    destination: 'Bandara Soeta',
    tags: ['Jemput Depan Rumah', 'Reguler & Drop'],
  },
  {
    id: 'cianjur-tangerang',
    city: 'cianjur',
    origin: 'Cianjur',
    destination: 'Tangerang',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },
  {
    id: 'cianjur-jakarta',
    city: 'cianjur',
    origin: 'Cianjur',
    destination: 'Jakarta',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },
  {
    id: 'cianjur-bekasi',
    city: 'cianjur',
    origin: 'Cianjur',
    destination: 'Bekasi',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },
  {
    id: 'cianjur-depok',
    city: 'cianjur',
    origin: 'Cianjur',
    destination: 'Depok',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },

  // Bandung (4 Rute)
  {
    id: 'bandung-soeta',
    city: 'bandung',
    origin: 'Bandung',
    destination: 'Bandara Soeta',
    tags: ['Jemput Depan Rumah', 'Reguler & Drop'],
  },
  {
    id: 'bandung-tangerang',
    city: 'bandung',
    origin: 'Bandung',
    destination: 'Tangerang',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },
  {
    id: 'bandung-jakarta',
    city: 'bandung',
    origin: 'Bandung',
    destination: 'Jakarta',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },
  {
    id: 'bandung-bekasi',
    city: 'bandung',
    origin: 'Bandung',
    destination: 'Bekasi',
    tags: ['Jemput Depan Rumah', 'Antar Alamat'],
  },
];

export const MAP_NODES = [
  { id: 'soeta', label: 'Bandara Soeta', shortLabel: 'Soeta ✈', x: 165, y: 108, type: 'airport' },
  { id: 'tangerang', label: 'Tangerang', shortLabel: 'Tangerang', x: 195, y: 168, type: 'dest' },
  { id: 'jakarta', label: 'Jakarta', shortLabel: 'Jakarta', x: 292, y: 142, type: 'dest' },
  { id: 'bekasi', label: 'Bekasi', shortLabel: 'Bekasi', x: 382, y: 158, type: 'dest' },
  { id: 'depok', label: 'Depok', shortLabel: 'Depok', x: 295, y: 218, type: 'dest' },
  { id: 'sukabumi', label: 'Sukabumi', shortLabel: 'Sukabumi', x: 232, y: 318, type: 'origin' },
  { id: 'cianjur', label: 'Cianjur', shortLabel: 'Cianjur', x: 358, y: 306, type: 'origin' },
  { id: 'bandung', label: 'Bandung', shortLabel: 'Bandung', x: 492, y: 292, type: 'origin' },
];

export const MAP_CONNECTIONS = [
  // Sukabumi
  { id: 'm-skb-soeta', city: 'sukabumi', from: 'sukabumi', to: 'soeta', path: 'M 232 318 Q 148 228 165 108' },
  { id: 'm-skb-tng', city: 'sukabumi', from: 'sukabumi', to: 'tangerang', path: 'M 232 318 Q 186 248 195 168' },
  { id: 'm-skb-jkt', city: 'sukabumi', from: 'sukabumi', to: 'jakarta', path: 'M 232 318 Q 248 232 292 142' },
  { id: 'm-skb-bks', city: 'sukabumi', from: 'sukabumi', to: 'bekasi', path: 'M 232 318 Q 312 258 382 158' },
  { id: 'm-skb-dpk', city: 'sukabumi', from: 'sukabumi', to: 'depok', path: 'M 232 318 Q 262 272 295 218' },
  // Cianjur
  { id: 'm-cjr-soeta', city: 'cianjur', from: 'cianjur', to: 'soeta', path: 'M 358 306 Q 230 220 165 108' },
  { id: 'm-cjr-tng', city: 'cianjur', from: 'cianjur', to: 'tangerang', path: 'M 358 306 Q 260 245 195 168' },
  { id: 'm-cjr-jkt', city: 'cianjur', from: 'cianjur', to: 'jakarta', path: 'M 358 306 Q 315 225 292 142' },
  { id: 'm-cjr-bks', city: 'cianjur', from: 'cianjur', to: 'bekasi', path: 'M 358 306 Q 382 232 382 158' },
  { id: 'm-cjr-dpk', city: 'cianjur', from: 'cianjur', to: 'depok', path: 'M 358 306 Q 326 262 295 218' },
  // Bandung
  { id: 'm-bdg-soeta', city: 'bandung', from: 'bandung', to: 'soeta', path: 'M 492 292 Q 332 165 165 108' },
  { id: 'm-bdg-tng', city: 'bandung', from: 'bandung', to: 'tangerang', path: 'M 492 292 Q 350 212 195 168' },
  { id: 'm-bdg-jkt', city: 'bandung', from: 'bandung', to: 'jakarta', path: 'M 492 292 Q 406 196 292 142' },
  { id: 'm-bdg-bks', city: 'bandung', from: 'bandung', to: 'bekasi', path: 'M 492 292 Q 452 214 382 158' },
];

export const STEPS = [
  {
    badge: '01',
    title: 'Pilih Rute & Klik WA',
    desc: 'Pilih rute perjalanan atau jenis layanan yang Anda butuhkan, lalu klik tombol WhatsApp untuk langsung terhubung ke admin 24 jam.',
  },
  {
    badge: '02',
    title: 'Konfirmasi Jadwal & Lokasi',
    desc: 'Informasikan tanggal berangkat, jumlah penumpang, dan kirim share lokasi penjemputan serta alamat tujuan Anda.',
  },
  {
    badge: '03',
    title: 'Jemput di Depan Rumah',
    desc: 'Driver profesional JBTRANS akan menghubungi Anda sebelum tiba dan menjemput langsung di depan pintu rumah tepat waktu.',
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'Apakah penjemputan benar-benar langsung dari rumah (Door-to-Door)?',
    answer:
      'Ya, layanan utama JBTRANS Travel adalah antar jemput rumah ke rumah (door-to-door) untuk seluruh rute Sukabumi, Cianjur, dan Bandung menuju Bandara Soekarno-Hatta maupun area Jabodetabek (PP).',
    defaultOpen: true,
  },
  {
    id: 'faq-2',
    question:
      'Apakah bisa memesan penjemputan dari Bandara Soekarno-Hatta menuju Sukabumi, Cianjur, atau Bandung?',
    answer:
      'Tentu bisa. Anda cukup menginformasikan jadwal mendarat (landing) dan nomor terminal melalui WhatsApp admin kami agar driver siap menjemput sesuai waktu kedatangan Anda.',
    defaultOpen: false,
  },
  {
    id: 'faq-3',
    question: 'Bagaimana jika saya ingin menyewa 1 mobil penuh (Carter Privat)?',
    answer:
      'Kami menyediakan layanan Carter Drop Bandara, Perjalanan Wisata/Ziarah, dan Perjalanan Dinas dengan jadwal keberangkatan yang sepenuhnya mengikuti kebutuhan Anda. Silakan klik tombol WhatsApp untuk penawaran harga terbaik.',
    defaultOpen: false,
  },
];

export const FOOTER_SERVICES = [
  {
    label: 'Carter Drop Bandara',
    waMessage: 'Halo JBTRANS Travel, saya ingin pesan Carter Drop Bandara.',
  },
  {
    label: 'Reguler / Door to Door',
    waMessage: 'Halo JBTRANS Travel, saya ingin pesan Reguler Door to Door.',
  },
  {
    label: 'Perjalanan Wisata / Ziarah',
    waMessage: 'Halo JBTRANS Travel, saya ingin tanya Perjalanan Wisata / Ziarah.',
  },
  {
    label: 'Perjalanan Dinas',
    waMessage: 'Halo JBTRANS Travel, saya ingin tanya layanan Perjalanan Dinas.',
  },
];

// Data ulasan pelanggan (ganti dengan testimoni asli dari WhatsApp / Google Maps bila sudah tersedia)
export const CUSTOMER_REVIEWS = [
  {
    id: 'review-1',
    name: 'Rizky Pratama',
    city: 'Sukabumi',
    route: 'Sukabumi → Bandara Soekarno-Hatta',
    service: 'Carter Drop Bandara',
    rating: 5,
    featured: true,
    quote:
      'Penjemputan jam 3 pagi dari rumah tepat waktu banget. Unit HiAce bersih, AC dingin, dan driver bawa mobilnya halus jadi bisa istirahat sampai Terminal 3.',
  },
  {
    id: 'review-2',
    name: 'Nadia Kusuma',
    city: 'Jakarta Selatan',
    route: 'Jakarta → Sukabumi',
    service: 'Reguler Door-to-Door',
    rating: 5,
    featured: false,
    quote:
      'Admin WhatsApp fast response 24 jam. Dijemput langsung depan kantor tanpa perlu oper kendaraan lagi sampai rumah di Sukabumi.',
  },
  {
    id: 'review-3',
    name: 'Hendra Wijaya',
    city: 'Cianjur',
    route: 'Cianjur → Bandara Soekarno-Hatta',
    service: 'Reguler Door-to-Door',
    rating: 5,
    featured: false,
    quote:
      'Sudah tiga kali langganan buat kejar flight pagi dari Cianjur. Jadwal selalu terpantau dan drivernya paham jalur tol alternatif.',
  },
  {
    id: 'review-4',
    name: 'Siti Rahmawati',
    city: 'Bandung',
    route: 'Bandung → Jakarta Pusat',
    service: 'Perjalanan Dinas',
    rating: 5,
    featured: true,
    quote:
      'Dipakai tim kantor untuk perjalanan dinas ke Jakarta. Kabin lega, nyaman untuk kerja di jalan, dan langsung dapat invoice serta kwitansi resmi untuk reimburse.',
  },
];
