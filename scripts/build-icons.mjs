// Gera components/ui/icons.generated.ts com o SVG (peso Light) dos ícones Phosphor usados no site.
// Para adicionar um ícone: inclua no mapa abaixo e rode `node scripts/build-icons.mjs`.
import fs from 'node:fs';
const MAP = {
  bag: 'handbag', search: 'magnifying-glass', close: 'x', plus: 'plus', minus: 'minus', arrow: 'arrow-right', arrowOut: 'arrow-up-right',
  arrowBack: 'arrow-left', check: 'check', whatsapp: 'whatsapp-logo', instagram: 'instagram-logo', mail: 'envelope', truck: 'truck',
  seal: 'seal-check', package: 'package', card: 'credit-card', pix: 'pix-logo', trash: 'trash', caret: 'caret-down',
  filters: 'sliders-horizontal', warning: 'warning-circle', clock: 'clock', tag: 'tag', shield: 'shield-check', spinner: 'circle-notch',
};
const out = {};
for (const [k, f] of Object.entries(MAP)) {
  const svg = fs.readFileSync(`node_modules/@phosphor-icons/core/assets/light/${f}-light.svg`, 'utf8');
  out[k] = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
}
fs.writeFileSync('components/ui/icons.generated.ts', `// Gerado por scripts/build-icons.mjs (Phosphor Icons, peso Light). Não edite à mão.\nexport const ICONS = ${JSON.stringify(out, null, 1)} as const;\n`);
console.log('icons', Object.keys(out).length);
