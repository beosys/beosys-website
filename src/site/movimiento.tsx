import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import { Link } from 'react-router';
import { METODO, SERVICIOS } from './data';

// En el servidor no se sabe la preferencia: se decide al montar para no desajustar la hidratación.
export function useQuieto() {
  const reduce = useReducedMotion();
  const [quieto, setQuieto] = useState(false);
  useEffect(() => setQuieto(Boolean(reduce)), [reduce]);
  return quieto;
}

export function FotoPortada() {
  const ref = useRef<HTMLDivElement>(null);
  const quieto = useQuieto();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const clipPath = useTransform(scrollYProgress, [0, 0.55], ['inset(0% 0% 0% 0% round 0px)', 'inset(0% 3% 5% 3% round 36px)']);
  const transform = useTransform(scrollYProgress, [0, 1], ['translateY(0%) scale(1)', 'translateY(9%) scale(1.1)']);
  return (
    <m.div ref={ref} className="portada-foto" style={quieto ? undefined : { clipPath }}>
      <m.div className="portada-capa" style={quieto ? undefined : { transform }}>
        <img src="/hercules-ceuta-1200.jpg" srcSet="/hercules-ceuta-800.jpg 800w, /hercules-ceuta-1200.jpg 1200w, /hercules-ceuta-1984.jpg 1984w" sizes="(min-width: 761px) 100vw, 190vw" width={1984} height={1280} alt="Estatua de Hércules separando las columnas, en Ceuta" {...{ fetchpriority: 'high' }} />
      </m.div>
    </m.div>
  );
}

function Palabra({ children, avance, desde, hasta }: { children: string; avance: MotionValue<number>; desde: number; hasta: number }) {
  const color = useTransform(avance, [desde, hasta], ['#8494a4', '#0a2540']);
  return <m.span style={{ color }}>{children} </m.span>;
}

export function Frase({ texto }: { texto: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const quieto = useQuieto();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const palabras = texto.split(' ');
  return (
    <h2 ref={ref} className="frase">
      {quieto ? texto : palabras.map((p, i) => (
        <Palabra key={i} avance={scrollYProgress} desde={i / palabras.length} hasta={(i + 1) / palabras.length}>{p}</Palabra>
      ))}
    </h2>
  );
}

const CAMINOS = [
  { a: '/sector-publico', foto: 'sector-publico', titulo: 'Soy una administración', texto: 'Suministros y servicios para centros, edificios y programas públicos, con seguimiento y documentación en orden.', enlace: 'Servicios para el sector público' },
  { a: '/empresas-adjudicatarias', foto: 'adjudicatarias', titulo: 'Tengo un contrato público que ejecutar', texto: 'Personal auxiliar, material y mantenimiento en Ceuta para reforzar sus medios cuando el contrato lo pide.', enlace: 'Apoyo a adjudicatarias' },
];

export function Caminos() {
  const ref = useRef<HTMLDivElement>(null);
  const quieto = useQuieto();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.15', 'end end'] });
  const transform = useTransform(scrollYProgress, [0, 1], ['scale(1)', 'scale(0.93)']);
  return (
    <section ref={ref} className="caminos" aria-label="A quién ayudamos">
      {CAMINOS.map((c, i) => (
        <div className="camino-fijo" key={c.a}>
          <m.div className={i ? 'camino claro' : 'camino'} style={i || quieto ? undefined : { transform }}>
            <div className="camino-texto">
              <h2>{c.titulo}</h2>
              <p>{c.texto}</p>
              <Link to={c.a} className={i ? 'boton oscuro' : 'boton'}>{c.enlace}</Link>
            </div>
            <div className="camino-foto"><img src={`/fotos/${c.foto}.jpg`} alt="" width={1100} height={1100} loading="lazy" /></div>
          </m.div>
        </div>
      ))}
    </section>
  );
}

export function RecorridoServicios() {
  const lista = useRef<HTMLUListElement>(null);
  const [activo, setActivo] = useState(0);
  const { scrollY } = useScroll();
  // Activo: el último servicio que ha pasado del centro de la pantalla. Se calcula por posición para
  // que un salto rápido de scroll no se deje ninguno.
  useMotionValueEvent(scrollY, 'change', () => {
    const filas = [...(lista.current?.children ?? [])];
    const centro = window.innerHeight * 0.52;
    const n = filas.filter((li) => li.getBoundingClientRect().top < centro).length;
    setActivo(Math.max(0, n - 1));
  });
  return (
    <div className="recorrido">
      <div className="recorrido-visor" aria-hidden="true">
        {SERVICIOS.map((s, i) => (
          <img key={s.slug} src={`/fotos/${s.slug}.jpg`} alt="" width={1100} height={1100} loading="lazy" className={i <= activo ? 'visible' : ''} />
        ))}
      </div>
      <ul ref={lista}>
        {SERVICIOS.map((s, i) => (
          <li key={s.slug} className={i === activo ? 'activo' : ''}>
            <Link to={`/servicios/${s.slug}`} onFocus={() => setActivo(i)}>
              <img src={`/fotos/${s.slug}.jpg`} alt="" width={1100} height={1100} loading="lazy" />
              <strong>{s.nombre}</strong>
              <span>{s.resumen}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Metodo() {
  const ref = useRef<HTMLOListElement>(null);
  const quieto = useQuieto();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] });
  const transform = useTransform(scrollYProgress, (v) => `scaleY(${v})`);
  return (
    <section className="bloque">
      <div className="marco metodo-marco">
        <div className="metodo-titulo"><h2>Cómo trabajamos</h2><p>Cinco pasos, desde la primera conversación hasta el seguimiento.</p></div>
        <ol ref={ref} className="metodo">
          <m.span className="metodo-linea" aria-hidden="true" role="presentation" style={quieto ? undefined : { transform }} />
          {METODO.map(([t, d]) => <li key={t} data-ap=""><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
