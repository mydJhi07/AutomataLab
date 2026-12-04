// Local progress and bookmarks. Stored under one versioned key; malformed data is ignored and
// never crashes the page. Legacy v1 keys are read once for migration and left untouched.
import { useSyncExternalStore } from 'react';
import { allSections } from '../content/curriculum';

export const PROGRESS_KEY = 'automatalab.progress.v2';
export const MIGRATED_KEY = 'automatalab.migrated.v2';

export interface Progress {
  read: string[];
  saved: string[];
}
const valid = new Set(allSections.map((s) => s.key));

// Old lesson routes (#/learn/<module>/<n>) mapped to the closest new section.
export const legacySections: Record<string, string> = {
  'foundation-1': 'understand/symbols',
  'foundation-2': 'understand/symbols',
  'foundation-3': 'understand/grammar',
  'foundation-4': 'understand/grammar',
  'foundation-5': 'understand/derivation',
  'foundation-6': 'compare/regular',
  'foundation-7': 'compare/context-free',
  'foundation-8': 'compare/hierarchy',
  'csg-1': 'understand/why-context',
  'csg-2': 'understand/definition',
  'csg-3': 'derive/anatomy',
  'csg-4': 'understand/noncontracting',
  'csg-5': 'compare/table',
  'csg-6': 'derive/walkthrough',
  'csg-7': 'derive/abc-grammar',
  'csg-8': 'recognize/what-is-lba',
  'csg-9': 'recognize/components',
  'csg-10': 'recognize/algorithm',
  'csg-11': 'recognize/configurations',
  'csg-12': 'recognize/algorithm',
};

function clean(list: unknown): string[] {
  return Array.isArray(list)
    ? [...new Set(list.filter((x): x is string => typeof x === 'string' && valid.has(x)))]
    : [];
}
export function parseProgress(raw: string | null): Progress {
  try {
    const value: unknown = JSON.parse(raw ?? 'null');
    if (!value || typeof value !== 'object') return { read: [], saved: [] };
    const v = value as Record<string, unknown>;
    return { read: clean(v.read), saved: clean(v.saved) };
  } catch {
    return { read: [], saved: [] };
  }
}

/** Collect v1 progress for CSG and foundation lessons. Pure: reads through `get`. */
export function migrateLegacy(get: (key: string) => string | null): Progress {
  const read: string[] = [],
    saved: string[] = [];
  for (const [old, target] of Object.entries(legacySections)) {
    if (get('automatalab.read.' + old) === '1') read.push(target);
    if (get('automatalab.saved.' + old) === '1') saved.push(target);
  }
  return { read: [...new Set(read)], saved: [...new Set(saved)] };
}

function storage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

function load(): Progress {
  const s = storage();
  if (!s) return { read: [], saved: [] };
  try {
    const current = parseProgress(s.getItem(PROGRESS_KEY));
    if (s.getItem(MIGRATED_KEY) !== '1') {
      const old = migrateLegacy((k) => s.getItem(k));
      const merged = {
        read: [...new Set([...current.read, ...old.read])],
        saved: [...new Set([...current.saved, ...old.saved])],
      };
      s.setItem(PROGRESS_KEY, JSON.stringify(merged));
      s.setItem(MIGRATED_KEY, '1');
      return merged;
    }
    return current;
  } catch {
    return { read: [], saved: [] };
  }
}

let state: Progress | null = null;
const listeners = new Set<() => void>();
function get() {
  return (state ??= load());
}
function set(next: Progress) {
  state = next;
  try {
    storage()?.setItem(PROGRESS_KEY, JSON.stringify(next));
  } catch {
    /* Progress stays in memory for this session. */
  }
  for (const fn of listeners) fn();
}
function onStorage(e: StorageEvent) {
  if (e.key === PROGRESS_KEY || e.key === null) {
    state = parseProgress(e.newValue);
    for (const fn of listeners) fn();
  }
}
function subscribe(fn: () => void) {
  if (!listeners.size) window.addEventListener('storage', onStorage);
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
    if (!listeners.size) window.removeEventListener('storage', onStorage);
  };
}
function toggle(list: 'read' | 'saved', key: string) {
  const p = get();
  const has = p[list].includes(key);
  set({ ...p, [list]: has ? p[list].filter((k) => k !== key) : [...p[list], key] });
}
export const progressActions = {
  toggleRead: (key: string) => toggle('read', key),
  toggleSaved: (key: string) => toggle('saved', key),
  setRead: (key: string, value: boolean) => {
    if (get().read.includes(key) !== value) toggle('read', key);
  },
  resetRead: () => set({ ...get(), read: [] }),
};
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, get, get);
}
