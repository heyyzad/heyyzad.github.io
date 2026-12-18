import { PROJECTS } from '@/content/projects';
import type { Locale } from '@/content/types';

/** Every page of the site, once per language. */
export function allPages(): { locale: Locale; slug?: string }[] {
  const slugs = [undefined, ...PROJECTS.map((p) => p.slug)];
  return (['en', 'ms'] as const).flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

/** generateStaticParams for the project pages. */
export function projectParams(): { slug: string }[] {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

/** Old mockup links (/#care) forward to the project's own address. */
export const OLD_KEYS: Record<string, string> = Object.fromEntries(PROJECTS.map((p) => [p.key, p.slug]));
