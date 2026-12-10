'use client';
import { useLayoutEffect, useRef } from 'react';
import { sectionImg } from '@/lib/media';
import { registerGsap, gsap, reducedMotion } from '@/lib/motion';
import { Img } from '@/components/ui/Img';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { Icon, type IconName } from '@/components/ui/Icon';

const PROOFS: { img: string; icon: IconName; title: string; body: string; alt: string }[] = [
  { img: 'lacre', icon: 'seal', title: 'Lacrado de fábrica', body: 'O frasco chega na caixa original, com o celofane intacto e o código de lote impresso.', alt: 'Caixa preta de perfume lacrada no celofane com faixa dourada' },
  { img: 'origem', icon: 'shield', title: 'Procedência registrada', body: 'Trabalhamos com importação direta e guardamos a nota de cada remessa. Se quiser, mostramos.', alt: 'Lascas de oud, âmbar e açafrão sobre pedra escura' },
  { img: 'envio', icon: 'truck', title: 'Envio rastreado', body: 'Embalagem reforçada e código de rastreio no seu WhatsApp assim que o pedido é postado.', alt: 'Pacote embrulhado em papel preto com fita dourada' },
];

export function Provenance() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;
    registerGsap();
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((img) => {
        gsap.fromTo(img, { yPercent: -3 }, { yPercent: 3, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} aria-labelledby="prov-title" className="section">
      <div className="container-x">
        <SectionHead title={<span id="prov-title">Original, <span className="italic">sem letra miúda</span></span>} intro="Perfume importado só vale a pena quando é original. Por isso cada etapa é registrada, do fornecedor até a sua porta." />
        <ul className="mt-16 grid gap-14 md:grid-cols-3 md:gap-6 lg:mt-24">
          {PROOFS.map((p, i) => (
            <li key={p.title} className={i === 1 ? 'md:mt-24' : ''}>
              <Reveal kind="clip" delay={i * 0.08} className="overflow-hidden">
                <div data-parallax className="scale-[1.08]">
                  <Img {...sectionImg(p.img)} alt={p.alt} sizes="(min-width: 768px) 33vw, 100vw" ratio="4 / 5" />
                </div>
              </Reveal>
              <Reveal kind="fade" delay={0.1} className="mt-6">
                <h3 className="t-h3 flex items-center gap-3">
                  <Icon name={p.icon} size={24} className="text-accent" /> {p.title}
                </h3>
                <p className="t-body mt-3 max-w-[38ch] muted">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
