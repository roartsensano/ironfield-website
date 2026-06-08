import type { MetadataRoute } from 'next';

const base = 'https://ironfieldcorp.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/mining', '/commodity-trading', '/industrial-services', '/fleet-equipment', '/company', '/contact'].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));
}
