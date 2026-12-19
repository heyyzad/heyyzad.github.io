import type { Metadata } from 'next';
import { FAQ } from '@/content/faq';
import { projectBySlug, projectName } from '@/content/projects';
import { SITE } from '@/content/site';
import type { Locale, Project } from '@/content/types';
import { SKILL_RIBBON, TOOL_RIBBON } from '@/content/ui';
import { env } from './env';
import { absoluteUrl, pagePath, siteHref } from './paths';

/** Shortens to at most 160 characters at a word break. */
function fit(text: string): string {
  if (text.length <= 160) return text;
  const cut = text.slice(0, 159);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '') + '\u2026';
}

function projectDescription(p: Project, locale: Locale): string {
  const body = p.type === 'public' ? p.desc[locale] : p.goal[locale];
  return fit(body.length >= 70 ? body : `${p.kind[locale]}. ${body}`);
}

export function pageMetadata({ locale, slug }: { locale: Locale; slug?: string }): Metadata {
  const project = slug ? projectBySlug(slug) : undefined;
  const title = project ? `${projectName(project, locale)} | ${SITE.name}` : `${SITE.name} | ${SITE.tagline[locale]}`;
  const description = project ? projectDescription(project, locale) : SITE.description[locale];
  const url = absoluteUrl(pagePath(locale, slug));
  const image = absoluteUrl(`/og/${slug ?? 'home'}-${locale}.jpg`);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl(pagePath('en', slug)),
        ms: absoluteUrl(pagePath('ms', slug)),
        'x-default': absoluteUrl(pagePath('en', slug)),
      },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE.name,
      title,
      description,
      locale: locale === 'ms' ? 'ms_MY' : 'en_MY',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image' },
    // The HH monogram: SVG for most browsers, PNGs for Safari tabs and phone home screens (scripts/icons.mjs).
    icons: {
      icon: [
        { url: siteHref('/icon.svg'), type: 'image/svg+xml' },
        { url: siteHref('/icon-32.png'), sizes: '32x32', type: 'image/png' },
      ],
      apple: siteHref('/apple-icon.png'),
    },
    robots: { index: env.indexable, follow: env.indexable },
  };
}

/** One identity for every page: search engines and assistants join the facts about him under this id. */
const PERSON_ID = () => env.siteUrl + '#person';
const person = () => ({ '@type': 'Person', '@id': PERSON_ID(), name: SITE.name, url: env.siteUrl });

export function personLd(): object {
  return {
    '@context': 'https://schema.org',
    ...person(),
    alternateName: SITE.fullName,
    jobTitle: SITE.jobTitle,
    description: SITE.description.en,
    email: `mailto:${SITE.email}`,
    telephone: `+${SITE.whatsapp}`,
    knowsLanguage: [...SITE.languages],
    areaServed: { '@type': 'Country', name: SITE.areaServed },
    address: { '@type': 'PostalAddress', addressLocality: SITE.place, addressRegion: SITE.region, addressCountry: SITE.country },
    sameAs: [SITE.github, SITE.linkedin],
    knowsAbout: [...SKILL_RIBBON.map((s) => s.en), ...TOOL_RIBBON],
  };
}

export function websiteLd(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': env.siteUrl + '#website',
    name: SITE.name,
    url: env.siteUrl,
    inLanguage: [...SITE.languages],
    publisher: { '@id': PERSON_ID() },
  };
}

/** The home page in each language is his profile page (Google's ProfilePage), about the one person. */
export function profileLd(locale: Locale): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: absoluteUrl(pagePath(locale)),
    name: `${SITE.name} | ${SITE.tagline[locale]}`,
    inLanguage: locale,
    isPartOf: { '@id': env.siteUrl + '#website' },
    mainEntity: { '@id': PERSON_ID() },
  };
}

export function projectLd(p: Project, locale: Locale): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: projectName(p, locale),
    genre: p.kind[locale],
    description: projectDescription(p, locale),
    url: absoluteUrl(pagePath(locale, p.slug)),
    inLanguage: locale,
    keywords: p.stack.join(', '),
    creator: { '@id': PERSON_ID() },
    ...(p.type === 'public' && p.link ? { sameAs: p.link } : {}),
  };
}

export function faqLd(locale: Locale): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q[locale],
      acceptedAnswer: { '@type': 'Answer', text: f.a[locale] },
    })),
  };
}
