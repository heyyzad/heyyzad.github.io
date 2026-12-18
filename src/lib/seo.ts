import type { Metadata } from 'next';
import { FAQ } from '@/content/faq';
import { projectBySlug, projectName } from '@/content/projects';
import { SITE } from '@/content/site';
import type { Locale, Project } from '@/content/types';
import { SKILL_RIBBON, TOOL_RIBBON } from '@/content/ui';
import { env } from './env';
import { absoluteUrl, pagePath } from './paths';

const HOME_DESCRIPTION = {
  en: 'Haizad Hamsi, freelance software developer in Subang Jaya: websites, business systems, integration, and server setup and monitoring across Malaysia.',
  ms: 'Haizad Hamsi, pembangun perisian freelance di Subang Jaya: laman web, sistem perniagaan, integrasi, serta penyediaan dan pemantauan server di seluruh Malaysia.',
};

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
  const description = project ? projectDescription(project, locale) : HOME_DESCRIPTION[locale];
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
    robots: { index: env.indexable, follow: env.indexable },
  };
}

const person = () => ({ '@type': 'Person', name: SITE.name, url: env.siteUrl });

export function personLd(): object {
  return {
    '@context': 'https://schema.org',
    ...person(),
    alternateName: SITE.fullName,
    jobTitle: 'Freelance software and infrastructure developer',
    description: HOME_DESCRIPTION.en,
    email: `mailto:${SITE.email}`,
    address: { '@type': 'PostalAddress', addressLocality: SITE.place, addressRegion: SITE.region, addressCountry: SITE.country },
    sameAs: [SITE.github, SITE.linkedin],
    knowsAbout: [...SKILL_RIBBON.map((s) => s.en), ...TOOL_RIBBON],
  };
}

export function websiteLd(): object {
  return { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: env.siteUrl, inLanguage: ['en', 'ms'] };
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
    creator: person(),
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
