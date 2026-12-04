// Pure hash-route parsing, including redirects for URLs of the former four-module site.
import { chapterById, labById } from './content/curriculum';
import { legacySections } from './state/progress';

export type Route =
  | { page: 'home' }
  | { page: 'learn' }
  | { page: 'chapter'; chapter: string; section?: string }
  | { page: 'lab'; lab?: string }
  | { page: 'practice'; set?: string }
  | { page: 'resources'; anchor?: string }
  | { page: 'videos' | 'map' | 'about' }
  | { page: 'removed'; topic: 'ug' | 'tm' | 'cc' | 'lab' }
  | { page: 'notfound' };

export const removedLabs = ['tm', 'halting', 'turingtest', 'complexity', 'tsp', 'subset', 'color'];
const practiceSets = ['understand', 'compare', 'derive', 'recognize', 'final'];

/** Returns the canonical route and, for legacy URLs, the hash to replace the current one with. */
export function parseRoute(hash: string): { route: Route; redirect?: string } {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponentSafe);
  const [page, a, b] = parts;
  if (!page) return { route: { page: 'home' } };
  if (page === 'learn') {
    if (!a) return { route: { page: 'learn' } };
    if (a === 'ug' || a === 'tm' || a === 'cc') return { route: { page: 'removed', topic: a } };
    if (a === 'csg' || a === 'foundation') {
      const mapped = b ? legacySections[a + '-' + b] : undefined;
      const target = mapped ?? (a === 'csg' ? '' : 'understand');
      return redirect(target ? 'learn/' + target : 'learn');
    }
    const chapter = chapterById(a);
    if (!chapter) return { route: { page: 'notfound' } };
    if (b && !chapter.sections.some((s) => s.id === b)) return redirect('learn/' + a);
    return { route: { page: 'chapter', chapter: a, section: b } };
  }
  if (page === 'lab') {
    if (!a) return { route: { page: 'lab' } };
    if (removedLabs.includes(a)) return { route: { page: 'removed', topic: 'lab' } };
    return labById(a) ? { route: { page: 'lab', lab: a } } : { route: { page: 'notfound' } };
  }
  if (page === 'practice') {
    if (!a) return { route: { page: 'practice' } };
    if (a === 'csg') return redirect('practice');
    if (a === 'ug' || a === 'tm' || a === 'cc') return { route: { page: 'removed', topic: a } };
    return practiceSets.includes(a)
      ? { route: { page: 'practice', set: a } }
      : { route: { page: 'notfound' } };
  }
  if (page === 'video') return redirect('videos');
  if (page === 'resources') {
    if (!a) return { route: { page } };
    return /^[a-z0-9-]{1,40}$/.test(a) ? { route: { page, anchor: a } } : redirect('resources');
  }
  if (page === 'glossary') return redirect('resources/glossary');
  if (page === 'videos' || page === 'map' || page === 'about') return { route: { page } };
  return { route: { page: 'notfound' } };
}
function redirect(path: string) {
  const { route } = parseRoute('#/' + path);
  return { route, redirect: '#/' + path };
}
function decodeURIComponentSafe(s: string) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}
export const href = (path: string) => '#/' + path;
