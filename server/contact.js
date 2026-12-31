// Lógica del formulario de contacto. La usan la función de Vercel (api/contact.js)
// y el servidor local (vite.config.ts). Solo responde "ok" si el servidor de correo aceptó el mensaje.
import nodemailer from 'nodemailer';

const MAX = { nombre: 120, email: 200, telefono: 40, entidad: 160, servicio: 80, mensaje: 5000 };
const LINEA = /[\r\n\t]+/g;

const recientes = new Map(); // freno sencillo por IP; se reinicia con cada instancia
const LIMITE = 5;
const VENTANA = 10 * 60 * 1000;

function demasiados(ip) {
  const ahora = Date.now();
  for (const [k, v] of recientes) if (ahora - v.inicio > VENTANA) recientes.delete(k);
  const r = recientes.get(ip) ?? { inicio: ahora, n: 0 };
  r.n += 1;
  recientes.set(ip, r);
  return r.n > LIMITE;
}

export function validar(entrada) {
  const d = {};
  for (const campo of Object.keys(MAX)) {
    const v = typeof entrada?.[campo] === 'string' ? entrada[campo].trim() : '';
    d[campo] = campo === 'mensaje' ? v : v.replace(LINEA, ' ');
  }
  const errores = {};
  if (!d.nombre) errores.nombre = 'Escriba su nombre.';
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(d.email)) errores.email = 'Escriba un correo válido, por ejemplo nombre@entidad.es.';
  if (!d.mensaje) errores.mensaje = 'Cuéntenos qué necesita.';
  for (const campo of Object.keys(MAX)) if (d[campo].length > MAX[campo]) errores[campo] = `Máximo ${MAX[campo]} caracteres.`;
  return { datos: d, errores };
}

export async function procesarContacto({ metodo, cuerpo, ip, origen, host, env }) {
  if (metodo !== 'POST') return { estado: 405, json: { ok: false, error: 'metodo' } };
  if (origen) {
    let h = '';
    try { h = new URL(origen).host; } catch { /* origen no válido */ }
    if (h !== host) return { estado: 403, json: { ok: false, error: 'origen' } };
  }
  if (!cuerpo || typeof cuerpo !== 'object') return { estado: 400, json: { ok: false, error: 'formato' } };

  const { datos, errores } = validar(cuerpo);
  if (Object.keys(errores).length) return { estado: 422, json: { ok: false, errores } };
  // Campo trampa: las personas no lo ven. Se rechaza sin fingir que se ha enviado.
  if (cuerpo.web) return { estado: 400, json: { ok: false, error: 'rechazado' } };
  if (demasiados(ip || 'desconocida')) return { estado: 429, json: { ok: false, error: 'limite' } };

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('[contacto] Faltan SMTP_HOST, SMTP_USER o SMTP_PASS: no se puede enviar.');
    return { estado: 503, json: { ok: false, error: 'sin-configurar' } };
  }
  const puerto = Number(SMTP_PORT || 465);
  const local = ['127.0.0.1', 'localhost'].includes(SMTP_HOST);
  const transporte = nodemailer.createTransport({
    host: SMTP_HOST, port: puerto, secure: puerto === 465, requireTLS: puerto !== 465 && !local,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000,
  });
  try {
    await transporte.sendMail({
      from: { name: 'Web BEOSYS', address: SMTP_USER },
      to: CONTACT_TO || 'info@beosys.es',
      replyTo: { name: datos.nombre, address: datos.email },
      subject: `Solicitud web: ${datos.servicio || 'consulta general'} (${datos.entidad || datos.nombre})`,
      text: [
        `Nombre: ${datos.nombre}`, `Correo: ${datos.email}`, `Teléfono: ${datos.telefono || 'no indicado'}`,
        `Entidad o empresa: ${datos.entidad || 'no indicada'}`, `Servicio: ${datos.servicio || 'no indicado'}`, '', datos.mensaje,
      ].join('\n'),
    });
    return { estado: 200, json: { ok: true } };
  } catch (e) {
    console.error('[contacto] Error de envío:', e?.code || e?.message);
    return { estado: 502, json: { ok: false, error: 'envio' } };
  }
}
