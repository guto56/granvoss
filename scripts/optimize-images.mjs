// Gera WebP otimizados + LQIP a partir de source-assets/ai.
// Produtos: <slug>-1.jpg / <slug>-2.jpg (quadrados) -> recorte 4:5.
// Seções: origem, lacre, envio -> 16:11.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC = 'source-assets/ai';
const OUT_P = 'public/products';
const OUT_S = 'public/sections';
const SECTIONS = ['origem', 'lacre', 'envio'];
await fs.mkdir(OUT_P, { recursive: true });
await fs.mkdir(OUT_S, { recursive: true });

const lqip = {};
const crush = (img) => img.linear(1.06, -6); // aprofunda os pretos

for (const file of (await fs.readdir(SRC)).filter((f) => f.endsWith('.jpg'))) {
  const name = path.parse(file).name;
  const isSection = SECTIONS.includes(name);
  const input = path.join(SRC, file);
  const meta = await sharp(input).metadata();
  let base = sharp(input);
  if (!isSection) {
    const w = Math.round((meta.height * 4) / 5);
    base = base.extract({ left: Math.round((meta.width - w) / 2), top: 0, width: w, height: meta.height });
  }
  const buf = await crush(base).toBuffer();
  const sizes = isSection ? [640, 1280] : [480, 820];
  const out = isSection ? OUT_S : OUT_P;
  for (const s of sizes) {
    await sharp(buf).resize({ width: s }).webp({ quality: 78, effort: 6 }).toFile(path.join(out, `${name}-${s}.webp`));
  }
  const tiny = await sharp(buf).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  lqip[name] = `data:image/webp;base64,${tiny.toString('base64')}`;
}
await fs.writeFile('content/lqip.json', JSON.stringify(lqip, null, 1));
console.log('ok', Object.keys(lqip).length);
