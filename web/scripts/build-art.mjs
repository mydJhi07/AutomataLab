import { cpSync } from 'node:fs';
cpSync(new URL('../public/art/', import.meta.url), new URL('../dist/art/', import.meta.url), {
  recursive: true,
});
