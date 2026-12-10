import type { MetadataRoute } from 'next';
import { portfolio, site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...portfolio.map((p) => `/karya/${p.slug}/`)].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
