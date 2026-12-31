import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
// @ts-expect-error módulo JS compartido con la función de Vercel
import { procesarContacto } from './server/contact.js';

// Reproduce en local lo que hace Vercel: la función /api/contact y las páginas sin .html.
function servidorLocal(env: Record<string, string>): Plugin {
  const api: Connect.NextHandleFunction = (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/contact') return next();
    let texto = '';
    req.on('data', (c) => { texto += c; if (texto.length > 20000) req.destroy(); });
    req.on('end', async () => {
      let cuerpo = null;
      try { cuerpo = JSON.parse(texto); } catch { /* JSON no válido */ }
      const r = await procesarContacto({ metodo: req.method, cuerpo, host: req.headers.host, origen: req.headers.origin, ip: req.socket.remoteAddress, env });
      res.writeHead(r.estado, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(r.json));
    });
  };
  return {
    name: 'servidor-local',
    configureServer: (s) => { s.middlewares.use(api); },
    configurePreviewServer: (s) => {
      s.middlewares.use(api);
      s.middlewares.use((req, res, next) => {
        const ruta = decodeURIComponent((req.url ?? '/').split(/[?#]/)[0]);
        if (path.extname(ruta)) return next();
        const limpia = ruta.replace(/\/+$/, '') || '/index';
        const raiz = path.resolve(s.config.root, s.config.build.outDir);
        const archivo = path.join(raiz, `${limpia}.html`);
        const existe = archivo.startsWith(raiz) && fs.existsSync(archivo);
        res.writeHead(existe ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(fs.readFileSync(existe ? archivo : path.join(raiz, '404.html')));
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), servidorLocal(loadEnv(mode, process.cwd(), ['SMTP_', 'CONTACT_']))],
  resolve: { alias: { '@': path.resolve(__dirname, './src/app') } },
}));
