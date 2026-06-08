import type { Metadata } from 'next';
import { PageTemplate } from '@/components/PageTemplate';

export const metadata: Metadata = {
  title: 'Company | Ironfield Corporation',
  description: 'Ironfield Corporation is an integrated mining, commodity trading, industrial services, and logistics platform operating across the Philippines and Southeast Asia.',
  openGraph: {
    title: 'Company | Ironfield Corporation',
    description: 'A disciplined industrial operating group built around mining, commodity trading, fleet deployment, and logistics — structured for enterprise and institutional partnerships.',
    images: [{ url: '/assets/operations-team.webp', width: 1200, height: 630 }],
  },
};

export default function CompanyPage() {
  return <PageTemplate pageKey="company" />;
}
