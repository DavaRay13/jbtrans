import { ClockIcon, DriverCheckIcon, VanFeatureIcon } from './Icons';
import { FEATURES } from '../data/travelData';

const FEATURE_ICONS = {
  armada: VanFeatureIcon,
  driver: DriverCheckIcon,
  'layanan-24': ClockIcon,
};

export default function Features() {
  return (
    <section id="keunggulan" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Mengapa Memilih JBTRANS Travel?</h2>
          <p className="section-desc">
            Kami berkomitmen menghadirkan pengalaman perjalanan antar kota dan bandara yang aman,
            tepat waktu, serta nyaman dari depan pintu rumah Anda.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((feature) => {
            const IconComponent = FEATURE_ICONS[feature.id];
            return (
              <article key={feature.id} className="feature-card">
                <div className="feature-card__top">
                  <span className="feature-card__num">{feature.num}</span>
                  <span className="feature-card__icon" aria-hidden="true">
                    <IconComponent size={28} />
                  </span>
                </div>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__desc">{feature.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
