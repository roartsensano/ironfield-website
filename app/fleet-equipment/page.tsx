import type { Metadata } from 'next';
import { PageTemplate } from '@/components/PageTemplate';

export const metadata: Metadata = {
  title: 'Fleet & Equipment | Ironfield Corporation',
  description: 'Ironfield operates a heavy-duty dump truck fleet, excavators, loaders, and support equipment across active mine sites and industrial environments in the Philippines.',
  openGraph: {
    title: 'Fleet & Equipment | Ironfield Corporation',
    description: 'Equipment-backed industrial presence — branded fleet and heavy machinery deployed across resource sites and industrial operating environments.',
    images: [{ url: '/assets/branded-truck-real.webp', width: 1200, height: 630 }],
  },
};

export default function FleetPage() {
  return <PageTemplate pageKey="fleet" />;
}
