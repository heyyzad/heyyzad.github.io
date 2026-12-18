import { describe, expect, it } from 'vitest';
import { PROJECTS } from '@/content/projects';
import { env } from '@/lib/env';
import { OLD_KEYS } from '@/lib/pages';
import { absoluteUrl, homeHref, projectHref, twinHref } from '@/lib/paths';
import { waHref } from '@/lib/wa';

describe('paths', () => {
  it('builds home and project addresses ending with a slash', () => {
    expect(homeHref('en')).toBe('/');
    expect(homeHref('ms')).toBe('/ms/');
    expect(projectHref('tradax', 'en')).toBe('/work/tradax/');
    expect(projectHref('tradax', 'ms')).toBe('/ms/work/tradax/');
  });

  it('finds the same page in the other language', () => {
    expect(twinHref('/work/tradax/')).toBe('/ms/work/tradax/');
    expect(twinHref('/ms/work/tradax/')).toBe('/work/tradax/');
    expect(twinHref('/')).toBe('/ms/');
    expect(twinHref('/ms/')).toBe('/');
    expect(twinHref('/ms')).toBe('/');
  });

  it('makes absolute addresses under the site address', () => {
    expect(absoluteUrl('/work/tradax/')).toBe(env.siteUrl + 'work/tradax/');
    expect(absoluteUrl('/')).toBe(env.siteUrl);
  });

  it('forwards every old mockup key to a real project, and nothing else', () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(Object.keys(OLD_KEYS)).toHaveLength(14);
    expect(Object.values(OLD_KEYS).filter((s) => !slugs.includes(s))).toEqual([]);
    expect(OLD_KEYS.care).toBe('server-care');
  });
});

describe('WhatsApp links', () => {
  it('greets in the page language and adds the chosen topic', () => {
    expect(waHref('en')).toBe('https://wa.me/601156431284?text=' + encodeURIComponent('Hi Haizad, I came across your portfolio.'));
    const ms = decodeURIComponent(waHref('ms', 'care').split('?text=')[1]);
    expect(ms).toBe('Salam Haizad, saya telah melihat portfolio anda. Saya ingin berbincang tentang server, VM atau pemantauan.');
  });
});
