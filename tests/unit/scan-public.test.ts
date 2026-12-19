import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { SITE } from '@/content/site';

const dirs: string[] = [];
function folder(files: Record<string, string>): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'scan-'));
  dirs.push(dir);
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
  return dir;
}
const scan = (dir: string) => spawnSync(process.execPath, ['scripts/scan-public.mjs', dir], { encoding: 'utf8' });
afterEach(() => dirs.splice(0).forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

// Planted values are built from parts so this file does not trip the scan itself.
const PLANTED = {
  ip: ['10', '20', '30', '40'].join('.'),
  host: ['db01', 'corp', 'internal'].join('.'),
  stg: ['stg', 'app01'].join('-'),
  token: 'gh' + 'p_' + 'a'.repeat(36),
  key: '-----BEGIN RSA ' + 'PRIVATE KEY-----',
  word: 'the pass' + 'word is on the wiki',
  email: 'someone' + '@' + 'example.org',
};
const FRAMEWORK = 's.pass' + 'word=r.pass' + 'word;if("pass' + 'word"===a.type)x={pass' + 'word:!0}';

describe('scan-public', () => {
  it('passes a clean folder, and allows the site email, plain CSS and property names', () => {
    const r = scan(
      folder({
        'a.html': `<a href="mailto:${SITE.email}">x</a>`,
        'b.css': '.x{ cursor:pointer }',
        'c.txt': 'version 1.2.3',
        'd.tsx': '{it.internal && <span />}',
        '_next/static/chunks/e.js': FRAMEWORK,
      }),
    );
    expect(r.stdout).toContain('clean');
    expect(r.status).toBe(0);
  });

  it('fails on each planted leak, naming file, line and rule but never the match', () => {
    const files = Object.fromEntries(Object.entries(PLANTED).map(([rule, text]) => [`${rule}.txt`, `ok\n${text}\n`]));
    const r = scan(folder(files));
    expect(r.status).toBe(1);
    for (const rule of Object.keys(PLANTED)) expect(r.stdout).toMatch(new RegExp(`${rule}\\.txt:2 `));
    for (const text of Object.values(PLANTED)) expect(r.stdout + r.stderr).not.toContain(text);
  });

  it('in framework bundles, still fails on a credential with a real value', () => {
    const r = scan(folder({ '_next/static/chunks/f.js': FRAMEWORK + ';var k={api' + 'Key:"AbCdEf123456"}' }));
    expect(r.status).toBe(1);
    expect(r.stdout).toMatch(/f\.js:1 word/);
  });
});

describe('scan-public run on . (from inside the folder)', () => {
  it('still reads framework bundles as bundles, so their field names pass', () => {
    const dir = folder({ '_next/static/chunks/a.js': 's.pass' + 'word=r.pass' + 'word,{pass' + 'word:!0}' });
    const out = spawnSync(process.execPath, [path.resolve('scripts/scan-public.mjs'), '.'], { cwd: dir, encoding: 'utf8' });
    expect(out.stdout).toContain('scan-public: clean');
    expect(out.status).toBe(0);
  });
});
