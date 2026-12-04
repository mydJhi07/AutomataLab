import { chapters, labs } from './curriculum';
import { glossary } from './glossary';
import type { Bi } from './types';

interface Entry {
  route: string;
  title: Bi;
  text: string;
}
const strip = (s: string) => s.replace(/[`*$\\]/g, '');
const entries: Entry[] = [
  ...chapters.map((c) => ({
    route: 'learn/' + c.id,
    title: [c.n + ' · ' + c.title[0], c.n + ' · ' + c.title[1]] as const,
    text: strip(c.question.join(' ') + ' ' + c.lead.join(' ')),
  })),
  ...chapters.flatMap((c) =>
    c.sections.map((s, i) => ({
      route: 'learn/' + c.id + '/' + s.id,
      title: [
        c.n + '.' + (i + 1) + ' ' + strip(s.title[0]),
        c.n + '.' + (i + 1) + ' ' + strip(s.title[1]),
      ] as const,
      text: strip([s.question, ...s.intuition, ...(s.formal ?? []), ...s.summary].flat().join(' ')),
    })),
  ),
  ...labs.map((l) => ({
    route: 'lab/' + l.id,
    title: ['Lab ' + l.n + ' · ' + l.title[0], 'Lab ' + l.n + ' · ' + l.title[1]] as const,
    text: l.description.join(' '),
  })),
  ...glossary.map((g) => ({
    route: g.route,
    title: [g.term, g.term] as const,
    text: g.definition.join(' '),
  })),
  {
    route: 'practice',
    title: ['Latihan', 'Practice'],
    text: 'quiz kuis soal questions proof pembuktian',
  },
  {
    route: 'map',
    title: ['Peta konsep', 'Concept map'],
    text: 'concept map peta hierarchy hierarki',
  },
  {
    route: 'resources/cheat-sheet',
    title: ['Lembar ringkas', 'Cheat sheet'],
    text: 'cheat sheet ringkasan formula',
  },
  {
    route: 'resources/references',
    title: ['Rujukan akademis', 'Academic references'],
    text: 'references rujukan sipser hopcroft kuroda',
  },
  {
    route: 'videos',
    title: ['Video kuliah', 'Video lecture'],
    text: 'video youtube lecture kuliah',
  },
];

/** Case-insensitive search; title matches rank above body matches. */
export function search(query: string, english: boolean) {
  const q = query.trim().toLocaleLowerCase();
  if (!q) return [];
  const lang = english ? 1 : 0;
  const scored = entries
    .map((e) => {
      const title = e.title[lang];
      const t = title.toLocaleLowerCase();
      const score = t.includes(q) ? 2 : e.text.toLocaleLowerCase().includes(q) ? 1 : 0;
      return { route: e.route, title, score };
    })
    .filter((e) => e.score > 0)
    .sort((a, b) => b.score - a.score);
  const seen = new Set<string>();
  return scored
    .filter((e) => !seen.has(e.route + e.title) && seen.add(e.route + e.title))
    .slice(0, 24);
}
