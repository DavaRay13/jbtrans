import { WhatsAppIcon } from './Icons';
import { PHONE_DISPLAY, buildWhatsAppUrl } from '../data/travelData';

export default function FloatingWhatsApp() {
  const floatWaUrl = buildWhatsAppUrl(
    'Halo Admin JBTRANS Travel, saya ingin pesan travel door to door.'
  );

  return (
    <a
      href={floatWaUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label={`Booking Travel via WhatsApp ${PHONE_DISPLAY}`}
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <WhatsAppIcon size={22} />
      <span className="wa-float__text">Booking via WA</span>
    </a>
  );
}
