import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { NEGOCIO, whatsappLink } from '../data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__brand">
          <img src="/cartelLogoOk.webp" alt="Cerrajería La Blanqueada" width="500" height="214" loading="lazy" />
          <p>Tu seguridad, nuestra prioridad.</p>
        </div>
        <nav className="footer__links" aria-label="Secciones">
          <a href="#servicios">Servicios</a>
          <a href="#trabajos">Trabajos</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <div className="footer__contact">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> {NEGOCIO.celular}</a>
          <a href={NEGOCIO.fijoLink}><FaPhoneAlt /> {NEGOCIO.fijo}</a>
          <span><FaMapMarkerAlt /> {NEGOCIO.ubicacion}</span>
        </div>
      </div>
      <div className="footer__bottom">
        © {new Date().getFullYear()} {NEGOCIO.nombre}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
