import type { MetadataRoute } from 'next';
import { getSiteConfig } from '@/data/site';

export default function robots(): MetadataRoute.Robots {
  const config = getSiteConfig();
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    sitemap: `https://${config.domain}/sitemap.xml`,
  };
}
