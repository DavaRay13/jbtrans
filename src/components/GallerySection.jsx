import { useEffect, useState } from 'react';
import FadeContent from './FadeContent';
import CircularCarousel from './CircularCarousel';

// Isi properti `src` pada masing-masing item saat foto galeri sudah siap
const GALLERY_ITEMS = [
  {
    src: '',
    alt: 'Penjemputan Door-to-Door JBTRANS',
    title: 'Penjemputan Door-to-Door',
    subtitle: 'Layanan jemput langsung di alamat rumah penumpang',
  },
  {
    src: '',
    alt: 'Antar Jemput Bandara Soeta JBTRANS',
    title: 'Antar Jemput Bandara Soeta',
    subtitle: 'Pengantaran tepat waktu Terminal 1, 2, dan 3',
  },
  {
    src: '',
    alt: 'Kenyamanan Kabin Eksekutif JBTRANS',
    title: 'Kenyamanan Kabin Eksekutif',
    subtitle: 'Interior bersih, wangi, dan kursi reclining nyaman',
  },
  {
    src: '',
    alt: 'Perjalanan Dinas dan Rombongan JBTRANS',
    title: 'Perjalanan Dinas & Rombongan',
    subtitle: 'Armada siap untuk agenda kantor maupun keluarga',
  },
  {
    src: '',
    alt: 'Keberangkatan Setiap Hari JBTRANS',
    title: 'Keberangkatan Setiap Hari',
    subtitle: 'Rute Sukabumi, Cianjur, Bandung - Jabodetabek',
  },
  {
    src: '',
    alt: 'Driver Ramah dan Profesional JBTRANS',
    title: 'Driver Ramah & Profesional',
    subtitle: 'Berpengalaman menguasai rute tol dan jalur alternatif',
  },
];

export default function GallerySection() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section id="galeri" className="section">
      <div className="container">
        <FadeContent
          effect="mist"
          duration={1.4}
          ease="power2.out"
          stagger={0.1}
          threshold={0.1}
          className="section-header"
        >
          <h2 className="section-title">Momen &amp; Dokumentasi Layanan JBTRANS</h2>
          <p className="section-desc">
            Sekilas dokumentasi aktivitas penjemputan, kenyamanan kabin armada, dan perjalanan
            pelanggan bersama JBTRANS Travel.
          </p>
        </FadeContent>
      </div>

      <div className="relative h-[500px] w-full px-2 sm:h-[600px] sm:px-6 lg:h-[700px]">
        <CircularCarousel
          items={GALLERY_ITEMS}
          preset="cylinder"
          intro="rise"
          cardWidth={isMobile ? 280 : 340}
          aspectRatio={1}
          gap={isMobile ? 20 : 32}
          speed={14}
          fadeColor="#0D4341"
          captions
        />
      </div>
    </section>
  );
}
