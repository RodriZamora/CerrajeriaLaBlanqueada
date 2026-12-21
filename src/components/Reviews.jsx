import { useEffect, useRef, useState } from 'react';

// Widget de reseñas de Google (Elfsight). Se carga recién cuando la sección se acerca a la pantalla.
// ID alternativo (cuenta "max"): elfsight-app-c022c751-0a55-4292-9b3e-8235a5b5b561
const ELFSIGHT_ID = 'elfsight-app-0d0d2c18-ebd5-40fa-909c-3b27dbbc644e';

export default function Reviews() {
  const ref = useRef(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (document.querySelector('script[data-elfsight]')) return;
        const script = document.createElement('script');
        script.src = 'https://static.elfsight.com/platform/platform.js';
        script.async = true;
        script.dataset.elfsight = 'true';
        script.onerror = () => setError(true);
        document.body.appendChild(script);
      },
      { rootMargin: '400px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="resenas" className="section section--tint" ref={ref}>
      <div className="wrap">
        <div className="section__head reveal">
          <span className="eyebrow">Reseñas</span>
          <h2>Lo que dicen nuestros clientes</h2>
        </div>
        {error ? (
          <p className="reviews__error">No se pudieron cargar las reseñas en este momento.</p>
        ) : (
          <div className={ELFSIGHT_ID} data-elfsight-app-lazy />
        )}
      </div>
    </section>
  );
}
