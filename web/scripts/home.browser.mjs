// Layout, navigation, legacy routes, search, theme and language on the production build.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const origin = process.env.AUTOMATALAB_PREVIEW || 'http://127.0.0.1:4173/AutomataLab/';
const routes = [
  '',
  'learn',
  'learn/understand',
  'learn/compare',
  'learn/derive',
  'learn/recognize',
  'lab',
  'lab/analyzer',
  'lab/derive',
  'lab/lba',
  'lab/membership',
  'practice',
  'practice/compare',
  'practice/final',
  'videos',
  'resources',
  'map',
  'about',
  'learn/tm',
  'nope',
];
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  for (const width of [320, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(origin + '#/' + route);
      await page.locator('main h1').first().waitFor();
      await page.waitForTimeout(120);
      const [scroll, inner] = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        innerWidth,
      ]);
      assert.ok(scroll <= inner, `overflow at ${width}px on #/${route}: ${scroll} > ${inner}`);
    }
    console.log('PASS no horizontal overflow on ' + routes.length + ' routes at ' + width + 'px');
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(origin);
  assert.ok(
    await page.locator('.hero-poster').evaluate((img) => img.complete && img.naturalWidth > 0),
  );
  assert.equal(
    await page
      .locator('.hero h1')
      .innerText()
      .then((t) => t.replace(/\s+/g, ' ')),
    'CONTEXT CHANGES EVERYTHING.',
  );
  for (const n of ['4 bab', '27 bagian materi', '4 lab interaktif', '48 soal berpembahasan'])
    await page.locator('.stripe').getByText(n, { exact: true }).waitFor();
  assert.equal(await page.locator('.module-card').count(), 4);
  // Derivation teaser runs the real engine to aabbcc in 7 steps.
  const next = page.getByRole('button', { name: 'Langkah berikutnya →' });
  for (let i = 0; i < 7; i++) await next.click();
  assert.ok(await next.isDisabled());
  await page.getByText('✓ aabbcc diturunkan').waitFor();
  console.log('PASS hero, computed stats, chapter cards, derivation teaser');
  // Navigation contains exactly the CSG structure.
  const nav = await page.locator('#navlinks a').allInnerTexts();
  assert.deepEqual(nav, ['Home', 'Learn', 'Laboratory', 'Practice', 'Video', 'Resources', 'About']);
  // Legacy URLs.
  await page.goto(origin + '#/learn/csg/6');
  await page.locator('#s-walkthrough').waitFor();
  assert.equal(new URL(page.url()).hash, '#/learn/derive/walkthrough');
  await page.goto(origin + '#/learn/ug');
  await page.getByRole('heading', { name: 'Materi ini telah dipensiunkan.' }).waitFor();
  await page.goto(origin + '#/lab/halting');
  await page.getByRole('heading', { name: 'Materi ini telah dipensiunkan.' }).waitFor();

  await page.goto(origin + '#/videos');

  const loadVideo = page.getByRole('button', { name: 'Muat video' });
  await loadVideo.waitFor();

  const watchLink = page.getByRole('link', { name: 'Tonton di YouTube' });
  assert.equal(await watchLink.getAttribute('href'), 'https://www.youtube.com/watch?v=Gafo7Bn32xQ');

  assert.equal(await page.locator('iframe').count(), 0);

  await page.route(/^https:\/\/www\.youtube-nocookie\.com\/embed\//, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: '<html><body>Video test</body></html>',
    }),
  );

  await loadVideo.click();

  const frame = page.locator('iframe.video-frame');
  await frame.waitFor();

  assert.equal(
    await frame.getAttribute('src'),
    'https://www.youtube-nocookie.com/embed/Gafo7Bn32xQ?start=0',
  );

  console.log('PASS navigation, legacy redirects, and YouTube video integration');

  // Search (keyboard) finds CSG content and nothing from removed modules.
  await page.goto(origin);
  await page.getByRole('button', { name: 'Cari materi' }).click();
  await page.getByRole('textbox', { name: 'Kata pencarian' }).fill('linear bounded');
  await page.getByRole('dialog').locator('.search-list a').first().waitFor();
  await page.keyboard.press('ArrowDown');
  const focused = await page.evaluate(() => document.activeElement?.getAttribute('href'));
  assert.match(focused ?? '', /#\/(learn\/recognize|lab\/lba)/);
  await page.getByRole('textbox', { name: 'Kata pencarian' }).fill('salesman');
  await page.getByRole('dialog').getByText('Tidak ditemukan.').waitFor();
  await page.keyboard.press('Escape');
  // Theme and language persist; unrelated storage keys survive.
  await page.evaluate(() => localStorage.setItem('unrelated.key', 'keep'));
  await page.getByRole('button', { name: 'Tema gelap' }).click();
  await page.getByRole('combobox', { name: 'Bahasa / Language' }).selectOption('en');
  await page.reload();
  assert.equal(
    await page.getByRole('button', { name: 'Dark theme' }).getAttribute('aria-pressed'),
    'true',
  );
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');
  await page.getByRole('link', { name: 'Start learning ↗' }).waitFor();
  assert.equal(await page.evaluate(() => localStorage.getItem('unrelated.key')), 'keep');
  console.log('PASS search keyboard, theme + language persistence, unrelated storage kept');
  assert.deepEqual(errors, []);
  console.log('PASS no page or console errors');
} finally {
  await browser.close();
}
