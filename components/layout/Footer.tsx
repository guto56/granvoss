'use client';
import Link from '@/components/ui/Link';
import { site } from '@/content/site.config';
import { Icon } from '@/components/ui/Icon';
import { footerNav } from './nav';
import { Wordmark } from './Wordmark';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-[2] border-t border-line pt-24 pb-10 lg:pt-32">
      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-[clamp(36px,4.5vw,64px)] leading-[1] font-light tracking-[-0.015em]">
              {site.slogan.replace('.', '')}
              <span className="text-accent">.</span>
            </p>
            <p className="t-body mt-6 max-w-sm muted">{site.description}</p>
            <div className="mt-8 flex gap-2">
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-11 place-items-center rounded-full text-muted shadow-[inset_0_0_0_1px_var(--c-line)] transition-[color,box-shadow,transform] duration-[var(--d-fast)] ease-out active:scale-[.92] hover:text-accent hover:shadow-[inset_0_0_0_1px_var(--c-accent)]">
                <Icon name="whatsapp" size={20} />
              </a>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full text-muted shadow-[inset_0_0_0_1px_var(--c-line)] transition-[color,box-shadow,transform] duration-[var(--d-fast)] ease-out active:scale-[.92] hover:text-accent hover:shadow-[inset_0_0_0_1px_var(--c-accent)]">
                <Icon name="instagram" size={20} />
              </a>
              <a href={`mailto:${site.email}`} aria-label="E-mail" className="grid size-11 place-items-center rounded-full text-muted shadow-[inset_0_0_0_1px_var(--c-line)] transition-[color,box-shadow,transform] duration-[var(--d-fast)] ease-out active:scale-[.92] hover:text-accent hover:shadow-[inset_0_0_0_1px_var(--c-accent)]">
                <Icon name="mail" size={20} />
              </a>
            </div>
          </div>
          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {footerNav.map((g) => (
              <div key={g.title}>
                <h2 className="t-small mb-5 text-muted">{g.title}</h2>
                <ul className="grid gap-3">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link t-small hover:text-accent-hi">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <ul className="mt-20 flex flex-wrap gap-x-8 gap-y-3 t-small text-muted">
          <li className="flex items-center gap-2"><Icon name="pix" size={18} /> Pix com {Math.round(site.pixDiscount * 100)}% off</li>
          <li className="flex items-center gap-2"><Icon name="card" size={18} /> Até {site.installments}x sem juros</li>
          <li className="flex items-center gap-2"><Icon name="truck" size={18} /> Envio para todo o Brasil</li>
          <li className="flex items-center gap-2"><Icon name="seal" size={18} /> Originais e lacrados</li>
        </ul>

        <div className="mt-16 overflow-hidden" aria-hidden>
          <Wordmark size="xl" className="block text-[clamp(56px,14.6vw,232px)] leading-[0.85] text-text/90" />
        </div>
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-line pt-6 t-micro text-muted sm:flex-row">
          <p>© {year} {site.name}. Todos os direitos reservados.</p>
          <p>Fotos de produto ilustrativas.</p>
        </div>
      </div>
    </footer>
  );
}
