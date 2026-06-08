import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
};

export function Button({ href, children, variant = 'primary', className }: ButtonProps) {
  const base = 'group inline-flex h-12 items-center justify-center gap-2 rounded-none px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] transition duration-300';
  const variants = {
    primary: 'bg-amber text-carbon shadow-glow hover:bg-concrete',
    secondary: 'border border-white/14 bg-white/[0.045] text-concrete backdrop-blur-xl hover:border-amber/60 hover:bg-amber/10 hover:text-amber',
    ghost: 'text-concrete/70 hover:text-amber'
  };
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
      <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
