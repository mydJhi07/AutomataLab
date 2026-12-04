import { questions } from './questions';
import { additional, type ExerciseInfo } from './exercises';
export type ModuleKey = keyof typeof questions;
const introductoryTopics: Record<ModuleKey, string[]> = {
  csg: ['Panjang produksi', 'Model pengenal', 'Contoh bahasa'],
  ug: ['Sisi kiri', 'Kontraksi', 'Bahasa recognizable'],
  tm: ['Decider', 'Transisi', 'Batas eksekusi'],
  cc: ['Nondeterminisme', 'NP-complete', 'P vs NP'],
};
export function moduleBank(key: ModuleKey): ExerciseInfo[] {
  return [
    ...questions[key].map((item, i): ExerciseInfo => ({
      id: key + '-0' + (i + 1),
      topic: introductoryTopics[key][i]!,
      difficulty: 'beginner',
      lesson: '#/learn/' + key,
      item,
    })),
    ...additional[key],
  ];
}
export function loadAnswers(key: string, bank: ExerciseInfo[]): number[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(raw) || raw.length > bank.length) return [];
    const answers: number[] = [];
    for (const [i, entry] of raw.entries()) {
      if (
        !entry ||
        entry.id !== bank[i]?.id ||
        !Number.isInteger(entry.option) ||
        entry.option < 0 ||
        entry.option >= bank[i]!.item[1].length
      )
        return [];
      answers.push(entry.option);
    }
    return answers;
  } catch {
    return [];
  }
}
