import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { BUILDS, allHtml, exists, read, rootRelativeRefs } from './helpers';

/** Every entry under dir whose name starts with __next. (the router's prefetch data). */
function prefetchEntries(dir: string): { file: string; isDir: boolean }[] {
  const found: { file: string; isDir: boolean }[] = [];
  const walk = (d: string) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.name.startsWith('__next.')) found.push({ file: path.relative(dir, p), isDir: e.isDirectory() });
      if (e.isDirectory()) walk(p);
    }
  };
  walk(dir);
  return found;
}

describe.each(BUILDS)('static export in $dir', ({ dir, base }) => {
  it('has both languages, with the language set by the address', () => {
    expect(read(dir, 'index.html')).toMatch(/<html[^>]*lang="en"/);
    expect(read(dir, 'ms/index.html')).toMatch(/<html[^>]*lang="ms"/);
    expect(read(dir, 'work/server-care/index.html')).toMatch(/<html[^>]*lang="en"/);
    expect(read(dir, 'ms/work/server-care/index.html')).toMatch(/<html[^>]*lang="ms"/);
  });

  it('has a not-found page', () => {
    expect(exists(dir, '404.html')).toBe(true);
  });

  it('puts the base path on every root-relative link and asset', () => {
    const wrong = rootRelativeRefs(allHtml(dir)).filter((u) => !u.startsWith(base + '/'));
    expect(wrong).toEqual([]);
  });

  it('names prefetch data files the way the client router asks for them (flat, dot-joined)', () => {
    const entries = prefetchEntries(dir);
    expect(entries.length).toBeGreaterThan(0);
    expect(entries.filter((e) => e.isDir).map((e) => e.file)).toEqual([]);
    expect(exists(dir, 'ms/__next.!KG1zKQ.ms.__PAGE__.txt')).toBe(true);
  });

  it('forwards old mockup links (/#tingkap) to the project pages at this base path', () => {
    // Runs the built page's own head script (not the copy inside Next's page data) against a pretend address.
    const go = (file: string, pathname: string, hash: string) => {
      const scripts = [...read(dir, file).matchAll(/<script>([^<]*)<\/script>/g)].map((m) => m[1]).filter((js) => js.includes('location.replace') && !js.includes('self.__next_f'));
      expect(scripts).toHaveLength(1);
      let to: string | null = null;
      new Function('location', scripts[0])({ pathname, hash, replace: (u: string) => (to = u) });
      return to;
    };
    expect(go('index.html', `${base}/`, '#tingkap')).toBe(`${base}/work/tingkap-travel/`);
    expect(go('index.html', `${base}/`, '#care')).toBe(`${base}/work/server-care/`);
    expect(go('ms/index.html', `${base}/ms/`, '#wakaf')).toBe(`${base}/ms/work/global-wakaf/`);
    expect(go('index.html', `${base}/`, '#work')).toBe(null);
  });

  it('is not indexable unless SITE_INDEX=1', () => {
    expect(read(dir, 'index.html')).toMatch(/<meta name="robots" content="[^"]*noindex/);
  });
});

describe('links to the old preview address', () => {
  it('the root build sends /portfolio/... from its not-found page to the same page at the root', () => {
    expect(read('out-root', '404.html')).toContain("o=\"/portfolio\"");
  });

  it('the /portfolio build has no such forward (it lives there itself)', () => {
    expect(read('out-base', '404.html')).not.toContain("o=\"/portfolio\"");
  });

  it('only the not-found page carries it', () => {
    expect(read('out-root', 'index.html')).not.toContain("o=\"/portfolio\"");
  });
});
