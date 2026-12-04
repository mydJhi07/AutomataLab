import { useSyncExternalStore } from 'react';

const key = 'automatalab.lesson-language';
let english = false;
try {
  english = localStorage.getItem(key) === 'en';
} catch {
  /* Use Indonesian for this session. */
}
const listeners = new Set<() => void>();
function notify() {
  for (const fn of listeners) fn();
}
function setEnglish(next: boolean) {
  english = next;
  try {
    localStorage.setItem(key, next ? 'en' : 'id');
  } catch {
    /* Preference still works without storage. */
  }
  notify();
}
function sync(event: StorageEvent) {
  if (event.key === key || event.key === null) {
    english = event.newValue === 'en';
    notify();
  }
}
function subscribe(fn: () => void) {
  if (!listeners.size) window.addEventListener('storage', sync);
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
    if (!listeners.size) window.removeEventListener('storage', sync);
  };
}
export function useLanguage(): readonly [boolean, typeof setEnglish] {
  return [useSyncExternalStore(subscribe, () => english), setEnglish];
}
export function useTranslation() {
  const [english] = useLanguage();
  return (indonesian: string, englishText: string) => (english ? englishText : indonesian);
}
