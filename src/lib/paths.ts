import type { Locale } from '@/content/types';
import { env } from './env';

// Addresses without the base path: next/link and the metadata helpers add it.
// This file must not import content: client components use it.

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

/** The same page in the other language. */
export function twinHref(pathname: string): string {
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  if (path === '/ms/') return '/';
  if (path.startsWith('/ms/')) return path.slice(3);
  return '/ms' + path;
}

/** A site address with the base path written in, for plain links and scripts (next/link adds it itself). */
export function siteHref(path: string): string {
  return env.basePath + path;
}

/** A picture in public/img. Plain <img> needs the base path written in. */
export function imageSrc(file: string): string {
  return siteHref(`/img/${file}`);
}

/** Full address, for canonical links, the sitemap and preview pictures. */
export function absoluteUrl(path: string): string {
  return env.siteUrl + path.replace(/^\//, '');
}
