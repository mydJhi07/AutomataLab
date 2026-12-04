import { writeFileSync } from 'node:fs';
import lighthouse from 'lighthouse';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const base = process.env.AUTOMATALAB_PREVIEW || 'http://127.0.0.1:4173/AutomataLab/';
const channel = process.env.PLAYWRIGHT_CHANNEL || 'msedge';
const browser = await chromium.launch({ channel, args: ['--remote-debugging-port=19224'] });
try {
  const version = browser.version();
  const runs = [];
  for (let attempt = 0; attempt < 3; attempt++) {
    const result = await lighthouse(base, {
      port: 19224,
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    runs.push(result.lhr);
  }
  const ordered = [...runs].sort(
    (a, b) => a.categories.performance.score - b.categories.performance.score,
  );
  const report = ordered[1];
  const scores = Object.fromEntries(
    Object.entries(report.categories).map(([k, v]) => [k, Math.round(v.score * 100)]),
  );
  const summary = {
    url: base,
    version,
    aggregation: 'Median performance run of three consecutive mobile simulations',
    runs: runs.map((r) =>
      Object.fromEntries(
        Object.entries(r.categories).map(([k, v]) => [k, Math.round(v.score * 100)]),
      ),
    ),
    settings: {
      formFactor: report.configSettings.formFactor,
      throttling: report.configSettings.throttlingMethod,
    },
    measured: report.fetchTime,
    scores,
    findings: Object.values(report.audits)
      .filter((a) => typeof a.score === 'number' && a.score < 0.9)
      .map((a) => ({ id: a.id, title: a.title, value: a.displayValue })),
  };
  writeFileSync(
    new URL('../../docs/PERFORMANCE.json', import.meta.url),
    JSON.stringify(summary, null, 2),
  );
  console.log('Lighthouse', scores);
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } }),
    page = await context.newPage(),
    audit = [];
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
    'practice/derive',
    'map',
    'resources',
    'videos',
    'about',
  ];
  for (const theme of ['light', 'dark']) {
    await page.goto(base);
    await page.evaluate((dark) => localStorage.setItem('al-dark', String(dark)), theme === 'dark');
    await page.reload();
    for (const route of routes) {
      await page.goto(base + '#/' + route);
      await page.locator('main h1').first().waitFor();
      await page.waitForTimeout(500);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      audit.push({
        route,
        theme,
        violations: violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => n.target),
        })),
      });
    }
  }
  writeFileSync(
    new URL('../../docs/ACCESSIBILITY.json', import.meta.url),
    JSON.stringify(audit, null, 2),
  );
  console.log(
    'axe',
    audit.map((v) => [v.theme + ' ' + v.route, v.violations.map((i) => i.id)]),
  );
} finally {
  await browser.close();
}
