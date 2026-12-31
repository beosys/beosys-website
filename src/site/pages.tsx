import { type ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { AvisoLegalContent } from '../app/components/legal/AvisoLegalContent';
import { PoliticaPrivacidadContent } from '../app/components/legal/PoliticaPrivacidadContent';
import { PoliticaCookiesContent } from '../app/components/legal/PoliticaCookiesContent';
import { ContactForm } from './ContactForm';
import { COMPROMISOS, EMPRESA, FAQ, SEGUROS, SERVICIOS } from './data';
import { Caminos, FotoPortada, Frase, Metodo, RecorridoServicios } from './movimiento';

const PDF = '/ficha-proveedor-beosys.pdf';

function Titular({ titulo, foto, children }: { titulo: string; foto?: string; children?: ReactNode }) {
  return (
    <div className={foto ? 'titular con-foto' : 'titular'}>
      <div className="titular-texto"><h1>{titulo}</h1>{children}</div>
      {foto && <img src={`/fotos/${foto}.jpg`} alt="" width={1100} height={1100} />}
    </div>
  );
}

function ListaServicios() {
  return (
    <ul className="servicios">
      {SERVICIOS.map((s) => (
        <li key={s.slug} data-ap=""><Link to={`/servicios/${s.slug}`}><strong>{s.nombre}</strong><span>{s.resumen}</span></Link></li>
      ))}
    </ul>
  );
}

function DatosProveedor() {
  return (
    <dl className="datos">
      <div><dt>Razón social</dt><dd>{EMPRESA.razonSocial}</dd></div>
      <div><dt>CIF</dt><dd>{EMPRESA.cif}</dd></div>
      <div><dt>Domicilio</dt><dd>{EMPRESA.calle}, {EMPRESA.cp} {EMPRESA.ciudad}</dd></div>
      <div><dt>Teléfono</dt><dd><a href={EMPRESA.telefonoHref}>{EMPRESA.telefono}</a></dd></div>
      <div><dt>Correo</dt><dd><a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a></dd></div>
      <div><dt>Horario</dt><dd>{EMPRESA.horario}</dd></div>
    </dl>
  );
}

function BloqueContacto({ servicio, titulo = 'Cuéntenos qué necesita' }: { servicio?: string; titulo?: string }) {
  return (
    <section className="contacto" id="contacto">
      <div className="dos">
        <div>
          <h2>{titulo}</h2>
          <p>Le responderemos con una propuesta adaptada a su caso. Si lo prefiere, llámenos o escríbanos.</p>
          <p className="directo">
            <a href={EMPRESA.telefonoHref}>{EMPRESA.telefono}</a>
            <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>
            <span>{EMPRESA.horario}</span>
          </p>
        </div>
        <div className="contacto-hoja" data-ap=""><ContactForm servicio={servicio} key={servicio ?? 'general'} /></div>
      </div>
    </section>
  );
}

const TITULO = 'Suministros, servicios y mantenimiento en Ceuta';

export function Inicio() {
  return (
    <>
      <section className="portada">
        <FotoPortada />
        <div className="marco portada-texto">
          <h1>{TITULO.split(' ').map((p, i) => <span key={i} style={{ animationDelay: `${i * 60}ms` }}>{p}{' '}</span>)}</h1>
          <p>Trabajamos para administraciones públicas, empresas adjudicatarias y organizaciones. Una sola empresa coordina todo lo que necesita.</p>
          <div className="acciones">
            <Link to="/contacto" className="boton">Solicitar propuesta</Link>
            <Link to="/servicios" className="boton cristal">Ver servicios</Link>
          </div>
        </div>
      </section>
      <div className="marco"><Frase texto="Nueve servicios distintos, una sola empresa que responde. Usted trata con un único interlocutor y nosotros coordinamos el resto." /></div>
      <Caminos />
      <section className="bloque">
        <div className="marco">
          <h2 className="grande">Qué puede encargarnos</h2>
          <RecorridoServicios />
        </div>
      </section>
      <Metodo />
      <section className="ficha-banda" data-ap="">
        <h2>¿Prepara un expediente?</h2>
        <p>Nuestros datos de empresa, en una hoja lista para adjuntar.</p>
        <div className="acciones"><a className="boton oscuro" href={PDF} download>Descargar ficha (PDF)</a><Link to="/ficha-de-proveedor" className="boton claro">Verla en la web</Link></div>
      </section>
      <BloqueContacto />
    </>
  );
}

export function Servicios() {
  return (
    <>
      <Titular titulo="Servicios"><p>Contrate uno o combine varios. En todos los casos tendrá un único interlocutor.</p></Titular>
      <section className="bloque"><div className="marco"><ListaServicios /></div></section>
      <BloqueContacto titulo="¿No sabe qué servicio encaja?" />
    </>
  );
}

export function ServicioDetalle() {
  const { slug } = useParams();
  const i = SERVICIOS.findIndex((x) => x.slug === slug);
  if (i < 0) return <NoEncontrada />;
  const s = SERVICIOS[i];
  const otros = [1, 2, 3].map((n) => SERVICIOS[(i + n) % SERVICIOS.length]);
  return (
    <>
      <Titular titulo={`${s.nombre} en Ceuta`} foto={s.slug}>
        <p>{s.detalle}</p>
        <div className="acciones"><a className="boton" href="#contacto">Solicitar propuesta</a></div>
      </Titular>
      <section className="bloque">
        <div className="marco dos">
          <div><h2>Qué incluye</h2><ul className="lista">{s.incluye.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div>
            <h2>Para quién</h2><p>{s.para}</p>
            <h2>Cómo empezamos</h2><p>Nos cuenta la necesidad y los plazos. Preparamos una propuesta con el alcance y los medios, y usted decide.</p>
          </div>
        </div>
      </section>
      <section className="bloque tono">
        <div className="marco">
          <h2>Otros servicios</h2>
          <ul className="servicios">{otros.map((o) => <li key={o.slug} data-ap=""><Link to={`/servicios/${o.slug}`}><strong>{o.nombre}</strong><span>{o.resumen}</span></Link></li>)}</ul>
          <p><Link to="/servicios">Ver los nueve servicios</Link></p>
        </div>
      </section>
      <BloqueContacto servicio={s.nombre} />
    </>
  );
}

export function SectorPublico() {
  return (
    <>
      <Titular titulo="Servicios para administraciones públicas" foto="sector-publico">
        <p>Conocemos la importancia de los plazos, la justificación y la documentación. Organizamos el trabajo para que usted pueda controlarlo.</p>
        <div className="acciones"><a className="boton" href="#contacto">Solicitar propuesta</a><a className="boton claro" href={PDF} download>Descargar ficha (PDF)</a></div>
      </Titular>
      <section className="bloque">
        <div className="marco dos">
          <div>
            <h2>Con quién trabajamos</h2>
            <ul className="lista">
              <li>Administraciones locales, autonómicas y estatales</li>
              <li>Organismos oficiales y sociedades públicas</li>
              <li>Centros administrativos, educativos, culturales, deportivos y asistenciales</li>
              <li>Entidades que colaboran en programas públicos</li>
              <li>Fundaciones, asociaciones y entidades sociales</li>
            </ul>
          </div>
          <div>
            <h2>Qué puede esperar</h2>
            <ul className="lista">{COMPROMISOS.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="bloque tono"><div className="marco"><h2>Qué puede encargarnos</h2><ListaServicios /></div></section>
      <BloqueContacto />
    </>
  );
}

const APOYO: [string, string, string][] = [
  ['Personal de apoyo', 'Conserjería, control de accesos y atención a usuarios.', 'servicios-auxiliares'],
  ['Material y logística', 'Suministros puntuales o recurrentes, con seguimiento de entregas.', 'suministros'],
  ['Mantenimiento', 'Reparaciones, adecuación de espacios y coordinación de oficios.', 'mantenimiento'],
  ['Formación', 'Cursos para sus equipos o para los usuarios del servicio.', 'formacion'],
  ['Soporte tecnológico', 'Equipos, herramientas de gestión y digitalización.', 'tecnologia'],
  ['Atención telefónica', 'Información, consultas e incidencias.', 'atencion-ciudadana'],
];

export function Adjudicatarias() {
  return (
    <>
      <Titular titulo="Apoyo en Ceuta para empresas adjudicatarias" foto="adjudicatarias">
        <p>Si tiene un contrato público en Ceuta y necesita reforzar medios, actuamos como proveedor de apoyo sobre el terreno.</p>
        <div className="acciones"><a className="boton" href="#contacto">Solicitar propuesta</a></div>
      </Titular>
      <section className="bloque">
        <div className="marco">
          <h2>En qué podemos ayudarle</h2>
          <ul className="servicios">{APOYO.map(([t, d, s]) => <li key={s} data-ap=""><Link to={`/servicios/${s}`}><strong>{t}</strong><span>{d}</span></Link></li>)}</ul>
        </div>
      </section>
      <section className="bloque tono">
        <div className="marco dos">
          <div><h2>Puntual, periódico o durante todo el contrato</h2><p>Adaptamos los medios a la fase en la que esté: el arranque, un pico de trabajo o un servicio continuado.</p></div>
          <div><h2>Qué conviene contarnos</h2><ul className="lista"><li>Objeto del contrato y lugar de ejecución</li><li>Medios que necesita reforzar</li><li>Fechas y duración prevista</li><li>Condiciones del pliego que nos afecten</li></ul></div>
        </div>
      </section>
      <BloqueContacto />
    </>
  );
}

// Solo se publica cuando SEGUROS (data.ts) tiene la identificación y el registro.
export function PaginaSeguros() {
  if (!SEGUROS) return <NoEncontrada />;
  const s = SEGUROS as { identificacion: string; registro: string };
  return (
    <>
      <Titular titulo="Seguros para empresas, contratos y eventos"><p>Analizamos el riesgo de su actividad y le orientamos sobre las coberturas adecuadas.</p><p><strong>{s.identificacion}.</strong> {s.registro}.</p></Titular>
      <section className="bloque">
        <div className="marco dos">
          <div><h2>Empresas y contratistas</h2><ul className="lista"><li>Responsabilidad civil general y profesional</li><li>Multirriesgo para oficinas e instalaciones</li><li>Flotas, vehículos y maquinaria</li><li>Accidentes del personal</li></ul></div>
          <div><h2>Contratos y eventos</h2><ul className="lista"><li>Responsabilidad civil para actos y jornadas</li><li>Accidentes de participantes</li><li>Instalaciones temporales</li><li>Riesgos exigidos en pliegos</li></ul></div>
        </div>
      </section>
      <BloqueContacto servicio="Seguros" />
    </>
  );
}

export function Empresa() {
  return (
    <>
      <Titular titulo="Una empresa de Ceuta que coordina por usted"><p>BEOSYS nace para que una entidad pueda resolver necesidades distintas con un solo proveedor, sin repartir el trabajo entre muchas empresas.</p></Titular>
      <Metodo />
      <section className="bloque tono">
        <div className="marco dos">
          <div><h2>A qué nos comprometemos</h2><ul className="lista">{COMPROMISOS.map((c) => <li key={c}>{c}</li>)}</ul></div>
          <div><h2>Datos de la empresa</h2><DatosProveedor /></div>
        </div>
      </section>
      <section className="bloque">
        <div className="marco">
          <h2>Preguntas frecuentes</h2>
          <div className="preguntas">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>
      <BloqueContacto />
    </>
  );
}

export function Ficha() {
  return (
    <>
      <Titular titulo="Ficha de proveedor">
        <p>Datos de BEOSYS para solicitudes de oferta y expedientes de contratación.</p>
        <div className="acciones no-imprimir"><a className="boton" href={PDF} download>Descargar ficha (PDF)</a></div>
      </Titular>
      <section className="bloque ficha">
        <div className="marco dos">
          <div><h2>Datos de la empresa</h2><DatosProveedor /></div>
          <div><h2>Servicios</h2><ul className="lista">{SERVICIOS.map((s) => <li key={s.slug}>{s.nombre}: {s.resumen.charAt(0).toLowerCase() + s.resumen.slice(1)}</li>)}</ul></div>
        </div>
        <div className="marco no-imprimir"><p>Si su expediente requiere otro documento, <Link to="/contacto">solicítelo aquí</Link>.</p></div>
      </section>
    </>
  );
}

export function Contacto() {
  return (
    <>
      <Titular titulo="Solicite su propuesta"><p>Explíquenos la necesidad, el lugar y los plazos. Con eso podemos empezar.</p></Titular>
      <BloqueContacto titulo="Hable con nosotros" />
      <section className="bloque tono"><div className="marco dos"><div><h2>Dónde estamos</h2><p>{EMPRESA.calle}<br />{EMPRESA.cp} {EMPRESA.ciudad}</p><p><a href="https://www.openstreetmap.org/search?query=Paseo%20Alcalde%20S%C3%A1nchez%20Prados%2018%20Ceuta">Ver en el mapa</a></p></div></div></section>
    </>
  );
}

const Legal = ({ titulo, children }: { titulo: string; children: ReactNode }) => (
  <><Titular titulo={titulo} /><div className="bloque"><div className="marco legal">{children}</div></div></>
);
export const AvisoLegal = () => <Legal titulo="Aviso legal"><AvisoLegalContent /></Legal>;
export const Privacidad = () => <Legal titulo="Política de privacidad"><PoliticaPrivacidadContent /></Legal>;
export const Cookies = () => <Legal titulo="Política de cookies"><PoliticaCookiesContent /></Legal>;

export function NoEncontrada() {
  return (
    <Titular titulo="No encontramos esta página">
      <p>Puede que la dirección haya cambiado. Desde aquí puede seguir:</p>
      <div className="acciones"><Link to="/" className="boton">Ir al inicio</Link><Link to="/servicios" className="boton claro">Ver servicios</Link></div>
    </Titular>
  );
}
