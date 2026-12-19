import { describe, expect, it } from 'vitest';
import { env } from '@/lib/env';
import { forwardScript } from '@/lib/forward-script';
import { siteHref } from '@/lib/paths';

/** Runs the head script against a pretend address; returns where it sent the visitor, if anywhere. */
function run(script: string, pathname: string, hash: string): string | null {
  let to: string | null = null;
  new Function('location', script)({ pathname, hash, replace: (u: string) => (to = u) });
  return to;
}

describe('siteHref', () => {
  it('puts the base path in front, for plain links and scripts', () => {
    expect(siteHref('/')).toBe(`${env.basePath}/`);
    expect(siteHref('/ms/work/tradax/')).toBe(`${env.basePath}/ms/work/tradax/`);
  });
});

describe('forwardScript', () => {
  const en = forwardScript('en');
  const ms = forwardScript('ms');
  const home = siteHref('/');

  it('sends an old mockup link to the project page, in the page language', () => {
    expect(run(en, home, '#care')).toBe(siteHref('/work/server-care/'));
    expect(run(ms, siteHref('/ms/'), '#wakaf')).toBe(siteHref('/ms/work/global-wakaf/'));
    expect(run(en, `${home}index.html`, '#tradax')).toBe(siteHref('/work/tradax/'));
  });

  it('leaves section links, unknown hashes and other pages alone', () => {
    for (const hash of ['', '#', '#contact', '#work', '#more-server-care', '#constructor', '#toString', '#__proto__']) {
      expect(run(en, home, hash)).toBeNull();
    }
    expect(run(en, siteHref('/work/tradax/'), '#care')).toBeNull();
    expect(run(en, siteHref('/ms/'), '#care')).toBeNull();
  });
});

describe('inlineJson', () => {
  it('cannot close the script tag it sits in', async () => {
    const { inlineJson } = await import('@/lib/inline-json');
    const out = inlineJson({ k: '</script><script>alert(1)</script>' });
    expect(out).not.toContain('<');
    expect(JSON.parse(out)).toEqual({ k: '</script><script>alert(1)</script>' });
  });
});

describe('previewForwardScript (on the not-found page)', () => {
  const go = (script: string, pathname: string, hash = '', search = '') => {
    let to: string | null = null;
    new Function('location', script)({ pathname, hash, search, replace: (u: string) => (to = u) });
    return to;
  };

  it('on the real site, sends a link to the old preview to the same page at the root', async () => {
    const { previewForwardScript } = await import('@/lib/forward-script');
    const s = previewForwardScript('');
    expect(go(s, '/portfolio/')).toBe('/');
    expect(go(s, '/portfolio')).toBe('/');
    expect(go(s, '/portfolio/ms/work/server-care/', '#x', '?a=1')).toBe('/ms/work/server-care/?a=1#x');
    expect(go(s, '/portfolio/index.html')).toBe('/index.html');
  });

  it('leaves every other missing address on the not-found page', async () => {
    const { previewForwardScript } = await import('@/lib/forward-script');
    const s = previewForwardScript('');
    expect(go(s, '/work/no-such-thing/')).toBeNull();
    expect(go(s, '/portfolios/')).toBeNull();
  });

  it('is left out of a build that itself lives under /portfolio', async () => {
    const { previewForwardScript } = await import('@/lib/forward-script');
    expect(previewForwardScript('/portfolio')).toBe('');
  });
});
