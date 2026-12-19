// Checks what will be public for things that must never be: server
// addresses, internal host names, keys and tokens, secrets and any email but
// the site's own. Prints file:line and the rule, never the match. A git work
// tree is scanned as git would publish it (tracked and new files, ignored ones
// left out); any other folder in full.
//   node scripts/scan-public.mjs . out
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/content/site.ts';

/** Framework code bundled into the export: names like "password" are part of it, so only assigned values count there. */
const isBundle = (file) => /(?:^|[\\/])_next[\\/]static[\\/].*\.js$/.test(file);

const WORDS = 'pass' + 'word|secret|api[_-]?key|bearer';
const RULES = [
  { rule: 'ip', re: /\b(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){3}\b/g },
  // Two or more labels, or a label with a digit or hyphen: db01.corp.internal, nas-2.local; not code like it.internal.
  {
    rule: 'host',
    re: /\b(?:[a-z0-9-]+\.){2,}(?:internal|local|lan|corp)\b|\b[a-z]*[0-9-][a-z0-9-]*\.(?:internal|local|lan|corp)\b|\bstg-[a-z0-9]/gi,
  },
  {
    rule: 'token',
    re: /\bAKIA[0-9A-Z]{16}\b|\bgh[pousr]_[A-Za-z0-9]{30,}|\bgithub_pat_\w{20,}|\bxox[abprs]-[\w-]{10,}|\b\d{8,10}:[\w-]{35}\b|\bsk-[A-Za-z0-9]{20,}|\beyJ[\w-]{10,}\.[\w-]{10,}\./g,
  },
  { rule: 'key', re: /-----BEGIN [A-Z ]*KEY-----|\bssh-(?:rsa|ed25519) AAAA/g },
  { rule: 'word', re: new RegExp(WORDS, 'gi'), when: (f) => !isBundle(f) },
  { rule: 'word', re: new RegExp(`(?:${WORDS})["']?\\s*[:=]\\s*["'][^"'\\s]{6,}`, 'gi'), when: isBundle },
  { rule: 'email', re: /[\w.%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}/gi },
];

/** Matches that are not leaks, with the reason. */
const ALLOWED = {
  ip: new Set(['0.0.0.0', '127.0.0.1']), // unspecified and loopback, in tooling and framework code
  email: new Set([SITE.email]),
};

const SELF = fileURLToPath(import.meta.url); // its own rules would match
const SKIP_DIRS = new Set(['node_modules', '.git']);
const TEXT = /\.(?:html?|css|m?[jt]sx?|cjs|json|md|txt|xml|ya?ml|svg|webmanifest|map)$|(?:^|[\\/])(?:LICENSE|\.gitignore|\.nojekyll)$/i;

function walk(dir, found = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name), found);
    } else found.push(path.join(dir, e.name));
  }
  return found;
}

/** The files to read: what git would publish in a work tree root, else everything. */
function textFiles(dir) {
  const git = spawnSync('git', ['-C', dir, 'ls-files', '-co', '--exclude-standard', '-z'], { encoding: 'utf8' });
  const top = spawnSync('git', ['-C', dir, 'rev-parse', '--show-toplevel'], { encoding: 'utf8' });
  const isRoot = git.status === 0 && path.resolve(top.stdout.trim()) === path.resolve(dir);
  const files = isRoot ? git.stdout.split('\0').filter(Boolean).map((f) => path.join(dir, f)) : walk(dir);
  return files.filter((f) => TEXT.test(f) && fs.existsSync(f) && path.resolve(f) !== SELF);
}

const problems = [];
for (const dir of process.argv.slice(2)) {
  for (const file of textFiles(dir)) {
    const rules = RULES.filter((r) => !r.when || r.when(file));
    fs.readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        for (const { rule, re } of rules) {
          const hits = [...line.matchAll(re)].filter((m) => !ALLOWED[rule]?.has(m[0].toLowerCase()));
          if (hits.length) problems.push(`${file}:${i + 1} ${rule}`);
        }
      });
  }
}

if (problems.length) {
  console.log([...new Set(problems)].join('\n'));
  console.log(`scan-public: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log('scan-public: clean');
