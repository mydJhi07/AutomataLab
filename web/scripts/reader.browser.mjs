// Chapter reader: sections, TOC, progress, bookmarks, migration, math, bilingual parity, keyboard.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const origin = process.env.AUTOMATALAB_PREVIEW || 'http://127.0.0.1:4173/AutomataLab/';
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  // Legacy v1 progress is migrated once and the old keys are kept.
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 900 },
  });
  await context.addInitScript(() => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    localStorage.setItem('automatalab.read.csg-6', '1');
    localStorage.setItem('automatalab.saved.csg-10', '1');
    localStorage.setItem('automatalab.read.tm-3', '1');
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(origin + '#/learn');
  await page.getByText('1/27 bagian dipahami').waitFor();
  await page.locator('.bookmark-list').getByText('Mengenali', { exact: false }).waitFor();
  const stored = await page.evaluate(() => [
    JSON.parse(localStorage.getItem('automatalab.progress.v2')),
    localStorage.getItem('automatalab.read.csg-6'),
    localStorage.getItem('automatalab.read.tm-3'),
  ]);
  assert.deepEqual(stored, [
    { read: ['derive/walkthrough'], saved: ['recognize/algorithm'] },
    '1',
    '1',
  ]);
  console.log('PASS legacy progress migrated, old keys untouched');

  for (const [chapter, sections] of [
    ['understand', 7],
    ['compare', 6],
    ['derive', 7],
    ['recognize', 7],
  ]) {
    await page.goto(origin + '#/learn/' + chapter);
    await page.locator('.lesson-section').first().waitFor();
    assert.equal(await page.locator('.lesson-section').count(), sections, chapter);
    assert.equal(await page.locator('.toc a').count(), sections, chapter);
    await page.locator('.lesson-figure').last().scrollIntoViewIfNeeded();
    await page.locator('.katex').first().waitFor();
    const raw = await page.locator('.article').innerText();
    assert.ok(!/\*\*|`|\$[^ ]/.test(raw), chapter + ' leaks raw inline markup');
  }
  console.log('PASS 27 sections rendered with TOC, figures and KaTeX; no raw markup');

  // Section links scroll, marking and bookmarking persist.
  await page.goto(origin + '#/learn/understand/noncontracting');
  await page.locator('#s-noncontracting').waitFor();
  await page.waitForTimeout(500);
  const top = await page
    .locator('#s-noncontracting')
    .evaluate((el) => el.getBoundingClientRect().top);
  assert.ok(top >= 0 && top < 200, 'section scrolled into view, top=' + top);
  const section = page.locator('#s-noncontracting');
  await section.getByRole('button', { name: 'Tandai dipahami' }).first().click();
  await section.getByRole('button', { name: 'Tandai bagian ini' }).click();
  await page.reload();
  await page.locator('#s-noncontracting').getByRole('button', { name: '✓ Dipahami' }).waitFor();
  await page.goto(origin + '#/learn');
  await page.getByText('2/27 bagian dipahami').waitFor();
  console.log('PASS section route, mark understood and bookmark persist');

  // Derivation player is driven by the engine.
  await page.goto(origin + '#/learn/derive/walkthrough');
  const player = page.locator('.player');
  await player.getByText('1 / 7').waitFor();
  for (let i = 0; i < 6; i++) await player.getByRole('button', { name: 'Berikutnya →' }).click();
  await player.getByText('7 / 7').waitFor();
  assert.match(await player.locator('.player-facts').innerText(), /cC → cc/);
  console.log('PASS derivation player reaches aabbcc in 7 steps');

  // English parity: every section heading and question changes language.
  await page.getByRole('combobox', { name: 'Bahasa / Language' }).selectOption('en');
  for (const chapter of ['understand', 'compare', 'derive', 'recognize']) {
    await page.goto(origin + '#/learn/' + chapter);
    await page.locator('.lesson-section').first().waitFor();
    const text = (await page.locator('main').innerText()).toLowerCase();
    for (const word of ['pertanyaan pemantik', 'kesimpulan', 'tandai dipahami'])
      assert.ok(!text.includes(word), chapter + ' still shows ' + word);
    assert.ok(text.includes('guiding question') && text.includes('conclusion'));
  }
  console.log('PASS English mode replaces Indonesian interface text');

  // Keyboard: skip link reaches main content.
  await page.goto(origin + '#/learn/compare');
  await page.reload();
  await page.locator('.lesson-section').first().waitFor();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.className), 'skip-link');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'app');
  console.log('PASS skip link');

  // Presentation mode: enter, step through sections with the keyboard, leave with Escape.
  await page.goto(origin + '#/learn/derive');
  await page.locator('.lesson-section').first().waitFor();
  const present = page.getByRole('button', { name: 'Presentation mode' });
  await present.click();
  assert.ok(await page.evaluate(() => document.body.classList.contains('teaching')));
  const before = await page.evaluate(() => scrollY);
  for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight');
  await page.waitForFunction((y) => scrollY > y, before);
  await page.getByRole('button', { name: 'Previous section' }).click();
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.body.classList.contains('teaching'));
  assert.equal(
    await page.evaluate(() => document.activeElement?.textContent?.trim()),
    'Presentation mode',
  );
  console.log('PASS presentation mode: enter, arrow keys, Escape, focus restored');
  assert.deepEqual(errors, []);
  await context.close();
} finally {
  await browser.close();
}
