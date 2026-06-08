'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navItems } from '@/data/site';
import { Button } from '@/components/Button';

export function Header() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 120], ['rgba(7,9,12,0)', 'rgba(7,9,12,.91)']);
  const borderColor = useTransform(scrollY, [0, 120], ['rgba(255,255,255,0)', 'rgba(255,255,255,.12)']);

  return (
    <motion.header
      style={{ backgroundColor: background, borderColor }}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-10"
    >
      <div className="mx-auto flex max-w-[1520px] items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="Ironfield Corporation home" onClick={() => setOpen(false)}>
          <span className="relative h-10 w-48 sm:w-60 lg:w-72">
            <Image src="/assets/ironfield-primary-white.png" alt="Ironfield Corporation" fill sizes="288px" className="object-contain object-left" priority />
          </span>
        </Link>

        <nav className="hidden items-center gap-7 xl:gap-9 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="group relative font-mono text-[10px] uppercase tracking-[0.23em] text-concrete/64 transition hover:text-concrete">
              {item.label}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-amber transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block"><Button href="/contact" variant="secondary" className="h-11 px-4">Request Brief</Button></div>
        <button onClick={() => setOpen((value) => !value)} className="inline-flex h-11 w-11 items-center justify-center border border-white/12 bg-white/[0.045] text-concrete lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-4 max-w-[1520px] border border-white/10 bg-carbon/95 p-4 shadow-panel backdrop-blur-xl lg:hidden">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-white/10 px-2 py-4 font-mono text-xs uppercase tracking-[0.24em] text-concrete/72 last:border-b-0 hover:text-amber">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" onClick={() => setOpen(false)} className="mt-4 flex h-12 w-full items-center justify-center bg-amber px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-carbon shadow-glow">Request Capability Brief</Link>
        </div>
      )}
    </motion.header>
  );
}
