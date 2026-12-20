#!/usr/bin/env node
/**
 * Copies every WordPress image the site uses into public/wp-content/uploads,
 * so the site no longer depends on the old WordPress server.
 *
 *   npm run images                          # download from crystalriverpoolstx.com
 *   npm run images -- --from <uploads-dir>  # copy from a WordPress backup folder
 *                                           # (the folder that contains 2026/03/...)
 *
 * Image paths are read from src/data/*.ts (every up('YYYY/MM/file') call).
 */
import { readFileSync, readdirSync, existsSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'src', 'data');
const OUT = join(ROOT, 'public', 'wp-content', 'uploads');
const REMOTE = 'https://crystalriverpoolstx.com/wp-content/uploads';

const fromIdx = process.argv.indexOf('--from');
const fromDir = fromIdx > -1 ? resolve(process.argv[fromIdx + 1] ?? '') : null;

const paths = new Set();
for (const f of readdirSync(DATA).filter((f) => f.endsWith('.ts'))) {
  const src = readFileSync(join(DATA, f), 'utf8');
  for (const m of src.matchAll(/up\(\s*['`]([^'`$]+)['`]\s*\)/g)) paths.add(m[1]);
  // Template paths like up(`2026/03/${path}`) used with p('file.jpg', ...)
  for (const m of src.matchAll(/up\(`([^`$]+)\$\{path\}`\)/g)) {
    const prefix = m[1];
    for (const c of src.matchAll(/\bp\(\s*'([^']+)'/g)) paths.add(prefix + c[1]);
  }
  for (const c of src.matchAll(/\bg\(\s*'([^']+)'/g)) paths.add(c[1]);
}

let ok = 0;
let fail = 0;
for (const p of [...paths].sort()) {
  const dest = join(OUT, p);
  if (existsSync(dest)) { ok++; continue; }
  try {
    if (fromDir) {
      const src = join(fromDir, p);
      if (!existsSync(src)) throw new Error('not found in backup');
      mkdirSync(dirname(dest), { recursive: true });
      copyFileSync(src, dest);
    } else {
      const res = await fetch(`${REMOTE}/${p}`, { headers: { 'User-Agent': 'Mozilla/5.0 (site migration)' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const bytes = Buffer.from(await res.arrayBuffer());
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, bytes);
    }
    ok++;
    console.log(`  ✓ ${p}`);
  } catch (e) {
    fail++;
    console.warn(`  ✗ ${p} — ${e instanceof Error ? e.message : e}`);
  }
}
console.log(`\n${ok}/${paths.size} images available locally${fail ? `, ${fail} failed (they keep loading from WordPress)` : ''}.`);
console.log('Rebuild (npm run build) so pages use the local copies.');
process.exitCode = fail ? 1 : 0;
