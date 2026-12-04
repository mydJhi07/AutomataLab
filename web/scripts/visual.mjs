import { chromium } from 'playwright';
import { preview } from 'vite';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const reference = new URL('../../references/AutomataLab_Concept01_Refined.html', import.meta.url)
  .href;
const output = new URL('../../docs/visual-comparison/', import.meta.url);
mkdirSync(output, { recursive: true });
const server = await preview({ base: '/AutomataLab/', preview: { port: 0, host: '127.0.0.1' } });
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/AutomataLab/';
  const table = [
    '# Perbandingan geometri beranda',
    '',
    'Referensi dan build React dirender pada Edge yang sama. Koordinat di bawah dalam CSS pixel. Font eksternal prototipe bergantung pada ketersediaan jaringan. Bukti ini membandingkan komposisi beranda; penilaian visual seluruh halaman tetap terbuka.',
    '',
    '| Lebar | Hero acuan (x,y,w,h) | Hero React | Ilustrasi acuan | Ilustrasi React |',
    '|---|---|---|---|---|',
  ];
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  for (const width of [320, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 960 });
    const records = [];
    for (const [name, href] of [
      ['reference', reference],
      ['react', url],
    ]) {
      await page.goto(href, { waitUntil: 'domcontentloaded' });
      await page.locator('.hero-poster').waitFor();
      await page.evaluate(async () => {
        await document.fonts.ready;
        await document.querySelector('.hero-poster').decode();
      });
      const geometry = await page.evaluate(() =>
        ['.hero', '.hero-poster'].map((sel) => {
          const r = document.querySelector(sel).getBoundingClientRect();
          return [r.x, r.y, r.width, r.height].map(Math.round).join(', ');
        }),
      );
      records.push(geometry);
      await page.screenshot({ path: fileURLToPath(new URL(name + '-' + width + '.png', output)) });
    }
    table.push(
      '| ' + [width, records[0][0], records[1][0], records[0][1], records[1][1]].join(' | ') + ' |',
    );
  }
  writeFileSync(new URL('../VISUAL_VALIDATION.md', output), table.join('\n') + '\n');
  console.log(table.join('\n'));
} finally {
  await browser.close();
  await server.close();
}
