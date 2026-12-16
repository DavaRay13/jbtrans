import { ArrowRight } from 'lucide-react';
import ChromaGrid from './ChromaGrid';
import MeshDriftBackground from './MeshDriftBackground';
import { buildWhatsAppUrl } from '../data/travelData';

const DESTINATION_ITEMS = [
  {
    image: '', // Isi path asset foto di sini nanti, misal: '/images/destinations/soeta.jpg'
    title: 'Bandara Soekarno-Hatta',
    subtitle: 'Drop & Jemput Terminal 1, 2, 3 • 24 Jam',
    badge: 'Bandara',
    accent: '#D59E43',
    rating: 5,
    ctaLabel: 'Pesan via WA',
    url: buildWhatsAppUrl(
      'Halo Admin JBTRANS Travel, saya ingin pesan travel tujuan *Bandara Soekarno-Hatta*. Mohon info jadwal & tarifnya.'
    ),
  },
  {
    image: '', // Isi path asset foto di sini nanti
    title: 'Jakarta',
    subtitle: 'Pusat, Selatan, Timur, Barat & Utara',
    badge: 'Ibu Kota',
    accent: '#D59E43',
    rating: 5,
    ctaLabel: 'Pesan via WA',
    url: buildWhatsAppUrl(
      'Halo Admin JBTRANS Travel, saya ingin pesan travel tujuan *Jakarta*. Mohon info jadwal & tarifnya.'
    ),
  },
  {
    image: '', // Isi path asset foto di sini nanti
    title: 'Bandung',
    subtitle: 'Kota Bandung, Cimahi & Sekitarnya',
    badge: 'Jawa Barat',
    accent: '#D59E43',
    rating: 5,
    ctaLabel: 'Pesan via WA',
    url: buildWhatsAppUrl(
      'Halo Admin JBTRANS Travel, saya ingin pesan travel tujuan *Bandung*. Mohon info jadwal & tarifnya.'
    ),
  },
  {
    image: '', // Isi path asset foto di sini nanti
    title: 'Tangerang',
    subtitle: 'Kota Tangerang, BSD, Serpong & Tangsel',
    badge: 'Jabodetabek',
    accent: '#D59E43',
    rating: 5,
    ctaLabel: 'Pesan via WA',
    url: buildWhatsAppUrl(
      'Halo Admin JBTRANS Travel, saya ingin pesan travel tujuan *Tangerang*. Mohon info jadwal & tarifnya.'
    ),
  },
  {
    image: '', // Isi path asset foto di sini nanti
    title: 'Bekasi',
    subtitle: 'Bekasi Kota, Cikarang & Sekitarnya',
    badge: 'Jabodetabek',
    accent: '#D59E43',
    rating: 5,
    ctaLabel: 'Pesan via WA',
    url: buildWhatsAppUrl(
      'Halo Admin JBTRANS Travel, saya ingin pesan travel tujuan *Bekasi*. Mohon info jadwal & tarifnya.'
    ),
  },
  {
    image: '', // Isi path asset foto di sini nanti
    title: 'Depok',
    subtitle: 'Margonda, UI, Sawangan & Sekitarnya',
    badge: 'Jabodetabek',
    accent: '#D59E43',
    rating: 5,
    ctaLabel: 'Pesan via WA',
    url: buildWhatsAppUrl(
      'Halo Admin JBTRANS Travel, saya ingin pesan travel tujuan *Depok*. Mohon info jadwal & tarifnya.'
    ),
  },
];

export default function RoutesSection() {
  return (
    <section id="rute" className="section section--rute-banner">
      <div className="route-full-banner">
        <img
          src="/images/jbtranstourtravelrute.png"
          alt="Rute Travel JBTRANS Door-to-Door"
          className="route-full-banner__img"
        />
        <img
          src="/images/jbtransslider2.png"
          alt="Layanan dan Armada JBTRANS Travel"
          className="route-full-banner__img"
        />
      </div>

      <div className="route-destinations-wrap">
        <MeshDriftBackground />
        <div className="route-destinations-scrim" aria-hidden="true" />
        <div className="container relative z-[1]">
          <div className="route-destinations">
            <div className="section-header route-destinations__header">
              <h2 className="section-title">Pesan ke Kota Tujuan Mu</h2>
              <p className="section-desc">
                Pilih destinasi perjalanan Anda dari Sukabumi, Cianjur, maupun Bandung menuju
                Jabodetabek dan Bandara Soekarno-Hatta dengan layanan antar jemput door-to-door.
              </p>
              <a href="#pesan-travel" className="btn btn--primary route-destinations__cta">
                Pesan Sekarang
                <ArrowRight size={16} />
              </a>
            </div>

            <ChromaGrid
              items={DESTINATION_ITEMS}
              columns={3}
              minCardWidth={140}
              gap={14}
              radius={260}
              aspectRatio="4 / 3"
              cardRadius={18}
              theme="dark"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
