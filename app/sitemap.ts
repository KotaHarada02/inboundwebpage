import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';

const LAST_MODIFIED = '2026-12-03';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Array<{
    path: string;
    priority: number;
    changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
    lastModified?: string;
  }> = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/menu', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/food-and-drinks', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/access', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/events', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/vegan-ramen-osaka', priority: 0.8, changeFrequency: 'monthly', lastModified: '2026-12-13' },
    { path: '/ramen-near-itami-airport', priority: 0.8, changeFrequency: 'monthly', lastModified: '2026-12-13' },
  ];

  return pages.map((p) => ({
    url: `${siteConfig.url}${p.path}`,
    lastModified: p.lastModified ?? LAST_MODIFIED,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
