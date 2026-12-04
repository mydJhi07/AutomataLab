import { understand } from './chapters/understand';
import { compare } from './chapters/compare';
import { derive } from './chapters/derive';
import { recognize } from './chapters/recognize';
import type { Chapter, ChapterId, Bi, LabId } from './types';

export const chapters: Chapter[] = [understand, compare, derive, recognize];
export const chapterById = (id: string | undefined) => chapters.find((c) => c.id === id);
export const sectionCount = chapters.reduce((n, c) => n + c.sections.length, 0);
export const allSections = chapters.flatMap((c) =>
  c.sections.map((s) => ({ chapter: c, section: s, key: c.id + '/' + s.id })),
);

export interface LabInfo {
  id: LabId;
  n: string;
  title: Bi;
  tagline: Bi;
  description: Bi;
  chapter: ChapterId;
}
export const labs: LabInfo[] = [
  {
    id: 'analyzer',
    n: '01',
    title: ['Grammar Rule Analyzer', 'Grammar Rule Analyzer'],
    tagline: ['Periksa bentuk setiap aturan', 'Check the shape of every rule'],
    description: [
      'Tulis grammar, lalu lihat dekomposisi αAβ → αγβ, uji non-contracting, pengecualian ε, dan bentuk regular/context-free setiap aturan.',
      'Write a grammar and see the αAβ → αγβ decomposition, the noncontracting test, the ε exception and the regular/context-free form of every rule.',
    ],
    chapter: 'understand',
  },
  {
    id: 'derive',
    n: '02',
    title: ['Grammar Derivation Studio', 'Grammar Derivation Studio'],
    tagline: ['Tulis ulang satu kemunculan', 'Rewrite one occurrence at a time'],
    description: [
      'Pilih aturan dan kemunculan, lihat konteks yang cocok disorot, lalu bangun riwayat derivasi dengan undo dan reset.',
      'Pick a rule and an occurrence, watch the matching context light up, and build a derivation history with undo and reset.',
    ],
    chapter: 'derive',
  },
  {
    id: 'lba',
    n: '03',
    title: ['Linear Bounded Automaton Simulator', 'Linear Bounded Automaton Simulator'],
    tagline: ['Pita berbatas, langkah nyata', 'A bounded tape, real steps'],
    description: [
      'Jalankan LBA deterministik untuk aⁿbⁿcⁿ: head, state, tabel transisi, kecepatan, riwayat, undo, dan batas eksekusi.',
      'Run a deterministic LBA for aⁿbⁿcⁿ: head, state, transition table, speed, history, undo and an execution limit.',
    ],
    chapter: 'recognize',
  },
  {
    id: 'membership',
    n: '04',
    title: ['Membership Explorer', 'Membership Explorer'],
    tagline: ['ACCEPT, REJECT, atau UNKNOWN', 'ACCEPT, REJECT or UNKNOWN'],
    description: [
      'Cari derivasi sebuah string dengan BFS di Web Worker. Untuk grammar non-contracting, ruang pencarian dibatasi |w| sehingga penolakan dapat dibuktikan.',
      'Search for a derivation of a string with BFS in a Web Worker. For noncontracting grammars the search is bounded by |w|, so rejection can be proved.',
    ],
    chapter: 'derive',
  },
];
export const labById = (id: string | undefined) => labs.find((l) => l.id === id);
