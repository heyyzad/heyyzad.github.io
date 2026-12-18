// Builds the site twice: once for the preview address (/portfolio) and once
// for the site root, so tests can prove neither build assumes the other.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { flattenPrefetchDirs } from './fix-export.mjs';

const nextBin = 'node_modules/next/dist/bin/next';
const builds = [
  { dir: 'out-base', basePath: '/portfolio' },
  { dir: 'out-root', basePath: '' },
];

for (const { dir, basePath } of builds) {
  const run = spawnSync(process.execPath, [nextBin, 'build'], {
    stdio: 'inherit',
    env: { ...process.env, BASE_PATH: basePath },
  });
  if (run.status !== 0) process.exit(run.status ?? 1);
  flattenPrefetchDirs('out');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.cpSync('out', dir, { recursive: true });
  console.log(`copied out/ to ${dir}/ (base path "${basePath}")`);
}
