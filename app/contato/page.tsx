import type { Metadata } from 'next';
import { InfoPage } from '@/components/layout/InfoPage';
import { ContactForm } from '@/components/layout/ContactForm';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/content/site.config';

export const metadata: Metadata = { title: 'Contato', description: 'Fale com a Granvoss Conect pelo WhatsApp, Instagram ou e-mail.', alternates: { canonical: '/contato/' } };

export default function Page() {
  const channels = [
    { icon: 'whatsapp' as const, t: 'WhatsApp', v: site.whatsappDisplay, href: `https://wa.me/${site.whatsapp}` },
    { icon: 'instagram' as const, t: 'Instagram', v: `@${site.instagram}`, href: site.instagramUrl },
    { icon: 'mail' as const, t: 'E-mail', v: site.email, href: `mailto:${site.email}` },
  ];
  return (
    <InfoPage
      title={<>Fale <span className="italic text-accent">com a gente</span></>}
      intro={`Respondemos rápido, ${site.hours.toLowerCase()}. O jeito mais rápido é o WhatsApp.`}
      aside={
        <ul className="grid gap-3">
          {channels.map((c) => (
            <li key={c.t}>
              <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex items-center gap-4 rounded-[var(--r-md)] bg-surface p-5 shadow-[inset_0_0_0_1px_var(--c-line)] transition-[box-shadow,transform] duration-[var(--d-base)] ease-out active:scale-[.99] hover:-translate-y-0.5 hover:shadow-[inset_0_0_0_1px_var(--c-accent)]">
                <Icon name={c.icon} size={24} className="text-accent" />
                <span className="min-w-0 flex-1">
                  <span className="t-small block muted">{c.t}</span>
                  <span className="t-body block truncate">{c.v}</span>
                </span>
                <Icon name="arrowOut" size={18} className="text-muted transition-colors group-hover:text-accent" />
              </a>
            </li>
          ))}
        </ul>
      }
    >
      <ContactForm />
    </InfoPage>
  );
}
