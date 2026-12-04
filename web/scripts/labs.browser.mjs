// The four labs run their real engines in the browser.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const origin = process.env.AUTOMATALAB_PREVIEW || 'http://127.0.0.1:4173/AutomataLab/';
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const page = await browser.newPage({
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 900 },
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  // 01 Analyzer.
  await page.goto(origin + '#/lab/analyzer');
  const table = page.locator('.rule-table');
  await table.locator('tbody tr').first().waitFor();
  assert.equal(await table.locator('tbody tr').count(), 7);
  await table.locator('tr.warn').getByText('CB → BC').waitFor();
  await page.getByText('Type 1 · context-sensitive / non-contracting').waitFor();
  await page.getByLabel('Contoh grammar').selectOption('type0');
  await table.locator('tr.bad').first().waitFor();
  await page.getByText('Type 0 · unrestricted', { exact: false }).waitFor();
  await page.getByLabel('Produksi', { exact: false }).fill('S → aS\nS → ε');
  await page.getByText('S → ε tidak diizinkan karena S muncul di sisi kanan.').waitFor();
  await page.getByLabel('Produksi', { exact: false }).fill('S → → a');
  await page.getByRole('alert').getByText('Baris 1: Gunakan satu panah per baris.').waitFor();
  console.log('PASS analyzer: contextual/noncontracting/ε exception/errors');

  // 02 Derivation studio: derive aabbcc by clicking real moves.
  await page.goto(origin + '#/lab/derive');
  const apply = (rule, pos) =>
    page.getByRole('button', { name: `Terapkan ${rule} di posisi ${pos}` }).click();
  await apply('S → aSBC', 1);
  await apply('S → aBC', 2);
  await page.getByRole('button', { name: 'Terapkan CB → BC di posisi 4' }).hover();
  assert.equal(await page.locator('.form-stage .tile.role-whole').count(), 2);
  await apply('CB → BC', 4);
  await apply('aB → ab', 2);
  await page.getByRole('button', { name: '↶ Undo' }).click();
  await apply('aB → ab', 2);
  await apply('bB → bb', 3);
  await apply('bC → bc', 4);
  await apply('cC → cc', 5);
  await page.getByText('Target tercapai', { exact: false }).waitFor();
  assert.equal(await page.locator('.derivation-history li').count(), 8);
  await page.getByRole('button', { name: '↺ Reset' }).click();
  await apply('S → aSBC', 1);
  await apply('S → aBC', 2);
  await apply('aB → ab', 2);
  await apply('bC → bc', 3);
  await page.getByText('Jalan buntu', { exact: false }).waitFor();
  console.log('PASS derivation studio: highlight, undo, target, dead end');

  // 03 LBA simulator.
  await page.goto(origin + '#/lab/lba');
  const status = page.locator('.stat').filter({ hasText: 'Status' });
  await page.getByRole('button', { name: 'Langkah →' }).click();
  await page
    .locator('.stat')
    .filter({ hasText: 'Langkah' })
    .getByText('1', { exact: true })
    .waitFor();
  await page.getByRole('button', { name: '↶ Undo' }).click();
  await page.getByRole('button', { name: 'Sampai selesai ⇥' }).click();
  await status.getByText('ACCEPT').waitFor();
  assert.equal(
    await page
      .locator('.tcell')
      .allInnerTexts()
      .then((c) => c.map((x) => x.split('\n').at(-1)).join('')),
    '⊢XXYYZZ⊣',
  );
  await page.getByRole('button', { name: 'aabcc' }).click();
  await page.getByRole('button', { name: 'Sampai selesai ⇥' }).click();
  await status.getByText('REJECT').waitFor();
  await page.getByText('Tidak ada b tersisa', { exact: false }).waitFor();
  await page.getByRole('button', { name: 'ε' }).click();
  await page.getByRole('button', { name: 'Sampai selesai ⇥' }).click();
  await status.getByText('REJECT').waitFor();
  await page.getByLabel('Input atas {a, b, c}').fill('abd');
  await page.getByRole('alert').getByText('Input memuat simbol di luar alfabet.').waitFor();
  await page.getByLabel('Input atas {a, b, c}').fill('aaaaaaaabbbbbbbbcccccccc');
  await page.getByLabel('Batas langkah').selectOption('100');
  await page.getByRole('button', { name: 'Sampai selesai ⇥' }).click();
  await status.getByText('Batas langkah tercapai (bukan penolakan)').waitFor();
  await page.getByLabel('Input atas {a, b, c}').fill('abc');
  await page.getByLabel('Kecepatan').selectOption('90');
  await page.getByRole('button', { name: 'Jalankan' }).click();
  await status.getByText('ACCEPT').waitFor({ timeout: 15000 });
  console.log('PASS LBA: step, undo, accept, reject reason, ε, invalid input, limit, run');

  // 04 Membership explorer (Web Worker).
  await page.goto(origin + '#/lab/membership');
  await page.getByRole('button', { name: 'Cari derivasi' }).click();
  await page.locator('.verdict-card.v-accept').waitFor({ timeout: 30000 });
  assert.equal(await page.locator('.verdict-card .derivation-history li').count(), 8);
  await page.getByLabel('String w', { exact: false }).fill('aabbc');
  await page.getByRole('button', { name: 'Cari derivasi' }).click();
  await page.locator('.verdict-card.v-reject').waitFor({ timeout: 30000 });
  await page.getByLabel('Contoh grammar').selectOption('type0');
  await page.getByLabel('String w', { exact: false }).fill('aa');
  await page.getByRole('button', { name: 'Cari derivasi' }).click();
  await page.locator('.verdict-card.v-unknown').waitFor({ timeout: 30000 });
  await page.getByLabel('Contoh grammar').selectOption('abc');
  await page.getByLabel('String w', { exact: false }).fill('abx');
  await page.getByRole('button', { name: 'Cari derivasi' }).click();
  await page.getByRole('alert').getByText('Target hanya boleh memuat simbol terminal.').waitFor();
  console.log('PASS membership: ACCEPT, REJECT (noncontracting), UNKNOWN (Type 0), input error');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
