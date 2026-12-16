const STRIP_ITEMS = [
  'Antar Jemput Door-to-Door',
  'Armada Terawat & Nyaman',
  'Reservasi Siaga 24 Jam',
  'Jawa Barat ↔ Jabodetabek & Soeta',
];

export default function SectionDivider({
  variant = 'wave',
  topBg = '#FFFFFF',
  bottomBg = '#EBF3F2',
  flip = false,
}) {
  if (variant === 'strip') {
    return (
      <div className="teal-divider-strip" role="presentation">
        <div className="teal-divider-strip__track">
          <div className="container teal-divider-strip__group">
            {STRIP_ITEMS.map((item) => (
              <span key={item} className="teal-divider-strip__item">
                <span className="teal-divider-strip__dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
          <div className="teal-divider-strip__group teal-divider-strip__group--clone" aria-hidden="true">
            {STRIP_ITEMS.map((item) => (
              <span key={`clone-${item}`} className="teal-divider-strip__item">
                <span className="teal-divider-strip__dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`teal-divider-band ${flip ? 'teal-divider-band--flip' : ''}`}
      style={{ backgroundColor: '#D59E43' }}
      aria-hidden="true"
    >
      <svg
        className="teal-divider-band__svg"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
      >
        {variant === 'curve' ? (
          <>
            <path d="M0,0 L1440,0 L1440,22 Q720,56 0,22 Z" fill={topBg} />
            <path
              d="M0,22 Q720,56 1440,22"
              fill="none"
              stroke="#D59E43"
              strokeWidth="2.5"
              opacity="0.75"
            />
            <path d="M0,72 L1440,72 L1440,52 Q720,24 0,52 Z" fill={bottomBg} />
          </>
        ) : (
          <>
            <path
              d="M0,0 L1440,0 L1440,18 C1080,46 360,4 0,30 Z"
              fill={topBg}
            />
            <path
              d="M0,30 C360,4 1080,46 1440,18"
              fill="none"
              stroke="#D59E43"
              strokeWidth="2.5"
              opacity="0.75"
            />
            <path
              d="M0,72 L1440,72 L1440,48 C1080,26 360,64 0,44 Z"
              fill={bottomBg}
            />
          </>
        )}
      </svg>
    </div>
  );
}
