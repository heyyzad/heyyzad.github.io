import { describe, expect, it } from 'vitest';
import { FAQ } from '@/content/faq';
import { PROJECTS } from '@/content/projects';
import { BUILDS, exists, read } from './helpers';

const ORIGIN = 'https://heyyzad.github.io';

describe.each(BUILDS)('search files in $dir', ({ dir, base }) => {
  const siteUrl = `${ORIGIN}${base}/`;

  it('lists 30 addresses in the sitemap, all under the site address', () => {
    const urls = [...read(dir, 'sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(urls).toHaveLength(30);
    expect(urls.filter((u) => !u.startsWith(siteUrl))).toEqual([]);
    expect(urls).toContain(siteUrl + 'ms/work/server-care/');
  });

  it('names every project with its address in llms.txt', () => {
    const txt = read(dir, 'llms.txt');
    for (const p of PROJECTS) expect(txt).toContain(`${siteUrl}work/${p.slug}/`);
  });

  it('reads "Haizad Hamsi" as its own words in the main heading (no "HamsiHaizad")', () => {
    for (const file of ['index.html', 'ms/index.html']) {
      const h1 = read(dir, file).match(/<h1[^>]*>([\s\S]*?)<\/h1>/)![1].replace(/<[^>]+>/g, '');
      expect(h1).toMatch(/^Haizad Hamsi\s/);
    }
  });

  it('has a tab icon and a home-screen icon on every page, under the base path', () => {
    for (const file of ['index.html', 'ms/work/server-care/index.html']) {
      const html = read(dir, file);
      const icons = [...html.matchAll(/<link rel="(icon|apple-touch-icon)"[^>]*?href="([^"]+)"/g)].map((m) => ({ rel: m[1], href: m[2] }));
      expect(icons.map((i) => i.rel).sort()).toEqual(['apple-touch-icon', 'icon', 'icon']);
      for (const i of icons) {
        expect(i.href.startsWith(base + '/')).toBe(true);
        expect(exists(dir, i.href.slice(base.length + 1))).toBe(true);
      }
    }
  });

  it('answers the common questions in llms.txt, for AI assistants', () => {
    const txt = read(dir, 'llms.txt');
    expect(txt).toContain('## Questions');
    for (const f of FAQ) expect(txt).toContain(f.a.en);
  });

  it('points robots.txt at the sitemap', () => {
    expect(read(dir, 'robots.txt')).toContain(`Sitemap: ${siteUrl}sitemap.xml`);
  });

  it('puts structured data on the pages', () => {
    expect(read(dir, 'index.html')).toMatch(/<script type="application\/ld\+json">[^<]*"@type":"Person"/);
    expect(read(dir, 'ms/work/server-care/index.html')).toMatch(/<script type="application\/ld\+json">[^<]*"@type":"CreativeWork"/);
  });
});
