import { useCallback, useEffect, useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';
import { TRABAJOS } from '../data';

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const total = TRABAJOS.length;

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [index, close, prev, next]);

  return (
    <section id="trabajos" className="section section--dark">
      <div className="wrap">
        <div className="section__head reveal">
          <span className="eyebrow eyebrow--light">Trabajos realizados</span>
          <h2>Algunos de nuestros trabajos</h2>
          <p>Una muestra del trabajo que hacemos todos los días.</p>
        </div>

        <div className="gallery">
          {TRABAJOS.map((t, i) => (
            <button
              key={t.sm}
              className="gallery__item reveal"
              style={{ '--d': `${(i % 3) * 80}ms` }}
              onClick={() => setIndex(i)}
              aria-label={`Ver foto ${i + 1} de ${total}`}
            >
              <img src={t.sm} alt={t.alt} loading="lazy" width="600" height="800" />
              <span className="gallery__zoom"><FaExpand /></span>
            </button>
          ))}
        </div>
      </div>

      {index !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={close}>
          <button className="lightbox__btn lightbox__close" onClick={close} aria-label="Cerrar"><FaTimes /></button>
          <button className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Anterior"><FaChevronLeft /></button>
          <img src={TRABAJOS[index].lg} alt={TRABAJOS[index].alt} onClick={(e) => e.stopPropagation()} />
          <button className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Siguiente"><FaChevronRight /></button>
          <span className="lightbox__count">{index + 1} / {total}</span>
        </div>
      )}
    </section>
  );
}
