import fs from 'node:fs';
import path from 'node:path';

/** The two exports made by scripts/build-both.mjs: preview address and site root. */
export const BUILDS = [
  { dir: 'out-base', base: '/portfolio' },
  { dir: 'out-root', base: '' },
] as const;

export function read(dir: string, file: string): string {
  return fs.readFileSync(path.join(dir, file), 'utf8');
}

export function exists(dir: string, file: string): boolean {
  return fs.existsSync(path.join(dir, file));
}

/** Every file under dir whose name ends with one of the given extensions. */
export function filesIn(dir: string, exts: string[]): string[] {
  const found: string[] = [];
  const walk = (d: string) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (exts.some((x) => e.name.endsWith(x))) found.push(p);
    }
  };
  walk(dir);
  return found;
}

export function allHtml(dir: string): string[] {
  return filesIn(dir, ['.html']).map((f) => fs.readFileSync(f, 'utf8'));
}

/** src, href and srcset values that start with a single slash. */
export function rootRelativeRefs(pages: string[]): string[] {
  const refs: string[] = [];
  for (const html of pages) {
    for (const m of html.matchAll(/\s(?:src|href)="([^"]*)"/g)) refs.push(m[1]);
    for (const m of html.matchAll(/\ssrcset="([^"]*)"/g)) {
      for (const part of m[1].split(',')) refs.push(part.trim().split(/\s+/)[0]);
    }
  }
  return refs.filter((u) => u.startsWith('/') && !u.startsWith('//'));
}
