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

  it('is not indexable unless SITE_INDEX=1', () => {
    expect(read(dir, 'index.html')).toMatch(/<meta name="robots" content="[^"]*noindex/);
  });
});
