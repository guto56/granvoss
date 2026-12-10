'use client';
// Carrega o GSAP só quando um efeito precisa dele (fora da primeira tela de JavaScript).
let p: Promise<typeof import('./motion')> | null = null;
export function loadGsap() {
  p ??= import('./motion').then((m) => {
    m.registerGsap();
    (window as unknown as { __gsap?: boolean }).__gsap = true;
    return m;
  });
  return p;
}
