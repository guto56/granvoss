// Pós-build: os scripts do Next passam a rodar depois da primeira pintura.
// O HTML estático aparece na hora; a hidratação vem logo em seguida (próximo frame).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'out';
const TAG = /<script src="(\/_next\/static\/chunks\/[^"]+\.js)"( id="[^"]+")? async=""><\/script>/g;

function walk(dir, acc = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, acc);
    else if (p.endsWith('.html')) acc.push(p);
  }
  return acc;
}

let n = 0;
for (const file of walk(OUT)) {
  let html = readFileSync(file, 'utf8');
  if (html.includes('data-deferred-hydration')) continue;
  const list = [];
  html = html.replace(TAG, (_, src, id) => {
    list.push([src, id ? id.match(/"([^"]+)"/)[1] : '']);
    return '';
  });
  if (!list.length) continue;
  // Sem preload: baixar o JS antes da primeira pintura disputa banda com o conteúdo visível
  html = html.replace(/<link rel="preload" as="script" fetchPriority="low" href="[^"]+"\/>/g, '');
  const boot =
    `<script data-deferred-hydration>(function(){var s=${JSON.stringify(list)},d=0;` +
    `function go(){if(d)return;d=1;s.forEach(function(x){var e=document.createElement('script');e.src=x[0];e.async=true;if(x[1])e.id=x[1];document.body.appendChild(e)})}` +
    `requestAnimationFrame(function(){setTimeout(go,0)});setTimeout(go,1000)})()</script>`;
  // Pré-carrega só as fontes do primeiro quadro (Cormorant 300 e Manrope); itálicos e 400 vêm sob demanda
  const lazyFonts = [...html.matchAll(/@font-face\{font-family:cormorant;src:url\(([^)]+)\)[^}]*font-weight:(\d+);font-style:(\w+)\}/g)]
    .filter((m) => m[2] !== '300' || m[3] !== 'normal')
    .map((m) => m[1]);
  for (const u of new Set(lazyFonts)) html = html.replace(`<link rel="preload" href="${u}" as="font" crossorigin="" type="font/woff2"/>`, '');
  html = html.replace('</body>', `${boot}</body>`);
  writeFileSync(file, html);
  n++;
}
console.log(`defer-hydration: ${n} páginas`);
