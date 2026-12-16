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
