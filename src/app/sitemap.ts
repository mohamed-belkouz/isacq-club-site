import type { MetadataRoute } from 'next';
import { seedEvents } from '@/lib/data';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number][] = [
    ['/', 1], ['/club', 0.9], ['/filiere', 0.9], ['/activites', 0.9],
    ['/actualites', 0.8], ['/bureau', 0.7], ['/cellules', 0.7],
    ['/galerie', 0.6], ['/contact', 0.6],
  ];
  const staticPages = pages.map(([path, priority]) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority,
  }));
  const seen = new Set<string>();
  const events = seedEvents
    .filter((e) => e.slug && !seen.has(e.slug) && seen.add(e.slug))
    .map((e) => ({
      url: `${SITE_URL}/activites/${e.slug}`,
      lastModified: e.date ? new Date(e.date) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));
  return [...staticPages, ...events];
}
