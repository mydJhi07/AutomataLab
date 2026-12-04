// Capture screenshots of routes at several widths from a temporary production preview.
// Usage: node scripts/screens.mjs <output-dir> [width,width] [route route ...]
// Run `npm run build` first. Routes are hash paths without the leading "#/".
import { chromium } from 'playwright';
import { preview } from 'vite';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const [outArg, widthArg, ...routeArgs] = process.argv.slice(2);
if (!outArg) throw Error('Output directory required');
const out = resolve(outArg);
mkdirSync(out, { recursive: true });
const widths = (widthArg || '390,1440').split(',').map(Number);
const routes = routeArgs.length ? routeArgs : [''];
const dark = process.env.SHOT_DARK === '1';
const full = process.env.SHOT_FULL !== '0';

const server = await preview({
  base: '/AutomataLab/',
  preview: { host: '127.0.0.1', port: 0, strictPort: true },
});
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const base = 'http://127.0.0.1:' + server.httpServer.address().port + '/AutomataLab/';
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  if (dark) {
    await page.goto(base);
    await page.evaluate(() => localStorage.setItem('al-dark', 'true'));
    await page.reload();
  }
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(base + '#/' + route);
      await page.waitForTimeout(350);
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      const name = (route || 'home').replace(/[/]/g, '_') + '-' + width + (dark ? '-dark' : '');
      await page.screenshot({ path: resolve(out, name + '.png'), fullPage: full });
      console.log(name, overflow > 0 ? 'OVERFLOW ' + overflow : 'ok');
    }
  }
  if (errors.length) console.log('PAGE ERRORS', errors);
} finally {
  await browser.close();
  await server.close();
}
