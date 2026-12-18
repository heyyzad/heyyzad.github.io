import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECTS } from '@/content/projects';
import { allPages } from '@/lib/pages';
import { pagePath } from '@/lib/paths';
import { BUILDS, read } from './helpers';

const OG = 'public/og';
const ORIGIN = 'https://heyyzad.github.io';

/** Width and height from a JPEG's frame header. */
function jpegSize(file: string): { width: number; height: number } {
  const b = fs.readFileSync(file);
  if (b[0] !== 0xff || b[1] !== 0xd8) throw new Error(`${file} is not a JPEG`);
  let i = 2;
  while (i < b.length) {
    const marker = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xc3) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  throw new Error(`${file} has no frame header`);
}

describe('preview pictures', () => {
  const wanted = ['home', ...PROJECTS.map((p) => p.slug)].flatMap((n) => [`${n}-en.jpg`, `${n}-ms.jpg`]);

  it('has one for the home page and each project, in both languages, and nothing else', () => {
    expect(fs.existsSync(OG) ? fs.readdirSync(OG).sort() : []).toEqual([...wanted].sort());
    expect(wanted).toHaveLength(30);
  });

  it('are 1200 by 630 and under 200 KB each', () => {
    const bad = wanted.filter((f) => fs.existsSync(path.join(OG, f))).flatMap((f) => {
      const file = path.join(OG, f);
      const { width, height } = jpegSize(file);
      const kb = fs.statSync(file).size / 1024;
      return width === 1200 && height === 630 && kb < 200 ? [] : [`${f} ${width}x${height} ${kb.toFixed(0)} KB`];
    });
    expect(bad).toEqual([]);
  });
});

describe.each(BUILDS)('og:image in $dir', ({ dir, base }) => {
  it('every page names a preview picture that exists in the build', () => {
    const pages = allPages().map(({ locale, slug }) => `${pagePath(locale, slug).slice(1)}index.html`);
    expect(pages).toHaveLength(30);
    const bad = pages.flatMap((page) => {
      const m = /<meta property="og:image" content="([^"]+)"/.exec(read(dir, page));
      if (!m) return [`${page}: no og:image`];
      const prefix = `${ORIGIN}${base}/`;
      if (!m[1].startsWith(prefix)) return [`${page}: ${m[1]}`];
      return fs.existsSync(path.join(dir, m[1].slice(prefix.length))) ? [] : [`${page}: ${m[1]} missing`];
    });
    expect(bad).toEqual([]);
  });
});
