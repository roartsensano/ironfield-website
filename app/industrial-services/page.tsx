import type { Metadata } from 'next';
import { PageTemplate } from '@/components/PageTemplate';

export const metadata: Metadata = {
  title: 'Industrial Services | Ironfield Corporation',
  description: 'Ironfield delivers earthmoving, hauling, equipment deployment, and logistics support for mining, infrastructure, and industrial project environments across the Philippines.',
  openGraph: {
    title: 'Industrial Services | Ironfield Corporation',
    description: 'Heavy field capability — earthmoving, hauling, equipment deployment, and site logistics for demanding industrial operating environments.',
    images: [{ url: '/assets/earthmoving.webp', width: 1200, height: 630 }],
  },
};

export default function IndustrialServicesPage() {
  return <PageTemplate pageKey="services" />;
}
