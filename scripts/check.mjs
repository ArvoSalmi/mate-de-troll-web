import assert from 'node:assert/strict';
import { readFile, readdir, stat, access } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { catalog } from '../src/catalog.mjs';
const root=resolve('dist');
async function files(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);out.push(...(e.isDirectory()?await files(p):[p]));}return out;}
const all=await files(root);let checked=0;
for(const file of all.filter(f=>f.endsWith('.html'))){
  const html=await readFile(file,'utf8');
  assert.match(html,/<html lang="es-AR">/);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,`Un solo h1: ${file}`);
  assert.match(html,/<meta name="description"/);
  assert.match(html,/<link rel="canonical"/);
  assert.doesNotMatch(html,/href="#"|javascript:|file:\/\/|localhost|D:\\|TODO|Lorem ipsum/);
  assert.doesNotMatch(html,/fruits? power up|fruits-power-up|bancá|hecho por una persona|gratis para usar|los proyectos publicados son gratuitos/i);
  for(const m of html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)){
    const target=m[1];if(!target.startsWith('/')||target.startsWith('//'))continue;
    let path=join(root,target);if(target.endsWith('/'))path=join(path,'index.html');
    assert.ok((await stat(path)).isFile(),`Existe ${target}`);checked++;
  }
  for(const m of html.matchAll(/<img\b[^>]*>/g))assert.match(m[0],/\balt="[^"]*"/);
  const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
  for(const m of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.has(m[1]),`Existe ancla ${m[1]}`);
}
assert.equal(catalog.length,3);
await assert.rejects(access(join(root,'proyectos/fruits-power-up/index.html')));
await assert.rejects(access(join(root,'assets/fruits.webp')));
const home=await readFile(join(root,'index.html'),'utf8');
for(const id of ['modelos-3d','proximamente','acceso']) assert.ok(home.includes(`id="${id}"`));
assert.match(home,/Juegos de mesa/);
assert.match(home,/sitio web gratuito con juegos de navegador/);
assert.match(home,/Compra única/);
assert.match(home,/Suscripción/);
assert.doesNotMatch(home,/gestor de deudores/i);
assert.equal(catalog.filter(a=>a.available).length,1);
assert.equal(catalog.filter(a=>a.available)[0].slug,'cafelate');
for(const app of catalog)for(const d of app.downloads){assert.equal(new URL(d.url).hostname,'github.com');assert.ok(d.url.includes('/CafeLate-Releases/releases/download/v0.2.2/'));}
const appJs=await readFile('public/app.js','utf8');
assert.ok(!appJs.includes('fetch('),'Sin llamadas de seguimiento');
const imageBytes=(await Promise.all(all.filter(f=>/\.(webp|svg)$/.test(f)).map(f=>stat(f)))).reduce((s,f)=>s+f.size,0);
assert.ok(imageBytes<650000,`Presupuesto de imágenes: ${imageBytes}`);
console.log(`Correcto: ${all.filter(f=>f.endsWith('.html')).length} documentos HTML, ${checked} recursos/enlaces internos, ${catalog.length} fichas, secciones futuras y retiro de contenido verificados; ${(imageBytes/1024).toFixed(0)} KiB de imágenes.`);
