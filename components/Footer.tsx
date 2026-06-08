import Image from 'next/image';
import Link from 'next/link';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { contact, navItems } from '@/data/site';
import { Container } from '@/components/Section';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-carbon px-5 py-14 text-concrete sm:px-8 lg:px-10">
      <Container className="px-0">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr_.9fr]">
          <div>
            <Link href="/" aria-label="Ironfield Corporation home" className="relative block h-10 w-60">
              <Image src="/assets/ironfield-primary-white.png" alt="Ironfield Corporation" fill sizes="240px" className="object-contain object-left" />
            </Link>
            <p className="mt-6 max-w-lg text-sm leading-7 text-ash">
              Integrated mining, commodity trading, logistics, fleet, equipment, and industrial operations platform serving resource and infrastructure environments across the Philippines and Southeast Asia.
            </p>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-amber">Platform</p>
            <div className="grid gap-3">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="font-mono text-[11px] uppercase tracking-[0.18em] text-concrete/64 transition hover:text-amber">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-amber">Direct contact</p>
            <div className="space-y-3 text-sm text-ash">
              <Link href={contact.whatsappPH} className="flex items-center gap-3 transition hover:text-amber">
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>PH WhatsApp / Viber<br /><span className="font-display font-semibold text-concrete">{contact.philippinesDisplay}</span></span>
              </Link>
              <Link href={contact.whatsappSG} className="flex items-center gap-3 transition hover:text-amber">
                <Phone className="h-4 w-4 shrink-0" />
                <span>SG WhatsApp<br /><span className="font-display font-semibold text-concrete">{contact.singaporeDisplay}</span></span>
              </Link>
              <Link href={`mailto:${contact.email}`} className="flex items-center gap-3 transition hover:text-amber">
                <Mail className="h-4 w-4 shrink-0" />
                <span className="font-display font-semibold text-concrete">{contact.email}</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-concrete/42 sm:flex-row">
          <span>© {new Date().getFullYear()} Ironfield Corporation. All rights reserved.</span>
          <span>Philippines & Southeast Asia</span>
        </div>
      </Container>
    </footer>
  );
}
