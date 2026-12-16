import { useState } from 'react';
import { WhatsAppIcon } from './Icons';
import { NAV_LINKS, buildWhatsAppUrl } from '../data/travelData';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navWaUrl = buildWhatsAppUrl(
    'Halo Admin JBTRANS Travel, saya ingin tanya jadwal dan pemesanan travel door to door.'
  );

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#beranda" className="brand" aria-label="JBTRANS Travel Beranda">
          <img
            src="/images/jbtrans-logo.png"
            alt="Logo JBTRANS Travel"
            className="brand__logo"
          />
          <span className="brand__wordmark">
            <span className="brand__main">
              <span className="brand__jb">JB</span>
              <span className="brand__trans">TRANS</span>
            </span>
            <span className="brand__sub">Travel</span>
          </span>
        </a>

        <button
          type="button"
          className={`nav-toggle-btn ${isMenuOpen ? 'nav-toggle-btn--open' : ''}`}
          aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`nav-menu ${isMenuOpen ? 'nav-menu--open' : ''}`}
          aria-label="Navigasi Utama"
        >
          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={navWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--wa btn--sm"
            onClick={closeMenu}
          >
            <WhatsAppIcon size={17} />
            Chat WA 24 Jam
          </a>
        </nav>
      </div>
    </header>
  );
}
