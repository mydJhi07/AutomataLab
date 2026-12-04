import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { additional } from '../src/content/exercises.ts';
import { questions } from '../src/content/questions.ts';
import { foundations } from '../src/content/foundations.ts';
import { csg } from '../src/content/csg.ts';
import { ug } from '../src/content/ug.ts';
import { tm } from '../src/content/tm.ts';
import { cc } from '../src/content/cc.ts';
const base = process.env.AUTOMATALAB_PREVIEW || 'http://127.0.0.1:4173/AutomataLab/';
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const page = await browser.newPage();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const ids = new Set();
  for (const key of Object.keys(questions)) {
    const data = additional[key],
      bank = [...questions[key], ...data.map((q) => q.item)];
    assert.equal(bank.length, 20);
    assert.deepEqual(
      ['beginner', 'intermediate', 'advanced'].map(
        (level) =>
          data.filter((q) => q.difficulty === level).length + (level === 'beginner' ? 3 : 0),
      ),
      [6, 8, 6],
    );
    await page.goto(base + '#/practice/' + key);
    for (const [i, [prompt, options, correct, explanation]] of bank.entries()) {
      const id = data[i - 3]?.id ?? key + '-0' + (i + 1);
      assert.ok(!ids.has(id));
      ids.add(id);
      assert.equal(new Set(options).size, options.length);
      assert.ok(explanation.length > 10);
      await page.getByRole('heading', { name: prompt, exact: true }).waitFor();
      await page.getByRole('button', { name: options[correct], exact: true }).click();
      await page.getByRole('button', { name: 'Periksa jawaban', exact: true }).click();
      await page.getByRole('status').getByText('Benar.', { exact: true }).waitFor();
      await page.getByRole('button', { name: 'Lanjut', exact: true }).click();
      if (i === 7) await page.reload();
    }
    await page.getByText('20 dari 20 jawaban benar.').waitFor();
  }
  for (const [module, items] of Object.entries({ foundation: foundations, csg, ug, tm, cc }))
    for (const [i, lesson] of items.entries()) {
      await page.goto(base + '#/learn/' + module + '/' + (i + 1));
      await page.getByRole('heading', { name: lesson.title[0], exact: true }).waitFor();
      await page.getByRole('button', { name: 'English', exact: true }).click();
      await page.getByRole('heading', { name: lesson.title[1], exact: true }).waitFor();
      await page.getByText(lesson.check[1], { exact: true }).click();
      await page.getByText(lesson.answer[1], { exact: true }).waitFor();
      await page.getByRole('button', { name: 'Mark complete', exact: true }).click();
      await page.getByRole('button', { name: 'Bookmark', exact: true }).click();
      await page.reload();
      await page.getByRole('button', { name: 'Bookmarked', exact: true }).waitFor();
      await page.getByRole('button', { name: 'Completed', exact: true }).waitFor();
      await page.getByRole('button', { name: 'Bahasa Indonesia', exact: true }).click();
    }
  console.log(
    'PASS 80 assessment items, difficulty distribution, resume; 64 bilingual lessons, checks, bookmarks and progress.',
  );
} finally {
  await browser.close();
}
