import { describe, expect, it } from 'vitest';
import { parseRoute, removedLabs } from '../src/routes';
import { legacySections, migrateLegacy, parseProgress, PROGRESS_KEY } from '../src/state/progress';
import { allSections, chapters, labs, sectionCount } from '../src/content/curriculum';
import { finalAssessment, proofs, questions } from '../src/content/quiz';
import { glossary } from '../src/content/glossary';
import { references, referenceById, shortCite } from '../src/content/references';
import { canonicalDerivation, abc } from '../src/content/derivations';
import { search } from '../src/content/search';
import { stateInfo } from '../src/content/lba-text';
import { httpsLink, youtubeId } from '../src/config/links';
import { site } from '../src/config/site';
import { englishError } from '../src/content/validation-en';
import { analyzeGrammar } from '../src/engines/grammar';
import { compile, lba } from '../src/engines/machine';
import type { Bi } from '../src/content/types';

describe('routes', () => {
  it('parses the canonical pages', () => {
    expect(parseRoute('').route).toEqual({ page: 'home' });
    expect(parseRoute('#/learn').route).toEqual({ page: 'learn' });
    expect(parseRoute('#/learn/derive/walkthrough').route).toEqual({
      page: 'chapter',
      chapter: 'derive',
      section: 'walkthrough',
    });
    expect(parseRoute('#/lab/lba').route).toEqual({ page: 'lab', lab: 'lba' });
    expect(parseRoute('#/practice/final').route).toEqual({ page: 'practice', set: 'final' });
    expect(parseRoute('#/resources/glossary').route).toEqual({
      page: 'resources',
      anchor: 'glossary',
    });
    for (const p of ['videos', 'map', 'about'] as const)
      expect(parseRoute('#/' + p).route).toEqual({ page: p });
  });
  it('every chapter, section and lab route resolves without redirect', () => {
    for (const { key } of allSections) {
      const r = parseRoute('#/learn/' + key);
      expect(r.redirect).toBeUndefined();
      expect(r.route.page).toBe('chapter');
    }
    for (const l of labs) expect(parseRoute('#/lab/' + l.id).route.page).toBe('lab');
  });
  it('redirects legacy CSG and foundation lessons to existing sections', () => {
    expect(parseRoute('#/learn/csg')).toEqual({ route: { page: 'learn' }, redirect: '#/learn' });
    for (const [old, target] of Object.entries(legacySections)) {
      const [module, n] = old.split('-');
      const r = parseRoute('#/learn/' + module + '/' + n);
      expect(r.redirect).toBe('#/learn/' + target);
      expect(r.route.page).toBe('chapter');
    }
    expect(parseRoute('#/learn/csg/99').redirect).toBe('#/learn');
    expect(parseRoute('#/practice/csg').redirect).toBe('#/practice');
    expect(parseRoute('#/video').redirect).toBe('#/videos');
    expect(parseRoute('#/learn/understand/nope').redirect).toBe('#/learn/understand');
  });
  it('shows a retirement notice for removed modules and labs', () => {
    for (const m of ['ug', 'tm', 'cc']) {
      expect(parseRoute('#/learn/' + m).route).toEqual({ page: 'removed', topic: m });
      expect(parseRoute('#/learn/' + m + '/3').route).toEqual({ page: 'removed', topic: m });
      expect(parseRoute('#/practice/' + m).route).toEqual({ page: 'removed', topic: m });
    }
    for (const l of removedLabs) expect(parseRoute('#/lab/' + l).route.page).toBe('removed');
  });
  it('treats unknown and hostile paths as not found', () => {
    for (const h of ['#/nope', '#/learn/xyz', '#/lab/evil', '#/practice/zzz', '#/%E0%A4%A'])
      expect(parseRoute(h).route.page).toBe('notfound');
    expect(parseRoute('#/resources/<script>').redirect).toBe('#/resources');
  });
});

describe('progress storage', () => {
  it('uses a versioned key', () => expect(PROGRESS_KEY).toBe('automatalab.progress.v2'));
  it.each(['{', 'null', '[]', '{"read":"x"}', '{"read":[1,2],"saved":{}}'])(
    'ignores malformed data %s',
    (raw) => expect(parseProgress(raw)).toEqual({ read: [], saved: [] }),
  );
  it('keeps only known sections and removes duplicates', () => {
    expect(
      parseProgress(
        '{"read":["understand/symbols","understand/symbols","ug/x"],"saved":["derive/proof"]}',
      ),
    ).toEqual({ read: ['understand/symbols'], saved: ['derive/proof'] });
  });
  it('migrates v1 CSG and foundation progress without touching other modules', () => {
    const store: Record<string, string> = {
      'automatalab.read.csg-6': '1',
      'automatalab.read.foundation-1': '1',
      'automatalab.read.foundation-2': '1',
      'automatalab.saved.csg-10': '1',
      'automatalab.read.ug-1': '1',
      'automatalab.read.csg-7': '0',
    };
    expect(migrateLegacy((k) => store[k] ?? null)).toEqual({
      read: ['understand/symbols', 'derive/walkthrough'],
      saved: ['recognize/algorithm'],
    });
  });
  it('every legacy target is a real section', () => {
    const keys = new Set(allSections.map((s) => s.key));
    for (const t of Object.values(legacySections)) expect(keys.has(t), t).toBe(true);
  });
});

const filled = (b: Bi) => b[0].trim().length > 0 && b[1].trim().length > 0;
describe('content integrity', () => {
  it('has four chapters in the approved order with unique section ids', () => {
    expect(chapters.map((c) => c.id)).toEqual(['understand', 'compare', 'derive', 'recognize']);
    expect(sectionCount).toBe(allSections.length);
    expect(new Set(allSections.map((s) => s.key)).size).toBe(allSections.length);
  });
  it('every section is bilingual and complete', () => {
    for (const { chapter, section } of allSections) {
      const where = chapter.id + '/' + section.id;
      expect(filled(section.title), where).toBe(true);
      expect(filled(section.question), where).toBe(true);
      expect(section.intuition.length, where).toBeGreaterThan(0);
      expect(section.summary.length, where).toBeGreaterThan(0);
      for (const b of [...section.intuition, ...(section.formal ?? []), ...section.summary])
        expect(filled(b), where).toBe(true);
      expect(section.refs.length, where).toBeGreaterThan(0);
      for (const r of section.refs) expect(referenceById[r], where + ' ref ' + r).toBeDefined();
      if (section.lab) expect(labs.some((l) => l.id === section.lab)).toBe(true);
      // Inline markup must be balanced so that no raw `, ** or $ leaks into the page.
      for (const text of [
        section.title,
        section.question,
        ...section.intuition,
        ...section.summary,
      ].flat()) {
        expect((text.match(/`/g) ?? []).length % 2, where + ': ' + text).toBe(0);
        expect((text.match(/\$/g) ?? []).length % 2, where + ': ' + text).toBe(0);
      }
    }
  });
  it('each chapter covers practice: guided or independent exercises exist', () => {
    for (const c of chapters)
      expect(
        c.sections.some((s) => s.guided || s.exercise),
        c.id,
      ).toBe(true);
  });
  it('quiz bank is valid, balanced and bilingual', () => {
    expect(questions.length).toBe(48);
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
    for (const q of questions) {
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0);
      expect(q.answer, q.id).toBeLessThan(q.choices.length);
      expect(q.choices.length, q.id).toBeGreaterThanOrEqual(2);
      expect([q.prompt, q.explanation, ...q.choices].every(filled), q.id).toBe(true);
      const chapter = chapters.find((c) => c.id === q.chapter)!;
      expect(
        chapter.sections.some((s) => s.id === q.section),
        q.id + ' section',
      ).toBe(true);
    }
    for (const c of chapters) {
      const own = questions.filter((q) => q.chapter === c.id);
      expect(own.length).toBe(12);
      for (const level of ['beginner', 'intermediate', 'advanced'])
        expect(
          own.some((q) => q.level === level),
          c.id + ' ' + level,
        ).toBe(true);
    }
    expect(new Set(questions.map((q) => q.kind)).size).toBeGreaterThanOrEqual(8);
    for (const id of finalAssessment)
      expect(
        questions.some((q) => q.id === id),
        id,
      ).toBe(true);
    expect(proofs.map((p) => p.chapter).sort()).toEqual([...chapters.map((c) => c.id)].sort());
  });
  it('quiz facts agree with the engines', () => {
    // d07: shortest derivation of aaabbbccc has 12 steps.
    expect(canonicalDerivation(3)).toHaveLength(12);
    expect(canonicalDerivation(2)).toHaveLength(7);
    // r02: aabbcc occupies 8 tape cells including the markers.
    expect(compile({ ...lba, input: 'aabbcc' }).max + 1).toBe(8);
    // r09: |Q| = 11 and |Γ| = 9 (eight symbols plus the blank).
    expect(lba.states.split(' ')).toHaveLength(11);
    expect([...lba.tapeAlphabet]).toHaveLength(9);
    // u06 and the analyzer: CB → BC is noncontracting but not contextual.
    const cb = analyzeGrammar(abc).rules.find((r) => r.rule.left.join('') === 'CB')!;
    expect(cb.nonContracting && cb.splits.length === 0).toBe(true);
  });
  it('the canonical derivation ends in aⁿbⁿcⁿ and never shortens', () => {
    for (let n = 1; n <= 5; n++) {
      const steps = canonicalDerivation(n);
      expect(steps.at(-1)!.after.join('')).toBe('a'.repeat(n) + 'b'.repeat(n) + 'c'.repeat(n));
      expect(steps.length).toBe((n * n + 5 * n) / 2);
      for (const s of steps) expect(s.after.length).toBeGreaterThanOrEqual(s.before.length);
    }
  });
  it('glossary links resolve and LBA state notes cover every state', () => {
    for (const g of glossary) {
      expect(filled(g.definition), g.term).toBe(true);
      expect(parseRoute('#/' + g.route).route.page, g.term).toBe('chapter');
    }
    for (const s of lba.states.split(' ')) expect(stateInfo[s], s).toBeDefined();
  });
  it('references are honest: HTTPS only and short labels derive from citations', () => {
    for (const r of references) {
      if (r.url) expect(httpsLink(r.url), r.id).not.toBeNull();
      expect(shortCite(r)).toMatch(/\(\d{4}\)$/);
    }
  });
});

describe('site configuration and links', () => {
  it('owner configuration is either empty or valid', () => {
    // Empty values show an honest empty state; filled values must be real, usable links.
    const { youtubeUrl, chapters: stamps } = site.lecture;
    if (youtubeUrl) expect(youtubeId(youtubeUrl), 'youtubeUrl').not.toBeNull();
    for (const url of [site.developerProfile.portfolioUrl, site.repositoryUrl])
      if (url) expect(httpsLink(url), url).not.toBeNull();
    for (const t of Object.values(stamps))
      expect(t === null || (Number.isInteger(t) && t >= 0)).toBe(true);
    if (!youtubeUrl) expect(Object.values(stamps).every((t) => t === null)).toBe(true);
    expect(Object.keys(stamps).sort()).toEqual(chapters.map((c) => c.id).sort());
  });
  it('accepts only real YouTube URLs and HTTPS links', () => {
    const id = 'dQw4w9WgXcQ';
    for (const url of [
      'https://youtu.be/' + id,
      'https://www.youtube.com/watch?v=' + id,
      'https://youtube.com/embed/' + id,
    ])
      expect(youtubeId(url)).toBe(id);
    for (const url of [
      '',
      'https://youtube.com.evil.invalid/watch?v=' + id,
      'https://youtu.be/short',
      'https://user@youtu.be/' + id,
      'http://youtu.be/' + id,
    ])
      expect(youtubeId(url)).toBeNull();
    expect(httpsLink('javascript:void(0)')).toBeNull();
    expect(httpsLink('http://example.com')).toBeNull();
  });
  it('translates engine errors', () => {
    expect(englishError('Baris 3: Produksi duplikat.')).toBe('Line 3: Duplicate production.');
    expect(englishError('Target hanya boleh memuat simbol terminal.')).toMatch(/terminal symbols/);
  });
});

describe('search', () => {
  it('finds sections in both languages and ranks title hits first', () => {
    const id = search('derivasi', false);
    expect(id.length).toBeGreaterThan(0);
    expect(search('linear bounded', true)[0]!.route).toMatch(/recognize|lab\/lba/);
    expect(search('', true)).toEqual([]);
    expect(search('turing test', true).some((r) => r.route.includes('turing'))).toBe(false);
  });
});
