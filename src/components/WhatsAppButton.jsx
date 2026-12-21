import { FaWhatsapp } from 'react-icons/fa';
import { whatsappLink } from '../data';

export default function WhatsAppButton() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="Escribinos por WhatsApp">
      <FaWhatsapp />
      <span className="wa-float__label">¿Te ayudamos?</span>
    </a>
  );
}
