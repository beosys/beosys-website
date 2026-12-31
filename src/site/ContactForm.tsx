import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { EMPRESA, SEGUROS, SERVICIOS } from './data';

type Campo = 'nombre' | 'email' | 'telefono' | 'entidad' | 'servicio' | 'mensaje';
type Errores = Partial<Record<Campo, string>>;
type Estado = 'inicial' | 'enviando' | 'enviado' | 'fallo';

const ORDEN: Campo[] = ['nombre', 'email', 'telefono', 'entidad', 'servicio', 'mensaje'];

function comprobar(d: Record<string, string>): Errores {
  const e: Errores = {};
  if (!d.nombre?.trim()) e.nombre = 'Escriba su nombre.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email?.trim() ?? '')) e.email = 'Escriba un correo válido, por ejemplo nombre@entidad.es.';
  if (!d.mensaje?.trim()) e.mensaje = 'Cuéntenos qué necesita.';
  return e;
}

export function ContactForm({ servicio = '' }: { servicio?: string }) {
  const form = useRef<HTMLFormElement>(null);
  const aviso = useRef<HTMLDivElement>(null);
  const [errores, setErrores] = useState<Errores>({});
  const [estado, setEstado] = useState<Estado>('inicial');

  const mostrarErrores = (e: Errores) => {
    setErrores(e);
    const primero = ORDEN.find((c) => e[c]);
    if (primero) (form.current?.elements.namedItem(primero) as HTMLElement | null)?.focus();
  };

  async function enviar(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (estado === 'enviando') return;
    const datos = Object.fromEntries(new FormData(ev.currentTarget)) as Record<string, string>;
    const e = comprobar(datos);
    if (Object.keys(e).length) return mostrarErrores(e);
    setErrores({});
    setEstado('enviando');
    try {
      const r = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos), signal: AbortSignal.timeout(25000),
      });
      const j = await r.json().catch(() => null);
      if (r.ok && j?.ok === true) {
        setEstado('enviado');
        requestAnimationFrame(() => aviso.current?.focus());
        return;
      }
      if (r.status === 422 && j?.errores) { setEstado('inicial'); return mostrarErrores(j.errores); }
      setEstado('fallo');
    } catch {
      setEstado('fallo');
    }
    requestAnimationFrame(() => aviso.current?.focus());
  }

  if (estado === 'enviado') {
    return (
      <div className="aviso aviso-ok" ref={aviso} tabIndex={-1} role="status">
        <h3>Mensaje enviado</h3>
        <p>Hemos recibido su solicitud. Le responderemos en el correo que nos ha indicado.</p>
        <button type="button" className="enlace" onClick={() => setEstado('inicial')}>Enviar otro mensaje</button>
      </div>
    );
  }

  const props = (c: Campo) => ({
    id: `f-${c}`, name: c, 'aria-invalid': errores[c] ? true : undefined, 'aria-describedby': errores[c] ? `e-${c}` : undefined,
  });
  const error = (c: Campo) => errores[c] && <p className="error" id={`e-${c}`}>{errores[c]}</p>;

  return (
    <form ref={form} className="formulario" onSubmit={enviar} noValidate>
      <p className="nota">Los campos con asterisco son obligatorios.</p>
      <div className="campo"><label htmlFor="f-nombre">Nombre *</label><input {...props('nombre')} autoComplete="name" maxLength={120} required />{error('nombre')}</div>
      <div className="campo"><label htmlFor="f-email">Correo electrónico *</label><input {...props('email')} type="email" autoComplete="email" spellCheck={false} maxLength={200} required />{error('email')}</div>
      <div className="campo"><label htmlFor="f-telefono">Teléfono</label><input {...props('telefono')} type="tel" autoComplete="tel" maxLength={40} />{error('telefono')}</div>
      <div className="campo"><label htmlFor="f-entidad">Entidad o empresa</label><input {...props('entidad')} autoComplete="organization" maxLength={160} />{error('entidad')}</div>
      <div className="campo ancho">
        <label htmlFor="f-servicio">Servicio</label>
        <select {...props('servicio')} defaultValue={servicio}>
          <option value="">No lo tengo claro</option>
          {SERVICIOS.map((s) => <option key={s.slug}>{s.nombre}</option>)}
          {SEGUROS && <option>Seguros</option>}
        </select>
        {error('servicio')}
      </div>
      <div className="campo ancho"><label htmlFor="f-mensaje">Qué necesita *</label><textarea {...props('mensaje')} rows={5} maxLength={5000} required />{error('mensaje')}</div>
      <div className="trampa" aria-hidden="true"><label htmlFor="f-web">No rellene este campo</label><input id="f-web" name="web" tabIndex={-1} autoComplete="off" /></div>
      <div className="ancho pie-formulario">
        <p className="nota">
          {EMPRESA.razonSocial} usará sus datos para responder a esta solicitud. Puede acceder a ellos, corregirlos o
          borrarlos. Más información en la <Link to="/politica-de-privacidad">política de privacidad</Link>.
        </p>
        <button type="submit" className="boton" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando…' : 'Solicitar propuesta'}</button>
      </div>
      {estado === 'fallo' && (
        <div className="aviso aviso-error ancho" ref={aviso} tabIndex={-1} role="alert">
          <h3>No hemos podido enviar su mensaje</h3>
          <p>
            Lo que ha escrito sigue en el formulario. Inténtelo de nuevo, escriba a <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>{' '}
            o llame al <a href={EMPRESA.telefonoHref}>{EMPRESA.telefono}</a>.
          </p>
        </div>
      )}
    </form>
  );
}
