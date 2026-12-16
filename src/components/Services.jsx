import { BriefcaseIcon, CompassIcon, HomeIcon, PlaneIcon } from './Icons';
import { SERVICES, buildWhatsAppUrl } from '../data/travelData';

const SERVICE_ICONS = {
  'carter-bandara': PlaneIcon,
  reguler: HomeIcon,
  wisata: CompassIcon,
  dinas: BriefcaseIcon,
};

export default function Services() {
  return (
    <section id="layanan" className="section section--tinted">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Solusi Transportasi Lengkap untuk Setiap Kebutuhan</h2>
          <p className="section-desc">
            Dari perjalanan reguler per kursi hingga carter privat untuk bandara, wisata keluarga,
            maupun perjalanan dinas kantor.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => {
            const IconComponent = SERVICE_ICONS[service.id];
            return (
              <article key={service.id} className="service-card">
                <div
                  className={`service-card__icon ${
                    service.accent ? 'service-card__icon--accent' : ''
                  }`}
                  aria-hidden="true"
                >
                  <IconComponent size={26} />
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.desc}</p>
                <a
                  href={buildWhatsAppUrl(service.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-card__link"
                >
                  Pesan via WA →
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
