import type { Metadata } from 'next';
import { PageTemplate } from '@/components/PageTemplate';

export const metadata: Metadata = {
  title: 'Mining Operations | Ironfield Corporation',
  description: 'Ironfield provides integrated mining support across mineral, quarry, and aggregate environments — earthmoving, ore hauling, equipment deployment, and field coordination in the Philippines.',
  openGraph: {
    title: 'Mining Operations | Ironfield Corporation',
    description: 'Mine development support, earthmoving, hauling, and field coordination for resource environments across the Philippines.',
    images: [{ url: '/assets/mining-wide.webp', width: 1200, height: 630 }],
  },
};

export default function MiningPage() {
  return <PageTemplate pageKey="mining" />;
}
