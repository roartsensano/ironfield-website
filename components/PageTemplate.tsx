import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/Button';
import { Container, Section } from '@/components/Section';
import { contact, pageData } from '@/data/site';

type PageKey = keyof typeof pageData;

export function PageTemplate({ pageKey }: { pageKey: PageKey }) {
  const page = pageData[pageKey];
  return (
    <main className="min-h-screen bg-carbon text-concrete">

      {/* Hero */}
      <section className="relative flex min-h-[82svh] items-end overflow-hidden px-5 pb-12 pt-32 sm:px-8 lg:px-10">
        <Image src={page.image} alt={page.title} fill priority sizes="100vw" className="object-cover opacity-[0.72]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#07090C_0%,rgba(7,9,12,.90)_42%,rgba(7,9,12,.42)_100%)]" />
        <div className="absolute inset-0 bg-grid bg-[size:72px_72px] opacity-[0.12]" />
        <Container className="relative z-10">
          <div className="max-w-5xl">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.35em] text-amber">{page.eyebrow}</p>
            <h1 className="font-display text-6xl font-semibold uppercase leading-[0.86] tracking-[-0.08em] sm:text-8xl lg:text-9xl">{page.title}</h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-concrete/76">{page.copy}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Request Capability Brief</Button>
              <Button href="/" variant="secondary">Back to Homepage</Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Key Capabilities */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[.75fr_1fr] lg:items-start">
            <div>
              <p className="mb-5 font-mono text-xs uppercase tracking-[0.32em] text-amber">Operating focus</p>
              <h2 className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.07em] sm:text-6xl">{page.focusTitle}</h2>
              <p className="mt-8 text-base leading-8 text-ash">{page.detail}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {page.points.map((point) => (
                <div key={point} className="industrial-card flex items-center gap-3 p-5 font-mono text-[11px] uppercase tracking-[0.18em] text-concrete/72">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-amber" />{point}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Sub-services */}
      {page.subServices && page.subServices.length > 0 && (
        <section className="px-5 pb-20 sm:px-8 lg:px-10">
          <Container>
            <div className="grid gap-4 sm:grid-cols-2">
              {page.subServices.map((service) => (
                <div key={service.title} className="industrial-card p-7 lg:p-9">
                  <h3 className="font-display text-2xl font-semibold uppercase leading-none tracking-[-0.04em]">{service.title}</h3>
                  <p className="mt-5 text-sm leading-7 text-ash">{service.copy}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Contact CTA */}
      <section className="px-5 pb-24 sm:px-8 lg:px-10">
        <Container>
          <div className="industrial-card grid gap-8 p-8 lg:grid-cols-[1fr_.8fr] lg:p-12">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.32em] text-amber">Contact Ironfield</p>
              <h2 className="font-display text-4xl font-semibold uppercase leading-none tracking-[-0.06em] sm:text-6xl">Discuss mining, trading, or industrial operations.</h2>
            </div>
            <div className="grid gap-3">
              <ContactRow icon={<MessageCircle className="h-4 w-4 shrink-0 text-amber" />} label="PH WhatsApp / Viber" value={contact.philippinesDisplay} href={contact.whatsappPH} />
              <ContactRow icon={<Phone className="h-4 w-4 shrink-0 text-amber" />} label="SG WhatsApp" value={contact.singaporeDisplay} href={contact.whatsappSG} />
              <ContactRow icon={<Mail className="h-4 w-4 shrink-0 text-amber" />} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
            </div>
          </div>
        </Container>
      </section>

    </main>
  );
}

function ContactRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <Link href={href} className="flex items-center justify-between gap-3 border border-white/10 p-4 text-sm transition hover:border-amber/60 hover:bg-amber/[0.04]">
      <span className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ash">{icon}{label}</span>
      <span className="font-display text-base font-semibold tracking-[-0.02em] text-concrete">{value}</span>
    </Link>
  );
}
