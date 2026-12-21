import { FaUserShield, FaBolt, FaFileInvoiceDollar, FaTools } from 'react-icons/fa';

const VALORES = [
  { icon: <FaTools />, t: 'Equipo capacitado', d: 'Cerrajeros en formación constante, con soluciones modernas y eficientes.' },
  { icon: <FaBolt />, t: 'Respuesta rápida', d: 'Servicio de emergencia las 24 horas para situaciones urgentes.' },
  { icon: <FaFileInvoiceDollar />, t: 'Precios claros', d: 'Presupuesto transparente: sabés el costo antes de cualquier intervención.' },
  { icon: <FaUserShield />, t: 'Confianza', d: 'Responsabilidad y soluciones seguras para hogares, comercios y vehículos.' },
];

export default function About() {
  return (
    <section id="nosotros" className="section section--light">
      <div className="wrap about">
        <div className="about__text reveal">
          <span className="eyebrow">¿Quiénes somos?</span>
          <h2>Más de 40 años brindando confianza en Montevideo</h2>
          <p>
            En <strong>Cerrajería La Blanqueada</strong> sabemos que la seguridad y la confianza son
            fundamentales. Nos consolidamos como una cerrajería reconocida por nuestro profesionalismo,
            compromiso y atención de calidad.
          </p>
          <p>
            Nos especializamos en la apertura de puertas, cambio y reparación de cerraduras, instalación de
            sistemas de seguridad y otros servicios relacionados, siempre con las mejores herramientas y
            técnicas disponibles.
          </p>
          <div className="about__stat">
            <span className="about__big">40+</span>
            <span>años cuidando hogares, comercios y vehículos de Montevideo.</span>
          </div>
        </div>

        <div className="values">
          {VALORES.map((v, i) => (
            <div className="value reveal" style={{ '--d': `${i * 80}ms` }} key={v.t}>
              <span className="value__icon">{v.icon}</span>
              <h3>{v.t}</h3>
              <p>{v.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
