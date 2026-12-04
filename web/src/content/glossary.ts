import type { Bi } from './types';
export interface Term {
  term: string;
  definition: Bi;
  route: string;
}
export const glossary: Term[] = [
  {
    term: 'Alphabet (Σ)',
    definition: [
      'Himpunan simbol berhingga dan tidak kosong.',
      'A finite nonempty set of symbols.',
    ],
    route: 'learn/understand/symbols',
  },
  {
    term: 'String',
    definition: [
      'Barisan berhingga simbol dari sebuah alfabet; ε adalah string kosong.',
      'A finite sequence of symbols over an alphabet; ε is the empty string.',
    ],
    route: 'learn/understand/symbols',
  },
  {
    term: 'Formal language',
    definition: ['Sembarang himpunan bagian dari Σ*.', 'Any subset of Σ*.'],
    route: 'learn/understand/symbols',
  },
  {
    term: 'Terminal',
    definition: [
      'Simbol keluaran yang muncul di string akhir.',
      'An output symbol that appears in final strings.',
    ],
    route: 'learn/understand/grammar',
  },
  {
    term: 'Nonterminal',
    definition: [
      'Simbol variabel yang dapat ditulis ulang oleh produksi.',
      'A variable symbol that productions can rewrite.',
    ],
    route: 'learn/understand/grammar',
  },
  {
    term: 'Grammar',
    definition: [
      'Empat-tupel (V, Σ, P, S) yang membangkitkan bahasa.',
      'A 4-tuple (V, Σ, P, S) that generates a language.',
    ],
    route: 'learn/understand/grammar',
  },
  {
    term: 'Production rule',
    definition: [
      'Aturan u → v: substring u boleh diganti v.',
      'A rule u → v: the substring u may be replaced by v.',
    ],
    route: 'learn/understand/derivation',
  },
  {
    term: 'Derivation',
    definition: [
      'Rangkaian langkah xuy ⇒ xvy dari simbol awal.',
      'A sequence of steps xuy ⇒ xvy from the start symbol.',
    ],
    route: 'learn/understand/derivation',
  },
  {
    term: 'Sentential form',
    definition: [
      'Setiap string yang muncul dalam sebuah derivasi.',
      'Any string occurring in a derivation.',
    ],
    route: 'learn/understand/derivation',
  },
  {
    term: 'Context',
    definition: [
      'α dan β pada αAβ → αγβ: syarat yang harus bersebelahan dan dipertahankan.',
      'α and β in αAβ → αγβ: adjacent conditions that are preserved.',
    ],
    route: 'learn/understand/definition',
  },
  {
    term: 'Context-sensitive grammar',
    definition: [
      'Grammar Type 1: setiap aturan αAβ → αγβ dengan γ tidak kosong, plus pengecualian S → ε.',
      'Type 1 grammar: every rule αAβ → αγβ with γ nonempty, plus the S → ε exception.',
    ],
    route: 'learn/understand/definition',
  },
  {
    term: 'Noncontracting grammar',
    definition: [
      'Setiap aturan u → v memenuhi |u| ≤ |v|; setara dengan CSG pada tingkat kelas bahasa.',
      'Every rule u → v satisfies |u| ≤ |v|; equivalent to CSGs at the language-class level.',
    ],
    route: 'learn/understand/noncontracting',
  },
  {
    term: 'ε exception',
    definition: [
      'S → ε diizinkan hanya jika S tidak muncul di sisi kanan mana pun.',
      'S → ε is allowed only if S occurs on no right-hand side.',
    ],
    route: 'learn/understand/noncontracting',
  },
  {
    term: 'Regular grammar',
    definition: [
      'Grammar linear kanan atau linear kiri secara konsisten.',
      'A consistently right-linear or left-linear grammar.',
    ],
    route: 'learn/compare/regular',
  },
  {
    term: 'Context-free grammar',
    definition: [
      'Setiap sisi kiri berupa satu nonterminal.',
      'Every left side is a single nonterminal.',
    ],
    route: 'learn/compare/context-free',
  },
  {
    term: 'Finite automaton',
    definition: [
      'Mesin dengan kontrol berhingga tanpa memori tambahan; mengenali bahasa regular.',
      'A machine with finite control and no extra memory; recognises regular languages.',
    ],
    route: 'learn/compare/regular',
  },
  {
    term: 'Pushdown automaton',
    definition: [
      'Kontrol berhingga ditambah stack; versi nondeterministik mengenali bahasa context-free.',
      'Finite control plus a stack; the nondeterministic version recognises context-free languages.',
    ],
    route: 'learn/compare/context-free',
  },
  {
    term: 'Chomsky hierarchy',
    definition: [
      'REG ⊊ CFL ⊊ CSL ⊊ RE: grammar Type 3, 2, 1, 0.',
      'REG ⊊ CFL ⊊ CSL ⊊ RE: Type 3, 2, 1, 0 grammars.',
    ],
    route: 'learn/compare/hierarchy',
  },
  {
    term: 'Pumping lemma',
    definition: [
      'Syarat perlu bagi bahasa regular/context-free; dipakai untuk membuktikan sebuah bahasa tidak termasuk kelas itu.',
      'A necessary condition for regular/context-free languages, used to prove a language lies outside the class.',
    ],
    route: 'learn/compare/not-context-free',
  },
  {
    term: 'Occurrence',
    definition: [
      'Posisi tempat sisi kiri sebuah aturan cocok sebagai substring.',
      'A position where a rule’s left side matches as a substring.',
    ],
    route: 'learn/derive/applying',
  },
  {
    term: 'Turing machine',
    definition: [
      'Kontrol berhingga dengan head baca-tulis pada pita tak terbatas.',
      'Finite control with a read/write head on an unbounded tape.',
    ],
    route: 'learn/recognize/what-is-lba',
  },
  {
    term: 'Linear bounded automaton (LBA)',
    definition: [
      'Mesin Turing yang head-nya tetap di antara penanda ⊢ dan ⊣ di sekitar input.',
      'A Turing machine whose head stays between the markers ⊢ and ⊣ around the input.',
    ],
    route: 'learn/recognize/what-is-lba',
  },
  {
    term: 'Tape alphabet (Γ)',
    definition: [
      'Simbol yang boleh muncul di pita: Σ, penanda ujung, dan simbol kerja.',
      'Symbols allowed on the tape: Σ, the end markers and work symbols.',
    ],
    route: 'learn/recognize/components',
  },
  {
    term: 'Transition function (δ)',
    definition: [
      'δ(q, a) = (p, b, d): baca a di state q, tulis b, gerak d, masuk p.',
      'δ(q, a) = (p, b, d): read a in state q, write b, move d, enter p.',
    ],
    route: 'learn/recognize/components',
  },
  {
    term: 'Configuration',
    definition: [
      'Isi pita, posisi head dan state pada satu saat; ditulis u q v.',
      'Tape contents, head position and state at one moment; written u q v.',
    ],
    route: 'learn/recognize/configurations',
  },
  {
    term: 'LBA problem',
    definition: [
      'Apakah LBA deterministik sama kuat dengan yang nondeterministik? Masih terbuka.',
      'Are deterministic LBAs as powerful as nondeterministic ones? Still open.',
    ],
    route: 'learn/recognize/determinism',
  },
];
