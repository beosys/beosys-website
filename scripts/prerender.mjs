// Genera un HTML completo por página, el mapa del sitio y robots.txt a partir de src/site/data.ts.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const { render, PAGINAS, NO_ENCONTRADA, EMPRESA, SITE } = await import(pathToFileURL(path.resolve('node_modules/.ssr/entry-server.js')).href);
const plantilla = await fs.readFile('dist/index.html', 'utf8');
if (!plantilla.includes('<!--cabecera-->') || !plantilla.includes('<!--contenido-->')) throw new Error('La plantilla no tiene las marcas esperadas.');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const negocio = {
  '@context': 'https://schema.org', '@type': 'LocalBusiness', name: EMPRESA.marca, legalName: EMPRESA.razonSocial, taxID: EMPRESA.cif,
  url: SITE, logo: `${SITE}/beosys-logo.png`, image: `${SITE}/compartir.png`, telephone: EMPRESA.telefono, email: EMPRESA.email,
  address: { '@type': 'PostalAddress', streetAddress: EMPRESA.calle, postalCode: EMPRESA.cp, addressLocality: EMPRESA.ciudad, addressCountry: 'ES' },
  openingHours: 'Mo-Fr 09:00-18:00',
};

for (const p of [...PAGINAS, NO_ENCONTRADA]) {
  const cabecera = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    p.index === false ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${SITE}${p.path}" />`,
    '<meta property="og:type" content="website" />', '<meta property="og:locale" content="es_ES" />', '<meta property="og:site_name" content="BEOSYS" />',
    `<meta property="og:title" content="${esc(p.title)}" />`, `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:url" content="${SITE}${p.path}" />`, `<meta property="og:image" content="${SITE}/compartir.png" />`,
    '<meta property="og:image:width" content="1200" />', '<meta property="og:image:height" content="630" />', '<meta name="twitter:card" content="summary_large_image" />',
    ...(p.path === '/' ? [`<script type="application/ld+json">${JSON.stringify(negocio).replace(/</g, '\\u003c')}</script>`] : []),
  ].join('\n    ');
  const html = plantilla.replace('<!--cabecera-->', () => cabecera).replace('<!--contenido-->', () => render(p.path));
  const destino = p.path === '/' ? 'dist/index.html' : `dist${p.path}.html`;
  await fs.mkdir(path.dirname(destino), { recursive: true });
  await fs.writeFile(destino, html);
}
const urls = PAGINAS.map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`).join('\n');
await fs.writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await fs.writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${PAGINAS.length + 1} páginas generadas.`);
