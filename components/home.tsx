'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowDown, ArrowRight, CheckCircle2, Factory, Globe2, Mail, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { Button } from '@/components/Button';
import { Container, Section } from '@/components/Section';
import { FadeUp } from '@/components/Motion';
import { capabilities, commodities, contact, fleet, platformPillars, proofPoints, services } from '@/data/site';

export function HomePage() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.42], [0, -170]);
  const heroScale = useTransform(scrollYProgress, [0, 0.42], [1.12, 1]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -280]);

  return (
    <main id="top" className="relative min-h-screen overflow-hidden bg-carbon text-concrete">
      <IndustrialBackdrop y={gridY} />
      <Hero y={heroY} scale={heroScale} />
      <CapabilityStrip />
      <OperatingPlatform />
      <PlatformPillars />
      <MiningTrading />
      <IndustrialServices />
      <Fleet />
      <FieldReadiness />
      <WhyIronfield />
      <FinalCta />
      <FloatingContact />
    </main>
  );
}

function IndustrialBackdrop({ y }: { y: MotionValue<number> }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 bg-grid bg-[size:88px_88px] opacity-[0.10]" />
      <div className="absolute -left-48 top-0 h-[560px] w-[560px] rounded-full bg-copper/10 blur-[130px]" />
      <div className="absolute -right-44 top-24 h-[620px] w-[620px] rounded-full bg-amber/10 blur-[150px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,242,235,.055),transparent_32%)]" />
    </div>
  );
}

function Hero({ y, scale }: { y: MotionValue<number>; scale: MotionValue<number> }) {
  return (
    <section className="relative z-10 flex min-h-[100svh] items-end overflow-hidden px-5 pb-10 pt-32 sm:px-8 lg:px-10 lg:pb-16">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image src="/assets/hero.webp" alt="Ironfield mining, trading and industrial operations" fill priority sizes="100vw" className="object-cover opacity-[0.82]" />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,9,12,.99)_0%,rgba(7,9,12,.90)_34%,rgba(7,9,12,.48)_72%,rgba(7,9,12,.76)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,12,.12)_0%,rgba(7,9,12,.38)_48%,#07090C_100%)]" />
      <div className="absolute inset-0 bg-grid bg-[size:72px_72px] opacity-[0.13]" />
      <motion.div aria-hidden="true" animate={{ x: ['-120%', '120%'] }} transition={{ duration: 9, repeat: Infinity, ease: 'linear' }} className="absolute top-0 h-full w-1/3 bg-scan opacity-[0.25]" />

      <Container className="relative z-10">
        <div className="max-w-[1240px]">
          <FadeUp>
            <div className="mb-7 inline-flex items-center gap-4 border-l-2 border-amber pl-4 font-mono text-[10px] uppercase tracking-[0.35em] text-amber sm:text-xs">
              Ironfield Corporation · Philippines & Southeast Asia
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="max-w-7xl text-balance font-display text-[13vw] font-bold uppercase leading-[0.82] tracking-[-0.095em] text-concrete sm:text-[10vw] lg:text-[7.4rem] xl:text-[9.1rem]">
              Integrated Mining, Commodity Trading & Industrial Operations
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <div className="mt-8 grid gap-8 lg:grid-cols-[.78fr_.68fr] lg:items-end">
              <h2 className="max-w-3xl font-display text-4xl font-semibold uppercase leading-[.92] tracking-[-0.06em] text-amber sm:text-6xl lg:text-7xl">
                Resource movement, market access, and field execution.
              </h2>
              <div className="border-l border-white/15 pl-6">
                <p className="max-w-2xl text-base leading-8 text-concrete/76 sm:text-lg">
                  Ironfield develops and operates industrial capabilities across mining, commodity trading, logistics, earthmoving, equipment, and infrastructure support.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="/contact">Request Capability Brief</Button>
                  <Button href="/commodity-trading" variant="secondary">Explore Platform</Button>
                </div>
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.28} className="mt-12 hidden lg:block">
            <div className="grid max-w-6xl grid-cols-4 border border-white/10 bg-carbon/45 shadow-panel backdrop-blur-xl">
              <Metric label="Platform" value="Mining + Trading" />
              <Metric label="Markets" value="PH + SE Asia" />
              <Metric label="Execution" value="Equipment-backed" />
              <Metric label="Contact" value="WhatsApp / Viber" />
            </div>
          </FadeUp>
        </div>
      </Container>
      <div className="absolute bottom-6 right-8 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-ash lg:flex">Scroll <ArrowDown className="h-3 w-3" /></div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-r border-white/10 p-5 last:border-r-0">
      <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-ash">{label}</div>
      <div className="mt-3 font-display text-xl font-semibold tracking-[-0.04em] text-concrete">{value}</div>
    </div>
  );
}

function CapabilityStrip() {
  return (
    <div className="relative z-10 border-y border-white/10 bg-carbon/90">
      <div className="reveal-mask flex overflow-hidden">
        <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 35, repeat: Infinity, ease: 'linear' }} className="flex min-w-max items-center">
          {[...capabilities, ...capabilities].map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-5 px-7 py-5 font-mono text-[11px] uppercase tracking-[0.28em] text-concrete/70">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />{item}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function OperatingPlatform() {
  return (
    <Section className="z-10 py-28 lg:py-44">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.08fr_.92fr] lg:items-end">
          <FadeUp>
            <p className="mb-7 font-mono text-xs uppercase tracking-[0.32em] text-amber">Integrated operations</p>
            <h2 className="max-w-5xl font-display text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.075em] text-concrete sm:text-7xl lg:text-8xl">
              An integrated operating platform for resources, logistics, and industrial execution.
            </h2>
          </FadeUp>
          <FadeUp delay={0.12}>
            <div className="border-l border-white/15 pl-7">
              <p className="text-xl leading-9 text-concrete/78">
                Ironfield brings mining support, commodity trading, field operations, equipment deployment, and logistics into a single enterprise-facing platform for resource and industrial partners.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {['Mining operations', 'Trading networks', 'Fleet assets', 'Logistics support'].map((item) => (
                  <div key={item} className="industrial-card p-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ash">{item}</div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </Container>
    </Section>
  );
}

function PlatformPillars() {
  return (
    <Section className="z-10 pt-4">
      <Container>
        <FadeUp className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.32em] text-amber">Business pillars</p>
            <h2 className="font-display text-5xl font-semibold uppercase leading-none tracking-[-0.07em] sm:text-7xl">Three-part industrial platform.</h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-ash">Mining operations, commodity trading, and industrial services define the corporate operating architecture.</p>
        </FadeUp>
        <div className="grid gap-4 lg:grid-cols-3">
          {platformPillars.map((service, index) => <CapabilityPanel key={service.title} service={service} index={index} />)}
        </div>
      </Container>
    </Section>
  );
}

function CapabilityPanel({ service, index }: { service: typeof platformPillars[number]; index: number }) {
  return (
    <FadeUp delay={index * 0.06}>
      <Link href={service.href}>
        <motion.article whileHover={{ y: -10 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="group relative min-h-[620px] overflow-hidden border border-white/10 bg-graphite shadow-panel">
          <Image src={service.image} alt={service.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover opacity-[0.64] transition duration-700 group-hover:scale-105 group-hover:opacity-[0.82]" />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/62 to-carbon/10" />
          <div className="absolute inset-0 bg-grid bg-[size:56px_56px] opacity-0 transition duration-700 group-hover:opacity-[0.25]" />
          <div className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.28em] text-amber">0{index + 1}</div>
          <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ash">{service.eyebrow}</p>
            <h3 className="mt-4 font-display text-4xl font-semibold uppercase leading-none tracking-[-0.06em] text-concrete">{service.title}</h3>
            <p className="mt-5 text-sm leading-7 text-concrete/72">{service.copy}</p>
            <div className="mt-7 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-amber">View capability <ArrowRight className="h-3.5 w-3.5" /></div>
          </div>
        </motion.article>
      </Link>
    </FadeUp>
  );
}

function MiningTrading() {
  return (
    <Section className="z-10 py-28 lg:py-40">
      <Container>
        <div className="grid gap-4 lg:grid-cols-2">
          <FadeUp className="relative min-h-[720px] overflow-hidden border border-white/10 shadow-panel">
            <Image src="/assets/mining-wide.webp" alt="Mining operations terrain" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-[0.76]" />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/45 to-transparent" />
            <div className="absolute bottom-0 p-7 sm:p-10">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.32em] text-amber">Mining operations</p>
              <h2 className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.07em] sm:text-7xl">Mine site execution.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-concrete/76">Positioned for mineral, quarry, aggregate, and site operations requiring equipment, hauling, loading, and field coordination.</p>
              <Button href="/mining" className="mt-8">View Mining</Button>
            </div>
          </FadeUp>
          <FadeUp delay={0.1} className="relative min-h-[720px] overflow-hidden border border-white/10 shadow-panel">
            <Image src="/assets/commodity.webp" alt="Commodity trading terrain and materials" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-[0.76]" />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/50 to-transparent" />
            <div className="absolute bottom-0 p-7 sm:p-10">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.32em] text-amber">Commodity trading platform</p>
              <h2 className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.07em] sm:text-7xl">Connecting resources to markets.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-concrete/76">Built for sourcing, buyer alignment, supplier coordination, transaction documentation, and commercial pathways for industrial commodities.</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {commodities.map((item) => <span key={item} className="border border-white/10 bg-carbon/50 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ash">{item}</span>)}
              </div>
            </div>
          </FadeUp>
        </div>
      </Container>
    </Section>
  );
}

function IndustrialServices() {
  return (
    <Section className="z-10">
      <Container>
        <FadeUp className="mb-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.32em] text-amber">Execution layer</p>
          <h2 className="font-display text-5xl font-semibold uppercase leading-none tracking-[-0.07em] sm:text-7xl">Industrial services that support the platform.</h2>
        </FadeUp>
        <div className="grid gap-4 lg:grid-cols-4">
          {services.map((item, index) => (
            <FadeUp key={item.title} delay={index * 0.05} className="industrial-card overflow-hidden">
              <div className="relative h-64"><Image src={item.image} alt={item.title} fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover opacity-[0.80]" /></div>
              <div className="p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-amber">{item.eyebrow}</p>
                <h3 className="mt-4 font-display text-2xl font-semibold uppercase leading-none tracking-[-0.04em]">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-ash">{item.copy}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Fleet() {
  return (
    <Section className="z-10">
      <Container>
        <div className="industrial-card overflow-hidden p-4 sm:p-6 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-[.72fr_1fr] lg:items-stretch">
            <FadeUp className="flex flex-col justify-between p-4 lg:p-8">
              <div>
                <p className="mb-5 font-mono text-xs uppercase tracking-[0.32em] text-amber">Fleet and asset base</p>
                <h2 className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.07em] sm:text-7xl">Branded equipment. Disciplined field presence.</h2>
                <p className="mt-7 text-lg leading-8 text-ash">Ironfield operates a branded, maintained fleet across active resource sites — supporting ore hauling, ground works, and material logistics as part of a unified industrial operating platform.</p>
              </div>
              <div className="mt-10 space-y-4">
                {fleet.map((item) => (
                  <div key={item.asset} className="grid gap-2 border-t border-white/10 py-4 sm:grid-cols-[1fr_.8fr_.8fr]">
                    <div className="font-display text-lg font-semibold tracking-[-0.03em] text-concrete">{item.asset}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">{item.role}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">{item.status}</div>
                  </div>
                ))}
              </div>
            </FadeUp>
            <div className="grid min-h-[720px] grid-cols-2 gap-px bg-white/10">
              {fleet.map((item, index) => (
                <div key={item.asset} className={index === 0 ? 'relative col-span-2 overflow-hidden bg-carbon' : 'relative overflow-hidden bg-carbon'}>
                  <Image src={item.image} alt={item.asset} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-[0.88]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon/72 to-transparent" />
                  <div className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.22em] text-concrete/70">{item.asset}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function FieldReadiness() {
  return (
    <Section className="z-10 py-20">
      <Container>
        <div className="grid gap-4 lg:grid-cols-[.92fr_1.08fr]">
          <FadeUp className="industrial-card p-8 lg:p-12">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.32em] text-amber">Field readiness</p>
            <h2 className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.07em] sm:text-6xl">Professional site presence at every operating layer.</h2>
            <p className="mt-7 text-lg leading-8 text-ash">From open-pit excavation to logistics coordination, Ironfield field teams operate with consistent standards — equipped for safety, structured for accountability, and ready for the demands of active industrial sites.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {['Uniformed field teams', 'PPE and site discipline', 'Operations coordination', 'Site-to-office accountability'].map((item) => (
                <div key={item} className="border border-white/10 bg-white/[0.025] p-4 font-mono text-[10px] uppercase tracking-[0.18em] text-concrete/70">{item}</div>
              ))}
            </div>
          </FadeUp>
          <FadeUp delay={0.1} className="relative min-h-[560px] overflow-hidden border border-white/10 shadow-panel">
            <Image src="/assets/operations-team.webp" alt="Ironfield field personnel and industrial operations" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-center opacity-[0.88]" />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/25 to-carbon/10" />
            <div className="absolute bottom-0 p-8 lg:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-amber">Site readiness</p>
              <h3 className="mt-4 font-display text-4xl font-semibold uppercase leading-none tracking-[-0.06em] sm:text-6xl">Prepared for resource environments.</h3>
            </div>
          </FadeUp>
        </div>
      </Container>
    </Section>
  );
}

function WhyIronfield() {
  const pillars = [
    { icon: Factory, title: 'Operational Capability', copy: 'Equipment-backed execution for mining, earthmoving, hauling, loading, and project-site environments.' },
    { icon: Globe2, title: 'Resource Networks', copy: 'Positioned around supplier, buyer, and commodity relationships across selected industrial markets.' },
    { icon: Truck, title: 'Logistics Integration', copy: 'Material movement, dispatch coordination, site access, and future marine logistics under one platform.' },
    { icon: ShieldCheck, title: 'Strategic Partnerships', copy: 'Enterprise-facing language and structure for industrial clients, trading counterparties, and institutional partners.' }
  ];
  return (
    <Section className="z-10 py-24">
      <Container>
        <FadeUp className="mb-12">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.32em] text-amber">Why Ironfield</p>
          <h2 className="font-display text-5xl font-semibold uppercase leading-none tracking-[-0.07em] sm:text-7xl">Built around capability, access, logistics, and partnerships.</h2>
        </FadeUp>
        <div className="grid gap-4 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, copy }) => (
            <FadeUp key={title} className="industrial-card p-7 lg:p-9">
              <Icon className="mb-8 h-7 w-7 text-amber" />
              <h3 className="font-display text-2xl font-semibold uppercase tracking-[-0.04em]">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-ash">{copy}</p>
            </FadeUp>
          ))}
        </div>
        <FadeUp delay={0.12} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {proofPoints.map((item) => (
            <div key={item} className="flex items-center gap-3 border border-white/10 bg-white/[0.025] p-4 font-mono text-[10px] uppercase tracking-[0.18em] text-concrete/70">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber" />{item}
            </div>
          ))}
        </FadeUp>
      </Container>
    </Section>
  );
}

function FinalCta() {
  return (
    <section id="contact" className="relative z-10 px-5 py-28 sm:px-8 lg:px-10 lg:py-40">
      <div className="absolute inset-0">
        <Image src="/assets/terrain-wide.webp" alt="Ironfield terrain operations" fill sizes="100vw" className="object-cover opacity-[0.38]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#07090C_0%,rgba(7,9,12,.78)_38%,#07090C_100%)]" />
      </div>
      <Container className="relative z-10">
        <FadeUp className="mx-auto max-w-5xl text-center">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.35em] text-amber">Partner with Ironfield</p>
          <h2 className="font-display text-6xl font-semibold uppercase leading-[0.86] tracking-[-0.08em] text-concrete sm:text-8xl lg:text-9xl">Discuss mining, trading, or site operations.</h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-concrete/72">For mine sites, commodity transactions, hauling requirements, equipment deployment, or industrial operating partnerships.</p>
          <div className="mx-auto mt-10 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
            <ContactCard label="Philippines" value={contact.philippinesDisplay} sub="WhatsApp / Viber" href={contact.whatsappPH} />
            <ContactCard label="Singapore" value={contact.singaporeDisplay} sub="WhatsApp" href={contact.whatsappSG} />
            <ContactCard label="Email" value={contact.email} sub="Capability brief" href={`mailto:${contact.email}`} />
          </div>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={`mailto:${contact.email}`}>Request Capability Brief</Button>
            <Button href={contact.whatsappPH} variant="secondary">WhatsApp Ironfield</Button>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}

function ContactCard({ label, value, sub, href }: { label: string; value: string; sub: string; href: string }) {
  return (
    <Link href={href} className="industrial-card block p-5 text-left transition hover:border-amber/50 hover:bg-amber/5">
      <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-amber">{label}</div>
      <div className="mt-3 font-display text-lg font-semibold tracking-[-0.03em] text-concrete">{value}</div>
      <div className="mt-2 text-sm text-ash">{sub}</div>
    </Link>
  );
}

function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
      <Link href={contact.whatsappPH} className="flex h-12 w-12 items-center justify-center rounded-full bg-amber text-carbon shadow-glow" aria-label="WhatsApp Ironfield Philippines"><MessageCircle className="h-5 w-5" /></Link>
      <Link href={`mailto:${contact.email}`} className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-carbon/80 text-concrete shadow-panel backdrop-blur lg:flex" aria-label="Email Ironfield"><Mail className="h-5 w-5" /></Link>
    </div>
  );
}
