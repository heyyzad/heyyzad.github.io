import { PROJECTS } from '@/content/projects';
import type { Locale } from '@/content/types';
import { env } from './env';

// Addresses without the base path: next/link and the metadata helpers add it.

export function homeHref(locale: Locale): string {
  return locale === 'ms' ? '/ms/' : '/';
}

export function projectHref(slug: string, locale: Locale): string {
  return `${homeHref(locale)}work/${slug}/`;
}

/** The home page when slug is left out, else the project page. */
export function pagePath(locale: Locale, slug?: string): string {
  return slug ? projectHref(slug, locale) : homeHref(locale);
}

/** Every page of the site, once per language. */
export function allPages(): { locale: Locale; slug?: string }[] {
  const slugs = [undefined, ...PROJECTS.map((p) => p.slug)];
  return (['en', 'ms'] as const).flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

/** The same page in the other language. */
export function twinHref(pathname: string): string {
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  if (path === '/ms/') return '/';
  if (path.startsWith('/ms/')) return path.slice(3);
  return '/ms' + path;
}

/** Full address, for canonical links, the sitemap and preview pictures. */
export function absoluteUrl(path: string): string {
  return env.siteUrl + path.replace(/^\//, '');
}

/** Old mockup links (/#care) forward to the project's own address. */
export const OLD_KEYS: Record<string, string> = Object.fromEntries(PROJECTS.map((p) => [p.key, p.slug]));

/** generateStaticParams for the project pages. */
export function projectParams(): { slug: string }[] {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}
