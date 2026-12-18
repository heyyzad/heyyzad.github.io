import { describe, expect, it } from 'vitest';
import { PROJECTS } from '@/content/projects';
import { LOCALES, type Locale } from '@/content/types';
import { env } from '@/lib/env';
import { faqLd, pageMetadata, personLd, projectLd, websiteLd } from '@/lib/seo';

const pages = LOCALES.flatMap((locale) => [
  { locale, slug: undefined as string | undefined },
  ...PROJECTS.map((p) => ({ locale, slug: p.slug as string | undefined })),
]);

describe('page metadata', () => {
  it.each(LOCALES)('gives every %s page its own title', (locale: Locale) => {
    const titles = pages.filter((p) => p.locale === locale).map((p) => String(pageMetadata(p).title));
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('titles the home pages with the site name and tagline', () => {
    expect(pageMetadata({ locale: 'en' }).title).toBe('Haizad Hamsi | Freelance software and infrastructure, Subang Jaya');
    expect(pageMetadata({ locale: 'ms', slug: 'server-care' }).title).toMatch(/ \| Haizad Hamsi$/);
  });

  it.each(pages)('$locale $slug: description, twins, preview picture, robots', (page) => {
    const m = pageMetadata(page);
    const d = String(m.description);
    expect(d.length).toBeGreaterThanOrEqual(70);
    expect(d.length).toBeLessThanOrEqual(160);
    expect(Object.keys(m.alternates?.languages ?? {}).sort()).toEqual(['en', 'ms', 'x-default']);
    expect(String(m.alternates?.canonical)).toMatch(new RegExp('^' + env.siteUrl));
    const images = m.openGraph?.images as { url: string }[];
    expect(images[0].url.startsWith(env.siteUrl + 'og/')).toBe(true);
    expect((m.robots as { index: boolean }).index).toBe(env.indexable);
  });
});

describe('structured data', () => {
  it('describes the person, in Subang Jaya, with GitHub and LinkedIn', () => {
    const p = personLd() as Record<string, any>;
    expect(p.name).toBe('Haizad Hamsi');
    expect(p.address.addressLocality).toBe('Subang Jaya');
    expect(p.sameAs).toEqual(expect.arrayContaining(['https://github.com/heyyzad', 'https://www.linkedin.com/in/haizadhamsi/']));
  });

  it('describes the site, every project and the questions', () => {
    expect((websiteLd() as Record<string, any>).url).toBe(env.siteUrl);
    const ld = projectLd(PROJECTS[0], 'ms') as Record<string, any>;
    expect(ld.url).toBe(env.siteUrl + 'ms/work/tingkap-travel/');
    expect((faqLd('ms') as Record<string, any>).mainEntity).toHaveLength(4);
  });
});
