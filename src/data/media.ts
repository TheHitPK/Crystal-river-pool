/**
 * Resolves WordPress upload paths (e.g. "2026/03/ESTA.jpg").
 * Uses the local copy in public/wp-content/uploads when it exists
 * (run `npm run images`), otherwise the live WordPress URL.
 * Build-time only (uses node:fs) — never import from client scripts.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const REMOTE_UPLOADS = 'https://crystalriverpoolstx.com/wp-content/uploads';
const LOCAL_DIR = join(process.cwd(), 'public', 'wp-content', 'uploads');

export function up(path: string): string {
  return existsSync(join(LOCAL_DIR, path)) ? `/wp-content/uploads/${path}` : `${REMOTE_UPLOADS}/${path}`;
}
