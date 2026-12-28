// Images are stored in git as base64 text (*.b64) so the repo can be
// uploaded through text-only tooling. Decode them back to binary
// before dev/build. Existing binary files are left untouched.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'assets-src');
const dir = join(root, 'public', 'assets');
mkdirSync(dir, { recursive: true });
for (const file of readdirSync(srcDir)) {
  if (!file.endsWith('.b64')) continue;
  const target = join(dir, file.slice(0, -4));
  if (!existsSync(target)) {
    writeFileSync(target, Buffer.from(readFileSync(join(srcDir, file), 'utf8'), 'base64'));
  }
}
