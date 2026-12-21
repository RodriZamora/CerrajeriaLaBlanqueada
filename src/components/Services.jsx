import { FaCheck, FaArrowRight } from 'react-icons/fa';
import { SERVICIOS, ESPECIALIDADES, whatsappLink } from '../data';

export default function Services() {
  return (
    <section id="servicios" className="section section--light">
      <div className="wrap">
        <div className="section__head reveal">
          <span className="eyebrow">Servicios</span>
          <h2>Soluciones para cada puerta</h2>
          <p>Trabajamos con las mejores herramientas y técnicas disponibles, con un equipo en formación constante.</p>
        </div>

        <div className="services">
          {SERVICIOS.map((s, i) => (
            <article className="service reveal" style={{ '--d': `${i * 90}ms` }} key={s.titulo}>
              <div className="service__img">
                <img src={s.img} alt={s.titulo} loading="lazy" width="736" height="736" />
              </div>
              <div className="service__body">
                <span className="service__num">0{i + 1}</span>
                <h3>{s.titulo}</h3>
                <p>{s.bajada}</p>
                <a
                  className="service__link"
                  href={whatsappLink(`Hola, quisiera consultar por ${s.titulo.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar <FaArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>

        <ul className="specialties reveal">
          {ESPECIALIDADES.map((e) => (
            <li key={e}><FaCheck /> {e}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
