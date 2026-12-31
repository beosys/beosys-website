import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { EMPRESA, SEGUROS, SITE, metaDe } from './data';

const NAV = [
  ['/servicios', 'Servicios'],
  ['/sector-publico', 'Sector público'],
  ['/empresas-adjudicatarias', 'Adjudicatarias'],
  ...(SEGUROS ? [['/seguros', 'Seguros']] : []),
  ['/empresa', 'Empresa'],
];

function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  useEffect(() => setAbierto(false), [pathname]);
  useEffect(() => {
    if (!abierto) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setAbierto(false); boton.current?.focus(); } };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [abierto]);
  return (
    <header className="cabecera">
      <div className="marco">
        <Link to="/" className="logo" aria-label="BEOSYS, inicio"><img src="/beosys-logo.png" alt="" width={500} height={64} /></Link>
        <button ref={boton} type="button" className="boton-menu" aria-expanded={abierto} aria-controls="menu" onClick={() => setAbierto(!abierto)}>
          {abierto ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="menu" className={abierto ? 'menu abierto' : 'menu'} aria-label="Principal">
          {NAV.map(([a, t]) => <NavLink key={a} to={a}>{t}</NavLink>)}
          <Link to="/contacto" className="boton">Solicitar propuesta</Link>
        </nav>
      </div>
    </header>
  );
}

function Pie() {
  return (
    <footer className="pie">
      <div className="marco">
        <div>
          <img className="logo-blanco" src="/beosys-logo.png" alt="BEOSYS" width={500} height={64} loading="lazy" />
          <p>{EMPRESA.calle}<br />{EMPRESA.cp} {EMPRESA.ciudad}</p>
          <p><a href={EMPRESA.telefonoHref}>{EMPRESA.telefono}</a><br /><a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a></p>
        </div>
        <nav aria-label="Secciones">
          {NAV.map(([a, t]) => <Link key={a} to={a}>{t}</Link>)}
          <Link to="/ficha-de-proveedor">Ficha de proveedor</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
        <nav aria-label="Información legal">
          <Link to="/aviso-legal">Aviso legal</Link>
          <Link to="/politica-de-privacidad">Privacidad</Link>
          <Link to="/politica-de-cookies">Cookies</Link>
        </nav>
        <p className="copia">© {new Date().getFullYear()} {EMPRESA.razonSocial}</p>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const primera = useRef(true);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const m = metaDe(pathname);
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE + m.path);
    if (primera.current) { primera.current = false; return; }
    const destino = hash && document.getElementById(hash.slice(1));
    if (destino) destino.scrollIntoView();
    else { window.scrollTo(0, 0); main.current?.focus({ preventScroll: true }); }
  }, [pathname, hash]);
  // Los elementos con data-ap aparecen una vez, al entrar en pantalla.
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { (e.target as HTMLElement).dataset.ap = 'visto'; o.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    main.current?.querySelectorAll('[data-ap=""]').forEach((el) => o.observe(el));
    return () => o.disconnect();
  }, [pathname]);
  return (
    <>
      <a className="saltar" href="#contenido">Ir al contenido</a>
      <Cabecera />
      <main id="contenido" ref={main} tabIndex={-1}>{children}</main>
      <Pie />
    </>
  );
}
