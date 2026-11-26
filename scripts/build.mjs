import { mkdir, cp, writeFile } from 'node:fs/promises';
import { catalog } from '../src/catalog.mjs';
import { home, detail, privacy, notFound } from '../src/templates.mjs';
await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });
await writeFile('dist/index.html', home(catalog));
for (const app of catalog) {
  await mkdir(`dist/proyectos/${app.slug}`, { recursive: true });
  await writeFile(`dist/proyectos/${app.slug}/index.html`, detail(app));
}
await mkdir('dist/privacidad', { recursive: true });
await writeFile('dist/privacidad/index.html', privacy());
await writeFile('dist/404.html', notFound());
const paths = ['', ...catalog.map(a => `proyectos/${a.slug}/`), 'privacidad/'];
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(p=>`<url><loc>https://web.matedetroll.workers.dev/${p}</loc></url>`).join('')}</urlset>`);
console.log(`Sitio generado: ${paths.length} páginas y 404, ${catalog.length} proyectos.`);
