import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const origin = process.env.AUTOMATALAB_PREVIEW || 'http://127.0.0.1:5173/';
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const width of [320, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 960 });
    await page.goto(origin);
    await page.locator('.hero-poster').waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.ok(
      await page.locator('.hero-poster').evaluate((img) => img.complete && img.naturalWidth > 0),
    );
    const layout = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      window.innerWidth,
    ]);
    assert.ok(layout[0] <= layout[1], 'Overflow ' + width + ' ' + layout);
    console.log('PASS layout ' + width);
  }
  const next = page.getByRole('button', { name: 'Next step' });
  for (let i = 0; i < 5; i++) await next.click();
  assert.ok(await next.isDisabled());
  await page.getByText('Step 5 / 5 · Accepted').waitFor();
  await page.getByRole('button', { name: 'Reset mesin' }).click();
  assert.ok(await next.isEnabled());
  await page.getByRole('button', { name: 'Cari materi' }).click();
  await page.getByRole('textbox', { name: 'Kata pencarian' }).fill('Turing');
  await page.getByRole('dialog').locator('a[href="#/learn/tm"]').waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Tema gelap' }).click();
  await page.reload();
  assert.equal(
    await page.getByRole('button', { name: 'Tema gelap' }).getAttribute('aria-pressed'),
    'true',
  );
  assert.deepEqual(errors, []);
  console.log('PASS demo, reset, search, theme persistence, page errors');
} finally {
  await browser.close();
}
