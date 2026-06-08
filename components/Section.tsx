import { cn } from '@/lib/utils';

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-10', className)}>{children}</div>;
}

export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <section id={id} className={cn('relative py-20 sm:py-28 lg:py-36', className)}>{children}</section>;
}
