'use client';
// GSAP carregado de forma estática (home) ou sob demanda com loadGsap() nas demais páginas.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let registered = false;
export function registerGsap() {
  if (registered || typeof window === 'undefined') return gsap;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.config({ nullTargetWarn: false });
  (window as unknown as { __gsap?: boolean }).__gsap = true;
  registered = true;
  return gsap;
}

export { gsap, ScrollTrigger, SplitText };
export { EASE, EASE_ARR, reducedMotion, finePointer } from './ease';
