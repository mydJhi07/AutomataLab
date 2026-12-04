import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root = new URL('../../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const prototype = read('references/AutomataLab_Concept01_Refined.html');
test('approved HTML byte hash matches manifest', () => {
  const actual = createHash('sha256')
    .update(readFileSync(new URL('references/AutomataLab_Concept01_Refined.html', root)))
    .digest('hex');
  assert.equal(actual, read('references/SHA256.txt').trim().split(/\s+/)[0]);
});
test('baseline has single lecture and blank portfolio configuration', () => {
  assert.match(prototype, /const lecture=\{youtubeUrl:'',presenter:'',chapters:/);
  assert.match(prototype, /const developerProfile=\{name:'',portfolioUrl:''\}/);
});
test('baseline retains major navigation', () => {
  for (const route of ['learn', 'lab', 'videos', 'practice', 'map', 'resources', 'about'])
    assert.ok(prototype.includes('href="#/' + route + '"'), route);
});
test('React site config is static: owner links are empty or HTTPS', () => {
  const config = read('web/src/config/site.ts');
  for (const key of ['youtubeUrl', 'portfolioUrl', 'repositoryUrl'])
    assert.match(config, new RegExp(key + ": '(https://[^'\\s]+)?'"), key);
});
test('static relative base and release approval workflow', () => {
  assert.match(read('web/vite.config.ts'), /base: '\.\/'/);
  const workflow = read('.github/workflows/deploy.yml');
  assert.match(workflow, /workflow_dispatch/);
  assert.match(workflow, /RELEASE_APPROVED/);
  assert.match(workflow, /dist\/prototype.html/);
});
test('required project documentation exists', () => {
  for (const p of [
    'CLAUDE.md',
    'START_CLAUDE.md',
    'docs/PROJECT_SPECIFICATION.md',
    'docs/DESIGN_REFERENCE.md',
    'docs/DEVELOPMENT_ROADMAP.md',
    'docs/ACADEMIC_REQUIREMENTS.md',
    'docs/SIMULATOR_SPECIFICATION.md',
    'docs/ACCEPTANCE_CRITERIA.md',
    'docs/TESTING_PLAN.md',
  ])
    assert.ok(existsSync(new URL(p, root)), p);
});
