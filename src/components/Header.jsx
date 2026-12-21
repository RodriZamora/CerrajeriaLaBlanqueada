import { useEffect, useState } from 'react';
import { FaBars, FaTimes, FaPhoneAlt } from 'react-icons/fa';
import { NEGOCIO } from '../data';

const LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#trabajos', label: 'Trabajos' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap header__inner">
        <a href="#inicio" className="header__logo" aria-label="Cerrajería La Blanqueada - inicio">
          <img src="/cartelLogoOk.webp" alt="Cerrajería La Blanqueada" width="500" height="214" />
        </a>

        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Principal">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--red nav__cta" href={NEGOCIO.celularLink}>
            <FaPhoneAlt /> Llamar ahora
          </a>
        </nav>

        <a className="btn btn--red header__call" href={NEGOCIO.celularLink}>
          <FaPhoneAlt /> <span>{NEGOCIO.celular}</span>
        </a>

        <button
          className="header__toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}
