import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from './Icons';
import {
  MAPS_URL,
  OFFICE_ADDRESS,
  PHONE_DISPLAY,
  PHONE_TEL,
  buildWhatsAppUrl,
} from '../data/travelData';

export default function ContactBanner() {
  const reserveWaUrl = buildWhatsAppUrl(
    'Halo Admin JBTRANS Travel, saya ingin melakukan reservasi travel. Mohon bantuannya.'
  );
  const directChatWaUrl = buildWhatsAppUrl(
    'Halo Admin JBTRANS Travel, saya ingin bertanya mengenai layanan travel.'
  );

  return (
    <section id="kontak" className="section">
      <div className="container">
        <div className="contact-banner">
          <div>
            <h2 className="contact-banner__title">
              Siap Berangkat Hari Ini? Pesan Kursi Anda Sekarang!
            </h2>
            <p className="contact-banner__desc">
              Hubungi admin JBTRANS Travel melalui WhatsApp atau telepon untuk cek jadwal
              keberangkatan terdekat, informasi tarif rute, maupun pemesanan carter armada.
            </p>
            <div className="contact-banner__actions">
              <a
                href={reserveWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--wa"
              >
                <WhatsAppIcon size={20} />
                Chat WhatsApp Sekarang
              </a>
              <a href={`tel:${PHONE_TEL}`} className="btn btn--ghost-light">
                Telepon {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div className="contact-info-box">
            <div className="contact-info-row">
              <span className="contact-info-row__icon" aria-hidden="true">
                <MapPinIcon size={22} />
              </span>
              <div>
                <div className="contact-info-row__label">Alamat Kantor</div>
                <div className="contact-info-row__val">{OFFICE_ADDRESS}</div>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-row__sub"
                >
                  Buka di Google Maps →
                </a>
              </div>
            </div>

            <div className="contact-info-row">
              <span className="contact-info-row__icon" aria-hidden="true">
                <PhoneIcon size={22} />
              </span>
              <div>
                <div className="contact-info-row__label">Reservasi &amp; WhatsApp</div>
                <div className="contact-info-row__val">{PHONE_DISPLAY}</div>
                <a
                  href={directChatWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-row__sub"
                >
                  Klik untuk Chat Langsung →
                </a>
              </div>
            </div>

            <div className="contact-info-row">
              <span className="contact-info-row__icon" aria-hidden="true">
                <ClockIcon size={22} />
              </span>
              <div>
                <div className="contact-info-row__label">Jam Layanan</div>
                <div className="contact-info-row__val">Buka 24 Jam Setiap Hari</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
