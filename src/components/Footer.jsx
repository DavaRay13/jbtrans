import {
  FOOTER_SERVICES,
  OFFICE_ADDRESS,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from '../data/travelData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#beranda" className="brand">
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
            <p className="footer__brand-desc">
              Door-to-Door, Aman &amp; Nyaman! Layanan antar jemput rumah ke rumah seluruh Jawa
              Barat menuju Bandara Soekarno-Hatta dan Jabodetabek.
            </p>
          </div>

          <div>
            <h4 className="footer__heading">Navigasi</h4>
            <ul className="footer__list">
              <li>
                <a href="#beranda">Beranda</a>
              </li>
              <li>
                <a href="#rute">Rute Travel</a>
              </li>
              <li>
                <a href="#cara-pesan">Cara Pemesanan</a>
              </li>
              <li>
                <a href="#tentang-kami">Tentang Kami</a>
              </li>
              <li>
                <a href="#kontak">Hubungi Kami</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Layanan Utama</h4>
            <ul className="footer__list">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  <a
                    href={buildWhatsAppUrl(service.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Kontak Kami</h4>
            <ul className="footer__list">
              <li>{OFFICE_ADDRESS}</li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_TEL}`}>Telepon: {PHONE_DISPLAY}</a>
              </li>
              <li>Operasional: 24 Jam Setiap Hari</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; 2026 JBTRANS Travel. Seluruh hak cipta dilindungi.</p>
          <p>Door-to-Door Travel Jawa Barat ↔ Jabodetabek &amp; Bandara Soeta</p>
        </div>
      </div>
    </footer>
  );
}
