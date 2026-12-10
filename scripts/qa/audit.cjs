// Auditoria: erros de console, overflow horizontal, CLS, links quebrados e screenshots.
// Uso: node scripts/qa/audit.cjs [baseURL]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = process.argv[2] || 'http://localhost:4173';
const PAGES = ['/', '/catalogo/', '/produto/khamrah/', '/produto/baccarat-rouge/', '/finalizar/', '/sobre/', '/originalidade/', '/faq/', '/envio/', '/trocas/', '/contato/', '/privacidade/', '/termos/', '/nao-existe/'];
const WIDTHS = [390, 768, 1024, 1440, 1920];
const OUT = 'qa/shots';
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const report = [];
  const links = new Set();
  for (const w of WIDTHS) {
    const ctx = await b.newContext({ viewport: { width: w, height: w < 768 ? 844 : w < 1440 ? 1024 : 900 }, deviceScaleFactor: 1, hasTouch: w < 1024, isMobile: w < 768 });
    await ctx.addInitScript(() => {
      localStorage.setItem('granvoss-cookies', 'aceito');
      window.__cls = 0;
      new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (window.__cls += e.value))).observe({ type: 'layout-shift', buffered: true });
    });
    for (const p of PAGES) {
      const pg = await ctx.newPage();
      const errs = [];
      pg.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
      pg.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
      pg.on('response', (r) => r.status() >= 400 && !r.url().includes('_rsc') && !r.url().includes('nao-existe') && errs.push(`${r.status()} ${r.url()}`));
      await pg.goto(BASE + p, { waitUntil: 'networkidle' });
      await pg.waitForTimeout(p === '/' ? 3000 : 1500);
      const r = await pg.evaluate(() => {
        const de = document.documentElement;
        const over = [...document.querySelectorAll('body *')].filter((e) => {
          const r = e.getBoundingClientRect();
          return r.width && (r.right > de.clientWidth + 1 || r.left < -1) && getComputedStyle(e).position !== 'fixed' && !e.closest('[data-card],.no-scrollbar,[aria-hidden="true"],.overflow-hidden,.overflow-x-auto,[class*="overflow-hidden"]');
        }).slice(0, 5).map((e) => e.tagName + '.' + (e.className?.baseVal ?? e.className).toString().slice(0, 60));
        return { scrollW: de.scrollWidth, clientW: de.clientWidth, cls: window.__cls, over, links: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')) };
      });
      r.links.forEach((l) => links.add(l.split('?')[0].split('#')[0]));
      await pg.screenshot({ path: `${OUT}/${w}${p.replace(/\//g, '_') || '_'}.png` });
      report.push({ w, p, overflow: r.scrollW > r.clientW, over: r.over, cls: +r.cls.toFixed(4), errs });
      await pg.close();
    }
    await ctx.close();
  }
  await b.close();
  // Links internos x arquivos exportados
  const broken = [...links].filter((l) => {
    const f = path.join('out', l, l.endsWith('/') ? 'index.html' : '');
    return !fs.existsSync(f) && !fs.existsSync(path.join('out', l + '.html'));
  });
  const bad = report.filter((r) => r.overflow || r.over.length || r.cls > 0.05 || r.errs.length);
  console.log(JSON.stringify({ pages: report.length, problems: bad, brokenLinks: broken, maxCLS: Math.max(...report.map((r) => r.cls)) }, null, 1));
})();
