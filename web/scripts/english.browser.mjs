import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { englishQuestions } from '../src/content/questions-en.ts';
import { questions } from '../src/content/questions.ts';
import { additional } from '../src/content/exercises.ts';

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const page = await browser.newPage();
  const base = process.env.AUTOMATALAB_PREVIEW;
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const visit = (route) => page.goto(base + '#/' + route);
  const btn = (name) => page.getByRole('button', { name, exact: true });
  await visit('practice');
  const language = page.getByLabel('Bahasa / Language', { exact: true });
  await language.selectOption('en');
  for (const key of Object.keys(questions)) {
    await visit('practice/' + key);
    const items = [...questions[key], ...additional[key].map((e) => e.item)];
    for (const [i, item] of items.entries()) {
      const en = englishQuestions[key + '-' + String(i + 1).padStart(2, '0')];
      assert.equal(en.choices.length, item[1].length);
      await page.getByRole('heading', { name: en.prompt, exact: true }).waitFor();
      await btn(en.choices[item[2]]).click();
      await btn('Check answer').click();
      await page.getByRole('status').getByText('Correct.', { exact: true }).waitFor();
      assert.ok((await page.getByRole('status').textContent()).includes(en.explanation));
      if (i === 3) {
        await language.selectOption('id');
        await page.getByRole('status').getByText('Benar.', { exact: true }).waitFor();
        await language.selectOption('en');
      }
      await btn('Next').click();
    }
    await page.getByText('20 of 20 answers correct.').waitFor();
    await page.reload();
    await page.getByText('20 of 20 answers correct.').waitFor();
  }
  await visit('practice');
  for (const [i, label] of [
    'Regular grammar',
    'Context-free grammar',
    'Context-sensitive grammar',
    'Unrestricted grammar',
  ].entries())
    await page.getByLabel(label, { exact: true }).selectOption(String(i));
  await btn('Check matches').click();
  await page.getByText('Every pair is correct.').waitFor();
  await btn('Check sequence').click();
  await page.getByText(/Check the step after/).waitFor();
  for (const form of ['aSBC', 'aaBBCC', 'aabbCC']) await btn('Move up ' + form).click();
  await btn('Check sequence').click();
  await page.getByText(/Valid derivation/).waitFor();
  for (const [route, text] of [
    ['lab', 'Classify production forms'],
    ['lab/lba', 'Linear bounded tape'],
    ['lab/turingtest', 'Which participant would you guess is human?'],
    ['map', 'A set of strings over an alphabet.'],
    ['learn/csg', 'Production rules whose use depends on context.'],
    ['resources', 'A finite, nonempty set of symbols.'],
    ['about', 'Learning objectives'],
    ['videos', 'Chapter index'],
  ]) {
    await visit(route);
    await page.getByText(text, { exact: true }).first().waitFor();
  }
  assert.deepEqual(errors, []);
  console.log(
    'PASS 80 English quiz items, cross-language scoring and persistence, matching, derivation order and eight localized routes.',
  );
} finally {
  await browser.close();
}
