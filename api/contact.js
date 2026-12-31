import { procesarContacto } from '../server/contact.js';

export default async function handler(req, res) {
  let cuerpo = null;
  try { cuerpo = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch { /* JSON no válido */ }
  const r = await procesarContacto({
    metodo: req.method, cuerpo, host: req.headers.host, origen: req.headers.origin,
    ip: String(req.headers['x-forwarded-for'] || '').split(',')[0].trim(), env: process.env,
  });
  res.setHeader('Cache-Control', 'no-store');
  res.status(r.estado).json(r.json);
}
