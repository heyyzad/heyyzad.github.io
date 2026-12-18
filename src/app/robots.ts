import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/paths';

export const dynamic = 'force-static';

// Crawling stays open so search engines can read each page's own robots tag.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: absoluteUrl('/sitemap.xml') };
}
