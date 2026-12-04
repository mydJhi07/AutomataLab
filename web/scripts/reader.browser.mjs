import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { additional } from '../src/content/exercises.ts';
const base = process.env.AUTOMATALAB_PREVIEW || 'http://127.0.0.1:4173/AutomataLab/';
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const width of [320, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 960 });
    for (const route of [
      'learn',
      'learn/csg',
      'learn/ug',
      'learn/tm',
      'learn/cc',
      'learn/foundation',
      'map',
      'about',
      'resources',
      'videos',
      'practice',
      'practice/tm',
      'lab',
      'lab/derive',
      'lab/analyzer',
    ]) {
      await page.goto(base + '#/' + route);
      await page.locator('.pagehead h1').waitFor();
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        width + ' ' + route,
      );
    }
    console.log('PASS 15 route layouts at ' + width);
  }
  await page.goto(base + '#/learn/tm');
  await page.getByRole('button', { name: 'Tandai ringkasan sudah dibaca' }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Batalkan tanda dibaca' }).waitFor();
  await page.getByRole('link', { name: 'Bab berikutnya' }).click();
  await page.getByRole('heading', { name: 'Computational Complexity', exact: true }).waitFor();
  await page.goto(base + '#/resources');
  await page.getByLabel('Cari istilah').fill('xyzq');
  await page.getByRole('status').getByText('Tidak ada istilah yang cocok.').waitFor();
  await page.goto(base + '#/map');
  await page.getByRole('button', { name: 'NP-complete', exact: true }).click();
  await page.getByRole('heading', { name: 'NP-complete', exact: true }).waitFor();
  await page.goto(base + '#/videos');
  assert.equal(await page.locator('iframe').count(), 0);
  await page.goto(base + '#/lab/derive');
  await page.getByRole('button', { name: 'S → aSBC · posisi 1', exact: true }).click();
  await page.getByText('aSBC', { exact: true }).first().waitFor();
  await page.getByRole('button', { name: 'Undo' }).click();
  assert.ok(await page.getByRole('button', { name: 'Undo' }).isDisabled());
  await page.goto(base + '#/practice/tm');
  for (const answer of [
    'Selalu berhenti',
    'State, simbol tulis, arah gerak',
    'Tidak satu pun',
    ...additional.tm.map((q) => q.item[1][q.item[2]]),
  ]) {
    await page.getByRole('button', { name: answer, exact: true }).click();
    await page.getByRole('button', { name: 'Periksa jawaban' }).click();
    await page.getByRole('status').getByText('Benar.', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Lanjut' }).click();
  }
  await page.getByText('20 dari 20 jawaban benar.').waitFor();
  assert.deepEqual(errors, []);
  console.log(
    'PASS progress, refresh, next chapter, glossary, concept map, empty video and page errors',
  );
} finally {
  await browser.close();
}
