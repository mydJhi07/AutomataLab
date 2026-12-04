import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const source = new URL('../../references/AutomataLab_Concept01_Refined.html', import.meta.url);
const manifest = new URL('../../references/SHA256.txt', import.meta.url);
const bytes = readFileSync(source);
const actual = createHash('sha256').update(bytes).digest('hex');
const expected = readFileSync(manifest, 'utf8').trim().split(/\s+/)[0];
if (actual !== expected)
  throw new Error('Approved HTML hash changed. Restore the reference or obtain owner approval.');
const publicDir = new URL('../public/', import.meta.url);
mkdirSync(publicDir, { recursive: true });
writeFileSync(new URL('prototype.html', publicDir), bytes);
writeFileSync(new URL('prototype.sha256', publicDir), actual + '\n');
console.log('Approved prototype copied byte-for-byte.');
