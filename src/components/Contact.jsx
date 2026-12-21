import { useState } from 'react';
import { FaWhatsapp, FaPhoneAlt, FaClock, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import { NEGOCIO, whatsappLink } from '../data';

export default function Contact() {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section id="contacto" className="section section--dark contact">
      <div className="wrap">
        <div className="section__head reveal">
          <span className="eyebrow eyebrow--light">Contacto</span>
          <h2>¿Necesitás un cerrajero?</h2>
          <p>¿Tenés una pregunta o necesitás un presupuesto? Escribinos y te respondemos lo antes posible.</p>
        </div>

        <div className="contact__grid">
          <div className="contact__cards">
            <a className="ccard ccard--wa reveal" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <span className="ccard__icon"><FaWhatsapp /></span>
              <div>
                <h3>WhatsApp</h3>
                <p>{NEGOCIO.celular}</p>
              </div>
              <span className="ccard__go">Escribir</span>
            </a>

            <div className="ccard reveal">
              <span className="ccard__icon"><FaPhoneAlt /></span>
              <div>
                <h3>Teléfonos</h3>
                <p><a href={NEGOCIO.celularLink}>{NEGOCIO.celular}</a></p>
                <p><a href={NEGOCIO.fijoLink}>{NEGOCIO.fijo}</a></p>
              </div>
            </div>

            <div className="ccard reveal">
              <span className="ccard__icon"><FaClock /></span>
              <div>
                <h3>Horario</h3>
                {NEGOCIO.horarios.map((h) => (
                  <p key={h.dias}><span className="muted">{h.dias}:</span> {h.horas}</p>
                ))}
                <p className="ccard__note">Urgencias las 24 horas</p>
              </div>
            </div>

            <div className="ccard reveal">
              <span className="ccard__icon"><FaMapMarkerAlt /></span>
              <div>
                <h3>Ubicación</h3>
                <p>{NEGOCIO.ubicacion}</p>
                <a className="ccard__link" href={NEGOCIO.mapsLink} target="_blank" rel="noopener noreferrer">
                  Cómo llegar <FaExternalLinkAlt />
                </a>
              </div>
            </div>
          </div>

          <div className={`map reveal ${mapLoaded ? 'is-loaded' : ''}`}>
            <iframe
              title="Ubicación de Cerrajería La Blanqueada en Google Maps"
              src={NEGOCIO.mapsEmbed}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setMapLoaded(true)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
