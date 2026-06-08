import type { Metadata } from 'next';
import { Space_Grotesk, Inter, IBM_Plex_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-space', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400','500','600'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://ironfieldcorp.com'),
  title: 'Ironfield Corporation | Integrated Mining, Commodity Trading & Industrial Operations',
  description: 'Ironfield Corporation is positioned as an integrated mining, commodity trading, logistics, equipment, and industrial operations platform in the Philippines and Southeast Asia.',
  openGraph: {
    title: 'Ironfield Corporation',
    description: 'Integrated Mining, Commodity Trading & Industrial Operations.',
    url: 'https://ironfieldcorp.com',
    siteName: 'Ironfield Corporation',
    images: [{ url: '/assets/hero.webp', width: 1200, height: 630 }],
    locale: 'en_PH',
    type: 'website'
  },
  icons: { icon: '/assets/ironfield-icon.png', apple: '/assets/ironfield-icon.png' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${mono.variable}`}>
      <body className="noise font-sans antialiased">
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
