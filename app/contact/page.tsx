import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/Button';
import { Container } from '@/components/Section';
import { contact } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact | Ironfield Corporation',
  description: 'Contact Ironfield Corporation for mining operations, commodity trading, hauling, equipment deployment, or industrial partnership inquiries. Reach us via WhatsApp, Viber, or email.',
  openGraph: {
    title: 'Contact | Ironfield Corporation',
    description: 'Philippines WhatsApp / Viber: +63 917 790 1184 · Singapore WhatsApp: +65 8730 5877 · Email: info@ironfieldcorp.com',
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-carbon text-concrete">
      <section className="relative flex min-h-screen items-end overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:px-10">
        <Image src="/assets/terrain-wide.webp" alt="Ironfield operations" fill priority sizes="100vw" className="object-cover opacity-[0.42]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#07090C_0%,rgba(7,9,12,.88)_48%,rgba(7,9,12,.60)_100%)]" />
        <Container className="relative z-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_.8fr] lg:items-end">
            <div>
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.35em] text-amber">Contact</p>
              <h1 className="font-display text-6xl font-semibold uppercase leading-[0.86] tracking-[-0.08em] sm:text-8xl lg:text-9xl">Talk to Ironfield.</h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-concrete/76">For mining operations, commodity trading, hauling, equipment deployment, site support, or partnership inquiries.</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href={contact.whatsappPH}>WhatsApp Philippines</Button>
                <Button href={`mailto:${contact.email}`} variant="secondary">Send Email</Button>
              </div>
            </div>
            <div className="space-y-3">
              <ContactLine
                icon={<MessageCircle />}
                label="Philippines WhatsApp / Viber"
                value={contact.philippinesDisplay}
                href={contact.whatsappPH}
                secondary={{ label: 'Call', href: contact.telPH }}
              />
              <ContactLine
                icon={<Phone />}
                label="Singapore WhatsApp"
                value={contact.singaporeDisplay}
                href={contact.whatsappSG}
                secondary={{ label: 'Call', href: contact.telSG }}
              />
              <ContactLine
                icon={<Mail />}
                label="Email"
                value={contact.email}
                href={`mailto:${contact.email}`}
              />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function ContactLine({
  icon,
  label,
  value,
  href,
  secondary,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  secondary?: { label: string; href: string };
}) {
  return (
    <div className="industrial-card flex items-center gap-5 p-5">
      <Link href={href} className="flex flex-1 items-center gap-5 transition hover:opacity-80" aria-label={`${label}: ${value}`}>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-amber text-carbon [&_svg]:h-5 [&_svg]:w-5">{icon}</span>
        <span>
          <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ash">{label}</span>
          <span className="mt-1 block font-display text-xl font-semibold tracking-[-0.03em]">{value}</span>
        </span>
      </Link>
      {secondary && (
        <Link href={secondary.href} className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-amber transition hover:text-concrete sm:block">
          {secondary.label}
        </Link>
      )}
    </div>
  );
}
