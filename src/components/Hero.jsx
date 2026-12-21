import { FaWhatsapp, FaPhoneAlt, FaStar, FaShieldAlt, FaClock } from 'react-icons/fa';
import { NEGOCIO, whatsappLink } from '../data';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="wrap hero__inner">
        <div className="hero__content">
          <span className="eyebrow eyebrow--light">
            <span className="dot" /> Cerrajería en Montevideo desde hace más de 40 años
          </span>
          <h1>
            Tu seguridad,
            <br />
            <span className="accent">nuestra prioridad.</span>
          </h1>
          <p className="hero__lead">
            Apertura de puertas, cambio y reparación de cerraduras e instalación de sistemas de
            seguridad para hogares, comercios y vehículos. Presupuesto claro antes de empezar.
          </p>
          <div className="hero__actions">
            <a className="btn btn--whatsapp btn--lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp /> Escribinos por WhatsApp
            </a>
            <a className="btn btn--ghost btn--lg" href={NEGOCIO.celularLink}>
              <FaPhoneAlt /> {NEGOCIO.celular}
            </a>
          </div>
        </div>

        <ul className="hero__badges">
          <li>
            <FaStar />
            <div><strong>+40 años</strong><span>de experiencia</span></div>
          </li>
          <li>
            <FaClock />
            <div><strong>Urgencias</strong><span>las 24 horas</span></div>
          </li>
          <li>
            <FaShieldAlt />
            <div><strong>Presupuesto</strong><span>transparente</span></div>
          </li>
        </ul>
      </div>
      <a href="#servicios" className="hero__scroll" aria-label="Ver servicios"><span /></a>
    </section>
  );
}
