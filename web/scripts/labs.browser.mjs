import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base = process.env.AUTOMATALAB_PREVIEW || 'http://127.0.0.1:4173/AutomataLab/';
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const page = await browser.newPage(),
    errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const visit = (id) => page.goto(base + '#/lab/' + id);
  const button = (name) => page.getByRole('button', { name, exact: true });
  for (const width of [320, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 960 });
    for (const id of [
      'analyzer',
      'derive',
      'tm',
      'lba',
      'halting',
      'turingtest',
      'complexity',
      'tsp',
      'subset',
      'color',
    ]) {
      await visit(id);
      await page.locator('.lab-panel').waitFor();
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'Overflow ' + width + ' ' + id,
      );
    }
  }
  await visit('tm');
  await button('Step').click();
  await page.getByRole('status').filter({ hasText: 'Langkah 1' }).waitFor();
  await button('Undo').click();
  await page.getByRole('status').filter({ hasText: 'Langkah 0' }).waitFor();
  await button('Run').click();
  await page.getByRole('status').filter({ hasText: 'Accepted' }).waitFor();
  await visit('lba');
  await page.getByLabel('Input pita').fill('abc');
  await page.getByLabel('Jeda per langkah').selectOption('20');
  await button('Run').click();
  await page.getByRole('status').filter({ hasText: 'Accepted' }).waitFor();
  await visit('halting');
  await page.getByLabel('Preset mesin').selectOption('Repeated configuration');
  await button('Step').click();
  await page.getByRole('status').filter({ hasText: 'Proven loop' }).waitFor();
  await visit('subset');
  await button('Cari subset').click();
  await page.getByRole('status').filter({ hasText: 'Ditemukan' }).waitFor();
  await visit('color');
  for (let i = 1; i <= 3; i++) await page.getByLabel('Simpul ' + i).selectOption(String(i));
  await page.getByRole('status').filter({ hasText: 'Pewarnaan sah' }).waitFor();
  await visit('complexity');
  await page.getByRole('slider').fill('10');
  await page.getByRole('cell', { name: '3.628.800', exact: true }).waitFor();
  await visit('tsp');
  await button('Tambah kota').click();
  await button('Hapus kota terakhir').click();
  await button('Tampilkan nearest-neighbor').click();
  await page.getByText(/^Tur greedy:/).waitFor();
  await visit('turingtest');
  await button('Peserta A').click();
  await page.getByRole('status').filter({ hasText: 'Anda memilih A' }).waitFor();
  await visit('tm');
  await page.getByText('Diagram state dan tabel transisi', { exact: true }).click();
  await page.getByRole('button', { name: 'Jelajahi state accept' }).click();
  await page.getByText('Transisi dari accept', { exact: true }).waitFor();
  await button('Mode presentasi').click();
  await button('Bagian berikutnya').click();
  await button('Step').click();
  await page.getByRole('status').filter({ hasText: 'Langkah 1' }).waitFor();
  await page.keyboard.press('Escape');
  await button('Mode presentasi').waitFor();
  await page.goto(base + '#/practice');
  for (const i of [0, 1, 2, 3]) {
    await page.getByLabel('Pilih pembuktian').selectOption(String(i));
    await page.getByLabel('Argumen Anda').fill('Hipotesis dan langkah pembuktian');
    await button('Tinjau rubrik dan solusi').click();
    await page.getByRole('heading', { name: 'Contoh penyelesaian' }).waitFor();
    assert.equal(await page.locator('.note input[type=checkbox]').count(), 3);
  }
  assert.deepEqual(errors, []);
  console.log('PASS 70 viewport/route checks and eight interactive lab flows.');
} finally {
  await browser.close();
}
