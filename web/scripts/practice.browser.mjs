// Practice: quizzes with explanations, final assessment, proofs and interactive exercises.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const origin = process.env.AUTOMATALAB_PREVIEW || 'http://127.0.0.1:4173/AutomataLab/';
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const set of ['understand', 'compare', 'derive', 'recognize']) {
    await page.goto(origin + '#/practice/' + set);
    await page.locator('.quiz-item').first().waitFor();
    assert.equal(await page.locator('.quiz-item').count(), 12, set);
    await page.locator('.proof').waitFor();
  }
  await page.goto(origin + '#/practice/final');
  await page.locator('.quiz-item').first().waitFor();
  assert.equal(await page.locator('.quiz-item').count(), 12);
  // Answer every question with its first option, then check the score matches the marks.
  const items = page.locator('.quiz-item');
  for (let i = 0; i < 12; i++) await items.nth(i).locator('input[type=radio]').first().check();
  const correct = await page.locator('.explanation.ok').count();
  assert.equal(await page.locator('.explanation').count(), 12);
  assert.match(
    await page.locator('.quiz-score strong').innerText(),
    new RegExp('^' + correct + '/12$'),
  );
  await page.getByRole('button', { name: '↺ Ulangi' }).click();
  assert.equal(await page.locator('.explanation').count(), 0);
  console.log('PASS chapter sets, final assessment scoring and retry');

  await page.goto(origin + '#/practice');
  for (const [type, machine] of [
    ['Type 3', 'FA'],
    ['Type 2', 'NPDA'],
    ['Type 1', 'NLBA'],
    ['Type 0', 'TM'],
  ])
    await page.getByLabel('Mesin untuk ' + type).selectOption(machine);
  assert.equal(await page.locator('.match-row.ok').count(), 4);
  for (const form of ['S', 'aSBC', 'aaBCBC', 'aaBBCC', 'aabBCC', 'aabbCC', 'aabbcC', 'aabbcc'])
    await page
      .locator('.order-done ~ .preset-chips')
      .getByRole('button', { name: form, exact: true })
      .click();
  await page.getByText('Lengkap: 7 langkah', { exact: false }).waitFor();
  console.log('PASS matching and derivation-order exercises');

  await page.goto(origin + '#/practice/derive');
  const proof = page.locator('.proof');
  await proof.locator('input[type=checkbox]').first().check();
  await proof.getByText('1/3 kriteria terpenuhi').waitFor();
  await proof.getByText('Solusi lengkap').click();
  await proof.locator('details p').getByText('Basis: S tidak memuat', { exact: false }).waitFor();
  console.log('PASS proof rubric and worked solution');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
