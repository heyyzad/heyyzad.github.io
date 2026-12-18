// Works around a Next.js 16.5 static-export bug on Windows: the router's prefetch
// data is requested as flat names (ms/__next.!KG1zKQ.ms.__PAGE__.txt), but the
// export joins the segment path with the OS separator, so on Windows it writes
// folders (ms/__next.!KG1zKQ/ms/__PAGE__.txt) and every prefetch gets a 404.
// On Linux nothing needs fixing and this does nothing.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Turns every __next.* folder under outDir into flat, dot-joined files. Returns how many files it moved. */
export function flattenPrefetchDirs(outDir) {
  let moved = 0;
  const visit = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (!e.isDirectory()) continue;
      if (!e.name.startsWith('__next.')) {
        visit(full);
        continue;
      }
      for (const file of fs.readdirSync(full, { recursive: true, withFileTypes: true })) {
        if (!file.isFile()) continue;
        const inner = path.relative(full, path.join(file.parentPath, file.name)).split(path.sep).join('.');
        fs.renameSync(path.join(file.parentPath, file.name), path.join(dir, `${e.name}.${inner}`));
        moved++;
      }
      fs.rmSync(full, { recursive: true });
    }
  };
  visit(outDir);
  return moved;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const n = flattenPrefetchDirs(process.argv[2] ?? 'out');
  if (n) console.log(`fix-export: renamed ${n} prefetch files to flat names`);
}
