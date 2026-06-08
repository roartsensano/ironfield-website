import type { Metadata } from 'next';
import { PageTemplate } from '@/components/PageTemplate';

export const metadata: Metadata = {
  title: 'Commodity Trading | Ironfield Corporation',
  description: 'Ironfield coordinates sourcing, buyer alignment, supplier networks, and trade documentation for nickel ore, iron ore, coal, and industrial commodities across the Philippines and Southeast Asia.',
  openGraph: {
    title: 'Commodity Trading | Ironfield Corporation',
    description: 'Mine-to-market commercial platform for mineral and industrial commodities. Supplier coordination, buyer alignment, and trade facilitation.',
    images: [{ url: '/assets/commodity.webp', width: 1200, height: 630 }],
  },
};

export default function CommodityTradingPage() {
  return <PageTemplate pageKey="trading" />;
}
