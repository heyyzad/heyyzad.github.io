import { describe, expect, it } from 'vitest';
import { PROJECTS } from '@/content/projects';
import { LOCALES, type Locale } from '@/content/types';
import { env } from '@/lib/env';
import { faqLd, pageMetadata, personLd, profileLd, projectLd, websiteLd } from '@/lib/seo';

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

/** Reads a dotted path out of structured data. */
const get = (o: object, path: string): unknown =>
  path.split('.').reduce<unknown>((v, k) => (v as Record<string, unknown> | undefined)?.[k], o);

describe('structured data', () => {
  it('describes the person, in Subang Jaya, with GitHub and LinkedIn', () => {
    const p = personLd();
    expect(get(p, 'name')).toBe('Haizad Hamsi');
    expect(get(p, 'address.addressLocality')).toBe('Subang Jaya');
    expect(get(p, 'sameAs')).toEqual(expect.arrayContaining(['https://github.com/heyyzad', 'https://www.linkedin.com/in/haizadhamsi/']));
  });

  it('marks the home page as his profile page, and every page points at the same person', () => {
    const id = get(personLd(), '@id');
    expect(id).toBe(env.siteUrl + '#person');
    for (const locale of LOCALES) {
      expect(get(profileLd(locale), '@type')).toBe('ProfilePage');
      expect(get(profileLd(locale), 'mainEntity.@id')).toBe(id);
    }
    expect(get(websiteLd(), 'publisher.@id')).toBe(id);
    expect(get(projectLd(PROJECTS[0], 'en'), 'creator.@id')).toBe(id);
  });

  it('gives search engines and assistants the WhatsApp number, languages and area served', () => {
    expect(get(personLd(), 'telephone')).toBe('+601156431284');
    expect(get(personLd(), 'knowsLanguage')).toEqual(['en', 'ms']);
    expect(get(personLd(), 'areaServed.name')).toBe('Malaysia');
  });

  it('describes the site, every project and the questions', () => {
    expect(get(websiteLd(), 'url')).toBe(env.siteUrl);
    expect(get(projectLd(PROJECTS[0], 'ms'), 'url')).toBe(env.siteUrl + 'ms/work/tingkap-travel/');
    expect(get(faqLd('ms'), 'mainEntity')).toHaveLength(4);
  });
});
