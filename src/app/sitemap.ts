import type { MetadataRoute } from 'next';
import { allPages } from '@/lib/pages';
import { absoluteUrl, pagePath } from '@/lib/paths';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages().map(({ locale, slug }) => ({
    url: absoluteUrl(pagePath(locale, slug)),
    alternates: {
      languages: { en: absoluteUrl(pagePath('en', slug)), ms: absoluteUrl(pagePath('ms', slug)) },
    },
  }));
}
