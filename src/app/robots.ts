import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-url';

export const dynamic = 'force-static';

// Search engines and AI crawlers are welcome; the mock admin stays out.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/admin/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
