import { glossaryEntries, labDescriptions } from './english-notes';
import { lessons } from './lessons';
import { experiments } from './experiments';
import { glossary } from './glossary';
import { chapters } from './chapters';
type Hit = { enTitle?: string; title: string; route: string; body: string };
const index: Hit[] = [
  ...chapters.map((c) => ({ title: c.title, body: c.intro, route: 'learn/' + c.id })),
  ...Object.entries(lessons).flatMap(([module, items]) =>
    items.map((l, i) => ({
      title: l.title[0],
      enTitle: l.title[1],
      body: [l.title[1], ...l.question, ...l.definition].join(' '),
      route: 'learn/' + module + '/' + (i + 1),
    })),
  ),
  ...experiments.map(([id, title, body]) => ({
    title,
    body: body + ' ' + labDescriptions[id],
    route: 'lab/' + id,
  })),
  ...glossary.map(([title, body]) => ({
    title,
    body: body + ' ' + glossaryEntries[title]![0],
    route: 'learn/' + glossaryEntries[title]![1],
  })),
  ...[
    ['Video lecture', 'videos'],
    ['Practice', 'practice'],
    ['Computation Map', 'map'],
    ['Resources', 'resources'],
    ['About', 'about'],
  ].map(([title, route]) => ({ title: title!, body: '', route: route! })),
];
export function search(raw: string, english = false) {
  const q = raw.trim().toLocaleLowerCase();
  return index
    .map((item) => {
      const title = (english ? (item.enTitle ?? item.title) : item.title).toLocaleLowerCase();
      const score = !q
        ? 1
        : title === q
          ? 5
          : title.startsWith(q)
            ? 4
            : title.includes(q)
              ? 3
              : item.body.toLocaleLowerCase().includes(q)
                ? 1
                : 0;
      return { item, score };
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)
    .map(({ item }) => ({ ...item, title: english ? (item.enTitle ?? item.title) : item.title }));
}
