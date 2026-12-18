import { describe, expect, it } from 'vitest';
import { PROJECTS } from '@/content/projects';
import { BUILDS, read } from './helpers';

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

  it('points robots.txt at the sitemap', () => {
    expect(read(dir, 'robots.txt')).toContain(`Sitemap: ${siteUrl}sitemap.xml`);
  });

  it('puts structured data on the pages', () => {
    expect(read(dir, 'index.html')).toMatch(/<script type="application\/ld\+json">[^<]*"@type":"Person"/);
    expect(read(dir, 'ms/work/server-care/index.html')).toMatch(/<script type="application\/ld\+json">[^<]*"@type":"CreativeWork"/);
  });
});
