import { useEffect, useState } from 'react';
import {
  MAP_CONNECTIONS,
  MAP_NODES,
  MAPS_URL,
  OFFICE_ADDRESS,
  ROUTES,
  ROUTE_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/travelData';
import { MapPinIcon, WhatsAppIcon } from './Icons';

function InteractiveRouteMap({ activeCity, onSelectCity, isExpanded = false }) {
  const visibleConnections =
    activeCity === 'all'
      ? MAP_CONNECTIONS
      : MAP_CONNECTIONS.filter((conn) => conn.city === activeCity);

  return (
    <svg
      className={`map-svg ${isExpanded ? 'map-svg--expanded' : ''}`}
      viewBox="0 0 640 390"
      role="img"
      aria-label="Peta Jangkauan Rute JBTRANS Travel Jawa Barat ke Bandara Soeta dan Jabodetabek"
    >
      <defs>
        <linearGradient id="mapSeaGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#092422" />
          <stop offset="100%" stopColor="#0F3936" />
        </linearGradient>
        <linearGradient id="mapLandGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16504C" />
          <stop offset="100%" stopColor="#1B5E5A" />
        </linearGradient>
        <filter id="routeGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Latar Laut / Kanvas */}
      <rect width="640" height="390" fill="url(#mapSeaGrad)" rx="16" />

      {/* Grid Radar Halus */}
      <g stroke="rgba(226, 232, 240, 0.06)" strokeWidth="1">
        <line x1="0" y1="95" x2="640" y2="95" />
        <line x1="0" y1="195" x2="640" y2="195" />
        <line x1="0" y1="295" x2="640" y2="295" />
        <line x1="160" y1="0" x2="160" y2="390" />
        <line x1="320" y1="0" x2="320" y2="390" />
        <line x1="480" y1="0" x2="480" y2="390" />
      </g>

      {/* Siluet Daratan Jabodetabek & Jawa Barat */}
      <path
        d="M 72 135 C 96 92, 162 72, 238 82 C 286 88, 338 96, 404 108 C 472 120, 542 146, 578 198 C 594 224, 586 286, 558 326 C 516 364, 424 366, 344 358 C 254 350, 174 356, 118 324 C 76 298, 56 184, 72 135 Z"
        fill="url(#mapLandGrad)"
        stroke="rgba(214, 159, 68, 0.35)"
        strokeWidth="2"
      />

      {/* Jalur Non-Aktif (Latar Belakang) */}
      <g>
        {MAP_CONNECTIONS.map((conn) => (
          <path
            key={`bg-${conn.id}`}
            d={conn.path}
            fill="none"
            stroke="rgba(226, 232, 240, 0.14)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
        ))}
      </g>

      {/* Jalur Aktif Beranimasi */}
      <g filter="url(#routeGlow)">
        {visibleConnections.map((conn, idx) => (
          <g key={conn.id}>
            <path
              d={conn.path}
              fill="none"
              stroke="#D69F44"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="8 8"
              className="map-route-flow"
            />
            <circle r="4.2" fill="#25D366" stroke="#FFFFFF" strokeWidth="1.2">
              <animateMotion
                dur={`${2.6 + (idx % 3) * 0.55}s`}
                repeatCount="indefinite"
                path={conn.path}
              />
            </circle>
          </g>
        ))}
      </g>

      {/* Titik Kota & Bandara */}
      {MAP_NODES.map((node) => {
        const isOrigin = node.type === 'origin';
        const isAirport = node.type === 'airport';
        const isSelectedOrigin = isOrigin && activeCity === node.id;

        return (
          <g
            key={node.id}
            transform={`translate(${node.x}, ${node.y})`}
            className={isOrigin ? 'map-node map-node--clickable' : 'map-node'}
            onClick={isOrigin ? () => onSelectCity(node.id) : undefined}
          >
            {/* Ring Denyut */}
            {(isOrigin || isAirport) && (
              <circle
                r={isSelectedOrigin ? 18 : 14}
                fill={isAirport ? 'rgba(37, 211, 102, 0.22)' : 'rgba(214, 159, 68, 0.24)'}
                className="map-node__pulse"
              />
            )}

            {/* Titik Utama */}
            <circle
              r={isOrigin ? 8 : isAirport ? 8 : 6}
              fill={
                isSelectedOrigin
                  ? '#25D366'
                  : isOrigin
                  ? '#D59E43'
                  : isAirport
                  ? '#25D366'
                  : '#FFFFFF'
              }
              stroke="#0C2E2C"
              strokeWidth="2.2"
            />

            {/* Label Nama Kota */}
            <g transform={`translate(0, ${isOrigin ? 24 : -16})`}>
              <rect
                x="-44"
                y="-11"
                width="88"
                height="20"
                rx="10"
                fill={
                  isSelectedOrigin
                    ? '#D59E43'
                    : isAirport
                    ? 'rgba(12, 46, 44, 0.92)'
                    : 'rgba(12, 46, 44, 0.84)'
                }
                stroke={isSelectedOrigin ? '#FFFFFF' : 'rgba(214, 159, 68, 0.4)'}
                strokeWidth="1"
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="10.5"
                fontWeight="700"
                fill={isSelectedOrigin ? '#0C2E2C' : '#FFFFFF'}
              >
                {node.shortLabel}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export default function RouteMapSection() {
  const [activeCity, setActiveCity] = useState('all');
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  useEffect(() => {
    if (!isMapModalOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMapModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMapModalOpen]);

  const activeRoutes =
    activeCity === 'all' ? ROUTES : ROUTES.filter((route) => route.city === activeCity);

  const cityNameMap = {
    all: 'Semua Kota Jawa Barat',
    sukabumi: 'Sukabumi',
    cianjur: 'Cianjur',
    bandung: 'Bandung',
  };

  const quickWaUrl = buildWhatsAppUrl(
    `Halo Admin JBTRANS Travel, saya ingin memesan travel dari *${cityNameMap[activeCity]}*. Mohon info jadwal dan tarifnya.`
  );

  return (
    <section id="peta-rute" className="section section--tinted">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Peta Rute Interaktif Jawa Barat &amp; Jabodetabek</h2>
          <p className="section-desc">
            Ketuk kota asal pada peta atau filter di bawah ini untuk melihat jalur layanan
            door-to-door kami, atau buka peta penuh untuk detail rute dan lokasi kantor.
          </p>
        </div>

        <div className="map-card">
          <div className="map-card__toolbar">
            <div className="map-filter-pills" role="tablist" aria-label="Filter jalur peta">
              {ROUTE_CATEGORIES.map((category) => {
                const isActive = activeCity === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`map-pill ${isActive ? 'map-pill--active' : ''}`}
                    onClick={() => setActiveCity(category.id)}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="btn btn--navy btn--sm map-open-btn"
              onClick={() => setIsMapModalOpen(true)}
            >
              <MapPinIcon size={17} />
              Buka Peta
            </button>
          </div>

          <div className="map-card__grid">
            <div className="map-stage">
              <InteractiveRouteMap activeCity={activeCity} onSelectCity={setActiveCity} />
              <div className="map-legend">
                <span>
                  <i className="map-legend__dot map-legend__dot--origin" /> Kota Jemput (Klik)
                </span>
                <span>
                  <i className="map-legend__dot map-legend__dot--airport" /> Bandara Soeta &amp; Armada
                </span>
                <span>
                  <i className="map-legend__dot map-legend__dot--dest" /> Area Jabodetabek
                </span>
              </div>
            </div>

            <div className="map-panel">
              <div className="map-panel__eyebrow">Jangkauan Aktif ({activeRoutes.length} Rute)</div>
              <h3 className="map-panel__title">{cityNameMap[activeCity]} ⇄ Jabodetabek &amp; Soeta</h3>
              <p className="map-panel__desc">
                Semua rute melayani penjemputan langsung di depan rumah (Door-to-Door) dan pengantaran
                ke alamat tujuan setiap hari 24 jam.
              </p>

              <ul className="map-panel__routes">
                {activeRoutes.slice(0, 5).map((route) => (
                  <li key={route.id}>
                    <span>
                      {route.origin} ⇄ {route.destination}
                    </span>
                    <span className="map-panel__badge">PP</span>
                  </li>
                ))}
              </ul>

              <div className="map-panel__actions">
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--wa btn--full"
                >
                  <WhatsAppIcon size={18} />
                  Pesan Rute {cityNameMap[activeCity]} via WA
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--sm btn--full"
                >
                  Lokasi Kantor di Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isMapModalOpen && (
        <div
          className="map-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="map-modal-title"
          onClick={() => setIsMapModalOpen(false)}
        >
          <div className="map-modal" onClick={(e) => e.stopPropagation()}>
            <div className="map-modal__header">
              <div>
                <h3 id="map-modal-title" className="map-modal__title">
                  Peta Rute JBTRANS Travel
                </h3>
                <p className="map-modal__sub">Kantor: {OFFICE_ADDRESS}</p>
              </div>
              <button
                type="button"
                className="map-modal__close"
                aria-label="Tutup peta"
                onClick={() => setIsMapModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="map-modal__body">
              <div className="map-filter-pills" style={{ marginBottom: '14px' }}>
                {ROUTE_CATEGORIES.map((category) => {
                  const isActive = activeCity === category.id;
                  return (
                    <button
                      key={`modal-${category.id}`}
                      type="button"
                      className={`map-pill ${isActive ? 'map-pill--active' : ''}`}
                      onClick={() => setActiveCity(category.id)}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              <InteractiveRouteMap
                activeCity={activeCity}
                onSelectCity={setActiveCity}
                isExpanded
              />
            </div>

            <div className="map-modal__footer">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--sm"
              >
                <MapPinIcon size={17} />
                Buka Kantor di Google Maps
              </a>
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--wa btn--sm"
              >
                <WhatsAppIcon size={17} />
                Booking via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
