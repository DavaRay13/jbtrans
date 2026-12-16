import { useEffect, useRef, useState } from 'react';
import CometDial from './CometDial';

const MOBILE_MQ = '(max-width: 639px)';

const SOCIAL_METRICS = [
  {
    id: 'passengers',
    label: 'Penumpang Terlayani',
    desc: 'Telah mengantar ribuan penumpang rute Jawa Barat, Jabodetabek & Bandara Soeta.',
    target: 8,
    min: 0,
    max: 10,
    step: 1,
    unit: 'K+',
  },
  {
    id: 'punctuality',
    label: 'Ketepatan Waktu Jemput',
    desc: 'Penjemputan door-to-door terjadwal sesuai jam keberangkatan & jadwal flight.',
    target: 98,
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
  },
  {
    id: 'rating',
    label: 'Rating Kepuasan',
    desc: 'Penilaian pelanggan untuk kenyamanan kabin, kebersihan unit & keramahan driver.',
    target: 4.9,
    min: 0,
    max: 5,
    step: 0.1,
    unit: '/5',
  },
];

export default function SocialProofSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(MOBILE_MQ).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="social-proof"
      aria-label="Kepercayaan Pelanggan JBTRANS"
      className="relative w-full overflow-hidden"
    >
      <div className="grid w-full grid-cols-3 gap-0">
        {SOCIAL_METRICS.map((metric) => (
          <article
            key={metric.id}
            className="flex min-w-0 flex-col items-center justify-center border-y border-r border-[#D59E43]/25 bg-[#0A3533]/90 px-2 py-5 text-center transition-colors last:border-r-0 hover:bg-[#0D4341] sm:px-6 sm:py-10 lg:px-8 lg:py-12"
          >
            <CometDial
              value={visible ? metric.target : metric.min}
              defaultValue={metric.min}
              min={metric.min}
              max={metric.max}
              step={metric.step}
              unit={metric.unit}
              label={metric.label}
              accent="#D59E43"
              ink="#FFFFFF"
              size={isMobile ? 96 : 196}
              sweep={300}
              thickness={isMobile ? 4.5 : 6}
              speed={28}
              tapBounce={0.18}
              flickBounce={0.1}
              cometReach={170}
              cometWidth={isMobile ? 6 : 10}
            />

            <h3 className="mt-2.5 text-[11px] leading-tight font-bold text-white sm:mt-4 sm:text-base lg:text-lg">
              {metric.label}
            </h3>
            <p className="mt-1.5 hidden max-w-[280px] text-xs leading-relaxed text-[#CBD5E1]/90 sm:block sm:text-sm">
              {metric.desc}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
