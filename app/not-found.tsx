import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-carbon px-6 text-concrete">
      <div className="max-w-xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">404</p>
        <h1 className="mt-4 font-display text-5xl font-bold uppercase tracking-[-0.05em]">Page not found</h1>
        <p className="mt-4 text-ash">The requested page does not exist.</p>
        <Link href="/" className="mt-8 inline-flex bg-amber px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-carbon transition hover:bg-concrete">Return Home</Link>
      </div>
    </main>
  );
}
