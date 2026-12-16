import AccordionGallery from './AccordionGallery';

const FLEET_GALLERY_ITEMS = [
  {
    image: '/images/fleet/hiace-premio.png',
    label: 'Toyota HiAce Premio',
    alt: 'Armada Eksekutif Toyota HiAce Premio JBTRANS Travel',
    link: '#pesan-travel',
  },
  {
    image: '/images/fleet/hiace-commuter.png',
    label: 'Toyota HiAce Commuter',
    alt: 'Armada Toyota HiAce Commuter JBTRANS Travel',
    link: '#pesan-travel',
  },
  {
    image: '/images/fleet/elf-long.png',
    label: 'Isuzu Elf Long',
    alt: 'Armada Isuzu Elf Long JBTRANS Travel',
    link: '#pesan-travel',
  },
  {
    image: '/images/fleet/innova-reborn.png',
    label: 'Toyota Innova Reborn',
    alt: 'Armada Premium MPV Toyota Innova Reborn JBTRANS Travel',
    link: '#pesan-travel',
  },
  {
    image: '/images/fleet/xpander.png',
    label: 'Mitsubishi Xpander',
    alt: 'Armada Mitsubishi Xpander JBTRANS Travel',
    link: '#pesan-travel',
  },
  {
    image: '/images/fleet/xl7.png',
    label: 'Suzuki XL7',
    alt: 'Armada Suzuki XL7 JBTRANS Travel',
    link: '#pesan-travel',
  },
  {
    image: '/images/fleet/avanza.png',
    label: 'Toyota Avanza',
    alt: 'Armada Toyota Avanza JBTRANS Travel',
    link: '#pesan-travel',
  },
  {
    image: '/images/fleet/calya.png',
    label: 'Toyota Calya',
    alt: 'Armada Toyota Calya JBTRANS Travel',
    link: '#pesan-travel',
  },
];

export default function FleetSection() {
  return (
    <section id="armada" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Galeri Armada JBTRANS Travel</h2>
          <p className="section-desc">
            Arahkan kursor atau ketuk panel armada di bawah ini untuk melihat unit kendaraan
            terawat kami yang siap menjemput langsung ke depan rumah Anda.
          </p>
        </div>

        <AccordionGallery
          items={FLEET_GALLERY_ITEMS}
          defaultIndex={0}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#D59E43"
          overlayColor="#082B2A"
          textColor="#FFFFFF"
          height={460}
          gap={10}
          radius={16}
        />
      </div>
    </section>
  );
}
