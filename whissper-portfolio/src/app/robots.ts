import type { MetadataRoute } from 'next';
import { allowIndexing, siteOrigin } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();
  if (!allowIndexing(origin)) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${origin}/sitemap.xml` };
}
