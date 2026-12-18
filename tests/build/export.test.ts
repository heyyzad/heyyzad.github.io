import { describe, expect, it } from 'vitest';
import { BUILDS, allHtml, exists, read, rootRelativeRefs } from './helpers';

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

  it('is not indexable unless SITE_INDEX=1', () => {
    expect(read(dir, 'index.html')).toMatch(/<meta name="robots" content="[^"]*noindex/);
  });
});
