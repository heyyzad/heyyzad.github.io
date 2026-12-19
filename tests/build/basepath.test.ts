import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { BUILDS, filesIn } from './helpers';

/**
 * A root-relative reference to a site file (the framework's, pictures, preview
 * pictures), with whatever path sits in front of it: "/portfolio/_next/..." gives
 * prefix "/portfolio", "/_next/..." gives "".
 */
const SITE_FILE = /(?<=["'(=\s,])((?:\/[\w-]+)*?)\/(?:_next|img|og)\/[^"')\s,]*/g;

describe.each(BUILDS)('base path in $dir', ({ dir, base }) => {
  it('every HTML, CSS, JS and route-data (.txt) reference to a site file sits under this build base path, and no other', () => {
    let seen = 0;
    const bad = filesIn(dir, ['.html', '.css', '.js', '.txt']).flatMap((file) => {
      const refs = [...fs.readFileSync(file, 'utf8').matchAll(SITE_FILE)];
      seen += refs.length;
      const wrong = refs.filter((m) => m[1] !== base);
      return wrong.length ? [`${path.relative(dir, file)}: ${wrong[0][0].slice(0, 60)} (${wrong.length})`] : [];
    });
    expect(seen).toBeGreaterThan(100);
    expect(bad).toEqual([]);
  });
});
